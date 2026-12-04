import LandingPreview from './LandingPreview.jsx';

export default function LaunchPlan({ launch, website }) {
  return (
    <section className="launch" id="launch">
      <div className="launch-head">
        <span className="eyebrow">All four agents done</span>
        <h2>Your 30-day launch plan</h2>
        <p className="lead">{launch.summary}</p>
      </div>

      <div className="first-moves">
        <span className="callout-label">Do these three things this week</span>
        <ol>
          {launch.firstMoves.map((move) => (
            <li key={move}>{move}</li>
          ))}
        </ol>
      </div>

      <div className="phase-grid">
        {launch.phases.map((phase, index) => (
          <div className="phase" key={phase.name}>
            <div className="phase-head">
              <span className="phase-number">{index + 1}</span>
              <div>
                <h3>{phase.name}</h3>
                <span>{phase.when}</span>
              </div>
            </div>
            <ul>
              {phase.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="launch-columns">
        <div className="launch-block">
          <h3>Startup budget</h3>
          <table className="budget-table">
            <tbody>
              {launch.budget.map((item) => (
                <tr key={item.label}>
                  <td>{item.label}</td>
                  <td>{item.amount}</td>
                </tr>
              ))}
              <tr className="budget-total">
                <td>Total to launch</td>
                <td>{launch.totalBudget}</td>
              </tr>
            </tbody>
          </table>
          <p className="fine-print">One-time costs plus the first month. Recurring software and ads are the ongoing line.</p>
        </div>

        <div className="launch-block">
          <h3>Scoreboard for day 30</h3>
          <div className="kpi-list">
            {launch.kpis.map((kpi) => (
              <div className="kpi" key={kpi.label}>
                <span>{kpi.label}</span>
                <strong>{kpi.target}</strong>
              </div>
            ))}
          </div>
          <p className="fine-print">If two of these four are on track, keep going. If none are, change the offer before spending more.</p>
        </div>
      </div>

      <div className="landing-head">
        <span className="eyebrow">Website agent output</span>
        <h2>Your landing page, rendered live</h2>
        <p>This is the actual page built from the website agent’s copy — scroll it, open the FAQ, compare the pricing.</p>
      </div>

      <LandingPreview website={website} />
    </section>
  );
}
