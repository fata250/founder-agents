// Optional live AI mode. Uses the user's own OpenAI API key, called directly from
// the browser. If anything fails, the caller falls back to the local demo generator.
import { fmt } from './generate.js';

export const DEFAULT_MODEL = 'gpt-4o-mini';

const SCHEMAS = {
  research: `{
  "summary": "2-3 sentence market summary",
  "positioning": "one-sentence positioning statement",
  "market": { "tam": "e.g. $147B", "serviceable": "e.g. $5.1B", "growth": "e.g. 4.8%", "note": "one sentence on market size and the beachhead" },
  "customers": [{ "name": "segment name", "detail": "one sentence" }],
  "competitors": [{ "name": "real US competitor", "positioning": "one sentence", "price": "USD price range", "strength": "one sentence", "edge": "how the new business wins" }],
  "opportunity": ["3 sharp, specific opportunity statements"],
  "sourcesNote": "one sentence noting these are estimates to validate"
}`,
  pricing: `{
  "summary": "2-3 sentences on pricing strategy",
  "model": "one paragraph describing the revenue model",
  "tiers": [{ "name": "tier name", "price": 29, "cadence": "/month or one-time", "tagline": "one sentence", "features": ["3-5 short features"], "featured": true }],
  "unitEconomics": [{ "label": "Average plan value | Blended gross margin | Target CAC | Customer lifetime | LTV:CAC | CAC payback", "value": "short value" }],
  "forecast": [{ "month": "Month 1", "customers": 20, "revenue": "$500" }],
  "launchOffer": "one sentence",
  "note": "one sentence caveat"
}`,
  website: `{
  "brand": "short brand name",
  "tagline": "short tagline",
  "badge": "small announcement badge text",
  "heroHeadline": "punchy 3-7 word headline",
  "heroSub": "1-2 sentence subheadline",
  "ctaPrimary": "2-4 word primary button",
  "ctaSecondary": "2-4 word secondary button",
  "stats": [{ "value": "4.9/5", "label": "short label" }],
  "features": [{ "icon": "single emoji", "title": "3-5 words", "body": "one sentence" }],
  "steps": [{ "title": "3-5 words", "body": "one sentence" }],
  "faq": [{ "q": "question", "a": "1-2 sentence answer" }],
  "testimonial": { "quote": "one sentence", "name": "First L.", "role": "customer description" },
  "guarantee": "short guarantee",
  "footerNote": "one-line footer copyright"
}`,
  legal: `{
  "summary": "2-3 sentences on the entity choice for this business in this US state",
  "entity": { "type": "e.g. Single-member LLC", "state": "state name (code)", "fee": "$300", "time": "2-3 business days", "note": "one sentence" },
  "steps": [{ "title": "step title", "detail": "1-2 sentences of what to do", "timeframe": "time · cost" }],
  "taxes": [{ "label": "Federal | State income | Sales tax | Payroll", "detail": "one sentence" }],
  "licenses": [{ "name": "license name", "detail": "one sentence" }],
  "compliance": ["4 specific compliance items"],
  "timeline": "e.g. 3-5 weeks",
  "disclaimer": "must clearly state this is not legal or tax advice"
}`,
};

const SYSTEMS = {
  research: 'You are a pragmatic US market research analyst for a pre-seed founder. Cite real US competitor names and USD pricing. Be specific and skeptical. US only, English only.',
  pricing: 'You are a US pricing strategist for early-stage businesses. All prices in USD. Build defensible tiers and realistic unit economics. Never promise results.',
  website: 'You are a senior conversion copywriter. Write launch-ready landing page copy in English for a US audience. Specific beats clever. All prices USD.',
  legal: 'You are a US small-business legal guide. Give a practical checklist for the named state. You must end with a clear "not legal advice" disclaimer. English only.',
};

export class LiveAIError extends Error {}

