// Local "demo mode" generation: realistic, idea-specific output with no API key.
import { parseIdea } from './idea.js';

const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const usd2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 0 });

export const fmt = {
  usd: (n) => usd0.format(n),
  usd2: (n) => usd2.format(n),
  compactUsd: (n) => `$${compact.format(n)}`,
  num: (n) => new Intl.NumberFormat('en-US').format(n),
};

function prettyRound(n) {
  if (n < 20) return Math.round(n);
  if (n < 100) return Math.round(n / 5) * 5;
  if (n < 500) return Math.round(n / 10) * 10;
  if (n < 5000) return Math.round(n / 50) * 50;
  return Math.round(n / 500) * 500;
}

const CTA = {
  pets: { primary: 'Start my box', secondary: 'See what’s inside' },
  food: { primary: 'Order fresh', secondary: 'Browse the menu' },
  fitness: { primary: 'Book a free class', secondary: 'See memberships' },
  beauty: { primary: 'Take the skin quiz', secondary: 'Shop the routine' },
  software: { primary: 'Start free trial', secondary: 'Book a demo' },
  education: { primary: 'Book a diagnostic', secondary: 'Meet the tutors' },
  home: { primary: 'Get an instant quote', secondary: 'See what’s included' },
  finance: { primary: 'Book a free call', secondary: 'See pricing' },
  events: { primary: 'Check your date', secondary: 'View our work' },
  general: { primary: 'Shop the collection', secondary: 'Our story' },
};

const GUARANTEE = {
  pets: 'Love the first box or it’s free',
  food: 'Roast-date guarantee',
  fitness: 'First week free',
  beauty: '30-day skin guarantee',
  software: '14-day free trial, no card',
  education: 'Free tutor match call',
  home: 'Re-clean within 24 hours',
  finance: 'Flat monthly price, no hourly billing',
  events: 'Date held with a 30% deposit',
  general: 'Free returns for 30 days',
};

function tierSet(idea) {
  const { category, brand } = idea;
  const base = category.basePrice;
  const monthly = category.cadence === 'monthly';
  const starter = prettyRound(monthly ? base : base * 0.55);
  const growth = prettyRound(monthly ? base * 1.8 : base);
  const scale = prettyRound(monthly ? base * 3.2 : base * 1.85);
  const f = category.features;

  return [
    {
      name: monthly ? 'Starter' : 'Essential',
      price: starter,
      cadence: monthly ? '/month' : 'one-time',
      tagline: monthly ? 'For one person, trying it properly.' : 'The core package.',
      features: [f[0].title, f[1].title, 'Email support', 'Cancel or pause anytime'],
      featured: false,
    },
    {
      name: monthly ? 'Growth' : 'Signature',
      price: growth,
      cadence: monthly ? '/month' : 'one-time',
      tagline: monthly ? 'The plan most customers pick.' : 'The full experience.',
      features: [f[0].title, f[1].title, f[2].title, 'Priority support', 'Everything in ' + (monthly ? 'Starter' : 'Essential')],
      featured: true,
    },
    {
      name: monthly ? 'Scale' : 'Premium',
      price: scale,
      cadence: monthly ? '/month' : 'one-time',
      tagline: monthly ? 'For teams and power users.' : 'White-glove, top to bottom.',
      features: [f[0].title, f[1].title, f[2].title, f[3] ? f[3].title : 'Custom onboarding', 'Dedicated account manager'],
      featured: false,
    },
  ];
}

