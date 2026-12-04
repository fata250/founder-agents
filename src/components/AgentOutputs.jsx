import { fmt } from '../lib/generate.js';

export function ResearchOutput({ data }) {
  return (
    <div className="agent-output">
      <p className="lead">{data.summary}</p>

      <div className="stat-grid">
        <div className="stat-tile">
          <span className="stat-label">US market size</span>
          <strong>{data.market.tam}</strong>
          <span className="stat-sub">total addressable</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Beachhead</span>
          <strong>{data.market.serviceable}</strong>
          <span className="stat-sub">serviceable in your metro</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Annual growth</span>
          <strong>{data.market.growth}</strong>
          <span className="stat-sub">category CAGR</span>
        </div>
      </div>

      <p className="fine-print">{data.market.note}</p>

      <div className="callout">
        <span className="callout-label">Positioning</span>
        <p>{data.positioning}</p>
      </div>

      <h4 className="out-heading">Target customers</h4>
      <div className="segment-grid">
        {data.customers.map((segment) => (
          <div className="segment" key={segment.name}>
            <strong>{segment.name}</strong>
            <p>{segment.detail}</p>
          </div>
        ))}
      </div>

      <h4 className="out-heading">Competitive landscape</h4>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Competitor</th>
              <th>Positioning</th>
              <th>Price</th>
              <th>Their strength</th>
            </tr>
          </thead>
          <tbody>
            {data.competitors.map((competitor) => (
              <tr key={competitor.name}>
                <td><strong>{competitor.name}</strong></td>
                <td>{competitor.positioning}</td>
                <td className="nowrap">{competitor.price}</td>
                <td>{competitor.strength}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="out-heading">Where you can win</h4>
      <ul className="arrow-list">
        {data.opportunity.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {data.sourcesNote && <p className="fine-print">{data.sourcesNote}</p>}
    </div>
  );
}

export function PricingOutput({ data }) {
  return (
    <div className="agent-output">
      <p className="lead">{data.summary}</p>
      <p className="body-text">{data.model}</p>

      <div className="tier-grid">
        {data.tiers.map((tier) => (
          <div className={`tier-card${tier.featured ? ' featured' : ''}`} key={tier.name}>
            {tier.featured && <span className="tier-badge">Recommended</span>}
            <span className="tier-name">{tier.name}</span>
            <div className="tier-price">
              {fmt.usd(tier.price)}
              <span>{tier.cadence}</span>
            </div>
            <p className="tier-tagline">{tier.tagline}</p>
            <ul className="check-list">
              {tier.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h4 className="out-heading">Unit economics</h4>
      <div className="metric-grid">
        {data.unitEconomics.map((metric) => (
          <div className="metric" key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>

      <h4 className="out-heading">First 6 months</h4>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Customers</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {data.forecast.map((row) => (
              <tr key={row.month}>
                <td>{row.month}</td>
                <td>{fmt.num(row.customers)}</td>
                <td className="nowrap">{row.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="callout mint">
        <span className="callout-label">Launch offer</span>
        <p>{data.launchOffer}</p>
      </div>

      {data.note && <p className="fine-print">{data.note}</p>}
    </div>
  );
}

export function WebsiteOutput({ data }) {
  return (
    <div className="agent-output">
      <div className="copy-preview" style={{ '--accent': data.palette?.accent || '#7c8cff' }}>
        <div className="copy-preview-top">
          <span className="copy-brand">{data.brand}</span>
          <span className="copy-badge">{data.badge}</span>
        </div>
        <h3 className="copy-headline">{data.heroHeadline}</h3>
        <p className="copy-sub">{data.heroSub}</p>
        <div className="copy-actions">
          <span className="mini-btn solid">{data.ctaPrimary}</span>
          <span className="mini-btn ghost">{data.ctaSecondary}</span>
        </div>
        <div className="copy-stats">
          {data.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <h4 className="out-heading">Features section</h4>
      <div className="feature-mini-grid">
        {data.features.map((feature) => (
          <div className="feature-mini" key={feature.title}>
            <span className="feature-emoji">{feature.icon}</span>
            <div>
              <strong>{feature.title}</strong>
              <p>{feature.body}</p>
            </div>
          </div>
        ))}
      </div>

      <h4 className="out-heading">How it works</h4>
      <ol className="step-list">
        {data.steps.map((step) => (
          <li key={step.title}>
            <div>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <h4 className="out-heading">FAQ</h4>
      <div className="faq-list">
        {data.faq.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>

      <div className="callout mint">
        <span className="callout-label">Customer quote used on the page</span>
        <p>“{data.testimonial.quote}” — <strong>{data.testimonial.name}</strong>, {data.testimonial.role}</p>
      </div>

      <a className="jump-link" href="#live-landing">
        See the full landing page rendered live ↓
      </a>
    </div>
  );
}

export function LegalOutput({ data }) {
  return (
    <div className="agent-output">
      <p className="lead">{data.summary}</p>

      <div className="entity-card">
        <div>
          <span className="stat-label">Recommended entity</span>
          <strong>{data.entity.type}</strong>
        </div>
        <div>
          <span className="stat-label">Form in</span>
          <strong>{data.entity.state}</strong>
        </div>
        <div>
          <span className="stat-label">Filing fee</span>
          <strong>{data.entity.fee}</strong>
        </div>
        <div>
          <span className="stat-label">Processing</span>
          <strong>{data.entity.time}</strong>
        </div>
      </div>
      {data.entity.note && <p className="fine-print">{data.entity.note}</p>}

      <h4 className="out-heading">Launch checklist</h4>
      <ol className="legal-steps">
        {data.steps.map((step, index) => (
          <li key={step.title}>
            <span className="legal-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <strong>{step.title}</strong>
              <p>{step.detail}</p>
              {step.timeframe && <span className="time-pill">{step.timeframe}</span>}
            </div>
          </li>
        ))}
      </ol>

      <h4 className="out-heading">Taxes</h4>
      <div className="stack-list">
        {data.taxes.map((tax) => (
          <div className="stack-row" key={tax.label}>
            <strong>{tax.label}</strong>
            <p>{tax.detail}</p>
          </div>
        ))}
      </div>

      <h4 className="out-heading">Licenses & permits</h4>
      <div className="stack-list">
        {data.licenses.map((license) => (
          <div className="stack-row" key={license.name}>
            <strong>{license.name}</strong>
            <p>{license.detail}</p>
          </div>
        ))}
      </div>

      <h4 className="out-heading">Compliance</h4>
      <ul className="chip-list">
        {data.compliance.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="disclaimer">
        <strong>Not legal advice.</strong> {data.disclaimer}
      </div>
    </div>
  );
}