function extractJson(text) {
  const cleaned = text.replace(/```json/gi, '```').split('```').filter((part) => part.trim().startsWith('{'))[0] || text;
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) throw new LiveAIError('The model did not return JSON.');
  return JSON.parse(cleaned.slice(start, end + 1));
}

function toNumber(value) {
  if (typeof value === 'number') return value;
  const n = Number(String(value).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function contextText(agentId, prior) {
  const parts = [];
  if (prior?.research) {
    parts.push(`MARKET RESEARCH (already produced): ${JSON.stringify({ summary: prior.research.summary, competitors: prior.research.competitors, customers: prior.research.customers })}`);
  }
  if (prior?.pricing) {
    parts.push(`PRICING (already produced, reuse the tiers verbatim): ${JSON.stringify(prior.pricing.tiers)}`);
  }
  return parts.join('\n');
}

function normalize(agentId, data, demo) {
  if (!data || typeof data !== 'object') throw new LiveAIError('Empty response.');

  // Keep the three-tier shape the UI and launch plan rely on.
  if (agentId === 'pricing' && (!Array.isArray(data.tiers) || data.tiers.length < 2)) {
    data = { ...data, tiers: demo.tiers };
  }

  if (agentId === 'research') {
    return {
      ...demo,
      ...data,
      market: { ...demo.market, ...(data.market || {}) },
      customers: Array.isArray(data.customers) && data.customers.length ? data.customers : demo.customers,
      competitors: Array.isArray(data.competitors) && data.competitors.length ? data.competitors : demo.competitors,
      opportunity: Array.isArray(data.opportunity) && data.opportunity.length ? data.opportunity : demo.opportunity,
    };
  }

  if (agentId === 'pricing') {
    const liveTiers = Array.isArray(data.tiers) ? data.tiers : [];
    const tiers = liveTiers.length >= 2
      ? liveTiers.map((tier) => ({
          ...tier,
          price: toNumber(tier.price),
          features: Array.isArray(tier.features) ? tier.features : [],
        }))
      : demo.tiers;
    const forecast = Array.isArray(data.forecast) && data.forecast.length
      ? data.forecast.map((row) => ({
          ...row,
          customers: toNumber(row.customers),
          revenue: typeof row.revenue === 'number' ? fmt.usd(row.revenue) : String(row.revenue || ''),
        }))
      : demo.forecast;
    return {
      ...demo,
      ...data,
      tiers,
      forecast,
      unitEconomics: Array.isArray(data.unitEconomics) && data.unitEconomics.length ? data.unitEconomics : demo.unitEconomics,
    };
  }

  if (agentId === 'website') {
    return {
      ...demo,
      ...data,
      palette: demo.palette,
      features: Array.isArray(data.features) && data.features.length ? data.features.slice(0, 6) : demo.features,
      steps: Array.isArray(data.steps) && data.steps.length ? data.steps.slice(0, 4) : demo.steps,
      faq: Array.isArray(data.faq) && data.faq.length ? data.faq : demo.faq,
      stats: Array.isArray(data.stats) && data.stats.length ? data.stats.slice(0, 3) : demo.stats,
      testimonial: data.testimonial?.quote ? data.testimonial : demo.testimonial,
      tiers: demo.tiers,
    };
  }

  if (agentId === 'legal') {
    return {
      ...demo,
      ...data,
      entity: { ...demo.entity, ...(data.entity || {}) },
      steps: Array.isArray(data.steps) && data.steps.length ? data.steps : demo.steps,
      taxes: Array.isArray(data.taxes) && data.taxes.length ? data.taxes : demo.taxes,
      licenses: Array.isArray(data.licenses) && data.licenses.length ? data.licenses : demo.licenses,
      compliance: Array.isArray(data.compliance) && data.compliance.length ? data.compliance : demo.compliance,
    };
  }

  return { ...demo, ...data };
}

export async function runLiveAgent({ agentId, idea, prior, demo, apiKey, model = DEFAULT_MODEL, signal }) {
  if (!apiKey) throw new LiveAIError('No API key provided.');

  const body = {
    model,
    temperature: 0.7,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: `${SYSTEMS[agentId]} Return only a JSON object matching this shape, no markdown:\n${SCHEMAS[agentId]}` },
      {
        role: 'user',
        content: [
          `BUSINESS IDEA: ${idea.raw}`,
          `Parsed context: category=${idea.category.label}; city=${idea.city}; state=${idea.state}; target audience=${idea.audience}; brand name to use=${idea.brand}.`,
          contextText(agentId, prior),
          'Use USD only. Keep every string concise enough for a web UI. Return valid JSON only.',
        ].join('\n'),
      },
    ],
  };

  let response;
  try {
    response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      signal,
    });
  } catch (error) {
    throw new LiveAIError(`Network error calling OpenAI: ${error.message}`);
  }

  if (!response.ok) {
    let detail = '';
    try {
      const err = await response.json();
      detail = err?.error?.message || '';
    } catch {
      detail = '';
    }
    throw new LiveAIError(detail || `OpenAI returned ${response.status}.`);
  }

  const payload = await response.json();
  const text = payload?.choices?.[0]?.message?.content;
  if (!text) throw new LiveAIError('The model returned an empty response.');

  let parsed;
  try {
    parsed = extractJson(text);
  } catch (error) {
    if (error instanceof LiveAIError) throw error;
    throw new LiveAIError('Could not parse the model response as JSON.');
  }

  return normalize(agentId, parsed, demo);
}