export function generateResearch(idea) {
  const { category, city, state, audience, brand } = idea;
  const serviceable = category.tam * category.serviceableShare;

  return {
    agent: 'research',
    summary: `${brand} is a ${category.label.toLowerCase()} business aimed at ${audience} in the ${city} metro. The sharpest wedge is ${category.wedge} — specific enough to win a first hundred customers without a national ad budget.`,
    positioning: `For ${audience} in ${city}, ${brand} is the ${category.label.toLowerCase()} option that delivers ${category.wedge} — unlike national incumbents that trade on scale rather than fit.`,
    market: {
      tam: fmt.compactUsd(category.tam),
      serviceable: fmt.compactUsd(serviceable),
      growth: category.cagr,
      note: `US category spend is roughly ${fmt.compactUsd(category.tam)}, growing ${category.cagr} a year. A realistic ${city}-area beachhead is ${fmt.compactUsd(serviceable)}; you need a fraction of a percent to hit $1M.`,
    },
    customers: category.audiences.map((segment) => ({ ...segment })),
    competitors: category.competitors.map((competitor) => ({
      ...competitor,
      edge: `${brand} wins on ${category.wedge.split(' ').slice(0, 6).join(' ')} and a local, accountable experience.`,
    })),
    opportunity: [
      `Incumbents optimize for national scale; ${city} customers get generic offers. Lead with local proof and a named founder.`,
      `Pricing is opaque across the category. Publishing a clear ${fmt.usd(category.basePrice)}${category.cadence === 'monthly' ? '/mo' : ''} starting point removes the main buying objection.`,
      `Retention is the moat: ${category.cadence === 'monthly' ? 'subscription customers who stay 12+ months are worth 4–6x a one-off buyer' : 'a strong first delivery drives referrals, which is cheaper than paid acquisition in this category'}.`,
    ],
    sourcesNote: 'Demo estimates synthesized from category benchmarks. Validate with 10 customer interviews and current competitor pricing before spending on ads.',
  };
}

export function generatePricing(idea) {
  const { category, city } = idea;
  const tiers = tierSet(idea);
  const monthly = category.cadence === 'monthly';
  const avg = tiers[1].price;
  const grossMargin = monthly ? 0.72 : 0.55;
  const lifetime = monthly ? 20 : 1;
  const ltv = avg * grossMargin * lifetime;
  const cac = prettyRound(monthly ? avg * 0.9 : avg * 0.18);
  const payback = monthly ? (cac / (avg * grossMargin)).toFixed(1) : 'Immediate';
  const forecast = [];
  let customers = 18;

  for (let month = 1; month <= 6; month += 1) {
    customers = Math.round(customers * (month === 1 ? 1 : 1.32));
    const mrr = monthly ? customers * avg * 1.08 : customers * avg;
    forecast.push({
      month: ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'][month - 1],
      customers,
      revenue: fmt.usd(mrr),
      raw: mrr,
    });
  }

  return {
    agent: 'pricing',
    summary: `Anchor on ${fmt.usd(avg)}${monthly ? '/month' : ' per project'} for the main plan. That is above the cheapest option and below the premium national brands — defensible because the offer is narrower and the experience is local.`,
    model: monthly
      ? `Recurring subscription with three tiers. ${tiers[1].name} is the intended plan; ${tiers[0].name} exists to make it look reasonable and ${tiers[2].name} captures power users. Target 4.5% monthly churn.`
      : `Project-based pricing with three packages. ${tiers[1].name} is the target booking; ${tiers[0].name} converts price-sensitive leads and ${tiers[2].name} lifts average order value.`,
    tiers,
    unitEconomics: [
      { label: 'Average plan value', value: `${fmt.usd(avg)}${monthly ? '/mo' : ' per project'}` },
      { label: 'Blended gross margin', value: `${Math.round(grossMargin * 100)}%` },
      { label: 'Target CAC', value: fmt.usd(cac) },
      { label: monthly ? 'Customer lifetime' : 'Repeat booking rate', value: monthly ? `${lifetime} months` : '28% within 12 months' },
      { label: 'LTV:CAC', value: `${(ltv / cac).toFixed(1)}:1` },
      { label: 'CAC payback', value: monthly ? `${payback} months` : payback },
    ],
    forecast,
    launchOffer: `Launch offer: first ${monthly ? 'month' : 'booking'} 20% off for the first 25 customers in ${city}. Cap it publicly — scarcity you can actually honor converts better than a fake countdown.`,
    note: 'Demo model with category benchmarks, not a financial projection. Rebuild this in a spreadsheet with your real costs before pricing publicly.',
  };
}

