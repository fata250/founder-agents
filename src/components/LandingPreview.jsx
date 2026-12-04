import { fmt } from '../lib/generate.js';

function slug(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 24);
}

export default function LandingPreview({ website }) {
  const palette = website.palette || { accent: '#5b5bd6', accent2: '#1e1b4b', soft: '#eef0ff' };
  const tiers = website.tiers || [];

  return (
    <div className="landing-shell" id="live-landing">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">https://{slug(website.brand)}.com</span>
        <span className="browser-tag">Generated live</span>
      </div>

      <div
        className="landing"
        style={{
          '--lp-accent': palette.accent,
          '--lp-accent2': palette.accent2,
          '--lp-soft': palette.soft,
        }}
      >
        <header className="lp-nav">
          <div className="lp-brand">
            <span className="lp-logo">{website.brand.charAt(0)}</span>
            {website.brand}
          </div>
          <nav className="lp-links" aria-label="Landing page">
            <a href="#lp-features">Features</a>
            <a href="#lp-how">How it works</a>
            <a href="#lp-pricing">Pricing</a>
            <a href="#lp-faq">FAQ</a>
          </nav>
          <span className="lp-nav-cta">{website.ctaPrimary}</span>
        </header>

        <section className="lp-hero">
          <span className="lp-badge">{website.badge}</span>
          <h1>{website.heroHeadline}</h1>
          <p className="lp-sub">{website.heroSub}</p>
          <div className="lp-actions">
            <span className="lp-btn solid">{website.ctaPrimary}</span>
            <span className="lp-btn ghost">{website.ctaSecondary}</span>
          </div>
          <div className="lp-stats">
            {website.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section" id="lp-features">
          <span className="lp-eyebrow">Why {website.brand}</span>
          <h2>Built for the way you actually use it</h2>
          <div className="lp-features">
            {website.features.map((feature) => (
              <div className="lp-feature" key={feature.title}>
                <span className="lp-feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section lp-soft" id="lp-how">
          <span className="lp-eyebrow">How it works</span>
          <h2>Three steps. No friction.</h2>
          <div className="lp-steps">
            {website.steps.map((step, index) => (
              <div className="lp-step" key={step.title}>
                <span className="lp-step-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section" id="lp-pricing">
          <span className="lp-eyebrow">Pricing</span>
          <h2>Simple plans, no surprises</h2>
          <div className="lp-pricing-grid">
            {tiers.map((tier) => (
              <div className={`lp-tier${tier.featured ? ' featured' : ''}`} key={tier.name}>
                {tier.featured && <span className="lp-tier-badge">Most popular</span>}
                <h3>{tier.name}</h3>
                <div className="lp-price">
                  {fmt.usd(tier.price)}
                  <span>{tier.cadence}</span>
                </div>
                <p className="lp-tier-tagline">{tier.tagline}</p>
                <ul>
                  {tier.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <span className={`lp-tier-cta${tier.featured ? ' solid' : ''}`}>{website.ctaPrimary}</span>
              </div>
            ))}
          </div>
          <p className="lp-guarantee">✓ {website.guarantee}</p>
        </section>

        <section className="lp-quote">
          <p>“{website.testimonial.quote}”</p>
          <span>
            <strong>{website.testimonial.name}</strong> · {website.testimonial.role}
          </span>
        </section>

        <section className="lp-section" id="lp-faq">
          <span className="lp-eyebrow">FAQ</span>
          <h2>Questions, answered</h2>
          <div className="lp-faq">
            {website.faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-final">
          <h2>{website.heroHeadline}</h2>
          <p>{website.heroSub}</p>
          <span className="lp-btn light">{website.ctaPrimary}</span>
        </section>

        <footer className="lp-footer">
          <span>{website.footerNote}</span>
          <span className="lp-footer-links">Privacy · Terms · Contact</span>
        </footer>
      </div>
    </div>
  );
}