export function generateWebsite(idea, pricing) {
  const { category, city, brand, audience } = idea;
  const cta = CTA[category.id] || CTA.general;
  const tiers = pricing?.tiers || tierSet(idea);

  return {
    agent: 'website',
    brand,
    tagline: category.tagline,
    badge: `Now serving the ${city} metro`,
    heroHeadline: category.heroHeadline,
    heroSub: `${category.tagline} ${brand} helps ${audience} get ${category.wedge}, without the usual friction.`,
    ctaPrimary: cta.primary,
    ctaSecondary: cta.secondary,
    stats: [
      { value: '4.9/5', label: 'from early customers' },
      { value: idea.stateCode, label: 'locally owned' },
      { value: '0', label: GUARANTEE[category.id] ? 'risk — ' + GUARANTEE[category.id] : 'risk' },
    ],
    features: category.features.map((feature) => ({ ...feature })),
    steps: category.steps.map((step) => ({ ...step })),
    faq: [
      ...category.faq,
      { q: `Where are you based?`, a: `We are based in ${city}, ${idea.state}, and serve customers across the US.` },
    ],
    testimonial: { ...category.testimonial },
    tiers,
    guarantee: GUARANTEE[category.id] || 'Satisfaction guaranteed',
    footerNote: `© ${new Date().getFullYear()} ${brand}. All rights reserved. ${city}, ${idea.state}.`,
    palette: category.palette,
  };
}

export function generateLegal(idea) {
  const { category, city, state, stateCode, stateInfo, brand } = idea;
  const fee = fmt.usd(stateInfo.fee);

  return {
    agent: 'legal',
    summary: `For a US business run from ${state}, a single-member LLC is the default: simple, pass-through taxed, and cheap to maintain. Total setup is roughly ${fee} in state filing fees plus 3–5 weeks of paperwork.`,
    entity: {
      type: 'Single-member LLC',
      state: `${state} (${stateCode})`,
      fee,
      time: stateInfo.time,
      note: 'Revisit if you raise venture capital — most VC-backed startups incorporate as a Delaware C-corp instead.',
    },
    steps: [
      { title: 'Reserve and file your name', detail: `Check name availability with the ${state} Secretary of State, then file Articles of Organization for ${brand}.`, timeframe: `${stateInfo.time} · ${fee}` },
      { title: 'Get an EIN from the IRS', detail: 'Free, online, and usually issued the same day. Never pay a third party for this.', timeframe: 'Same day · $0' },
      { title: 'Open a business bank account', detail: 'Bring your Articles, EIN, and operating agreement. Keep business and personal money separate — this is the LLC’s liability shield.', timeframe: '1–2 weeks · $0–$25/mo' },
      { title: 'Get your business licenses', detail: `${category.licenses[0].name}: ${category.licenses[0].detail}`, timeframe: '1–4 weeks' },
      { title: 'Set up sales tax and accounting', detail: `Register with the ${state} tax authority, set aside quarterly estimates, and turn on bookkeeping from day one.`, timeframe: '1–2 weeks' },
      { title: 'Buy insurance', detail: 'General liability first; add product liability or professional liability depending on the offer.', timeframe: 'Under 1 week' },
    ],
    taxes: [
      { label: 'Federal', detail: 'LLC profits pass through to your personal return. Set aside 25–30% of profit and pay quarterly estimates (April, June, September, January).' },
      { label: `${state} income / franchise`, detail: stateInfo.tax },
      { label: 'Sales tax', detail: 'Collect and remit on taxable sales in your state. Watch economic nexus thresholds (often $100k) before selling elsewhere.' },
      { label: 'Payroll', detail: 'Not needed as a solo owner taking draws. Required once you hire employees, including unemployment insurance.' },
    ],
    licenses: [
      { name: 'General business license', detail: `Most ${city} businesses need a local registration or permit in addition to the state LLC filing.` },
      ...category.licenses,
    ],
    compliance: category.compliance,
    timeline: '3–5 weeks',
    disclaimer: 'This is an AI-generated demo checklist, not legal or tax advice. Rules vary by city and state and change often — confirm with a licensed attorney or CPA in your state before filing.',
  };
}

export function generateLaunch(idea, research, pricing, website, legal) {
  const { category, city, audience, brand } = idea;
  const mainTier = pricing.tiers[1];
  const monthly = category.cadence === 'monthly';
  const totalBudgetNum = idea.stateInfo.fee + 60 + 500 + (monthly ? 65 : 90) + 400 + 150;
  const targetCac = pricing.unitEconomics.find((item) => item.label === 'Target CAC')?.value || '$60';

  return {
    agent: 'launch',
    summary: `${brand} launches in ${city} as a ${category.label.toLowerCase()} business for ${audience}. Start with the ${mainTier.name} plan at ${fmt.usd(mainTier.price)}${monthly ? '/month' : ' per project'}, prove retention with the first 40 customers, then widen the channel that works.`,
    phases: [
      {
        name: 'Validate',
        when: 'Days 1–7',
        items: [
          `Interview 10 ${audience} — ask what they do today, not whether they like the idea.`,
          `Put the generated landing page online with a waitlist and run $200 of local ads in ${city}.`,
          `Call 5 competitors and go through their buying process like a customer.`,
        ],
      },
      {
        name: 'Build',
        when: 'Days 8–21',
        items: [
          `Finalize the ${mainTier.name} plan and lock the launch offer for the first 25 customers.`,
          category.cadence === 'monthly' ? 'Produce the first batch / build the first client workflow and collect 5 testimonials.' : 'Book the first 3 paying projects and document your delivery checklist.',
          `File the ${idea.state} LLC and open the business bank account (${legal.entity.fee}, ${legal.entity.time}).`,
          'Set up Stripe, invoicing, and a one-page service agreement reviewed by a lawyer in your state.',
        ],
      },
      {
        name: 'Launch',
        when: 'Days 22–30',
        items: [
          'Email the waitlist, publish on Product Hunt and local community groups, and ask for shares.',
          `Spend $500 on the best-performing local channel and track cost per signup weekly.`,
          'Publish privacy policy, terms, and the legal checklist items that apply to you.',
          `Ask the first 10 customers for a review and a referral — offer a concrete reward.`,
        ],
      },
      {
        name: 'Grow',
        when: 'Days 31–90',
        items: [
          `Double down on the one channel with the lowest CAC; pause everything under a ${pricing.unitEconomics.find((item) => item.label === 'LTV:CAC')?.value || '3:1'} LTV:CAC.`,
          monthly ? 'Add annual billing at 2 months free to lift cash and retention.' : 'Introduce a referral credit and a repeat-booking reminder sequence.',
          'Hire your first contractor only when a role is boring and repeatable.',
          'Review pricing every 30 days against the research panel and raise it for new customers first.',
        ],
      },
    ],
    budget: [
      { label: `LLC filing (${idea.state})`, amount: legal.entity.fee },
      { label: 'Domain, site, and email tools', amount: '$60' },
      { label: 'First-month ads', amount: fmt.usd(500) },
      { label: 'Insurance (first month)', amount: fmt.usd(monthly ? 65 : 90) },
      { label: monthly ? 'First inventory / supplies' : 'Portfolio and sample materials', amount: fmt.usd(400) },
      { label: 'Legal templates and contracts', amount: fmt.usd(150) },
    ],
    totalBudget: fmt.usd(totalBudgetNum),
    kpis: [
      { label: 'Paying customers by day 30', target: '25–40' },
      { label: monthly ? 'Monthly churn' : 'Repeat booking rate', target: monthly ? 'Under 6%' : '25% within 90 days' },
      { label: 'Blended CAC', target: `Under ${targetCac}` },
      { label: 'Monthly revenue by day 90', target: fmt.usd(monthly ? 3500 : 6000) },
    ],
    firstMoves: [
      `Download the legal checklist for ${idea.state} and file the LLC this week.`,
      `Publish the generated landing page today — it is already written.`,
      `Set the ${mainTier.name} plan live at ${fmt.usd(mainTier.price)}${monthly ? '/mo' : ''} and start taking payments.`,
    ],
  };
}

// Single entry point used by the demo runner.
export function generateDemoOutputs(idea) {
  const research = generateResearch(idea);
  const pricing = generatePricing(idea);
  const website = generateWebsite(idea, pricing);
  const legal = generateLegal(idea);
  const launch = generateLaunch(idea, research, pricing, website, legal);
  return { research, pricing, website, legal, launch };
}

export function demoOutputFor(agentId, idea, prior) {
  switch (agentId) {
    case 'research':
      return generateResearch(idea);
    case 'pricing':
      return generatePricing(idea);
    case 'website':
      return generateWebsite(idea, prior?.pricing);
    case 'legal':
      return generateLegal(idea);
    case 'launch':
      return generateLaunch(idea, prior?.research, prior?.pricing, prior?.website, prior?.legal);
    default:
      throw new Error(`Unknown agent: ${agentId}`);
  }
}

export { parseIdea };
