const ACTIVITY = {
  research: 'Scanning US competitors and sizing your market…',
  pricing: 'Building tiers, unit economics, and a 6-month forecast…',
  website: 'Writing landing page copy and assembling sections…',
  legal: 'Compiling your state filing and compliance checklist…',
};

const STATUS_LABEL = {
  waiting: 'Waiting',
  working: 'Working',
  done: 'Done',
};

export default function AgentCard({ def, index, status, isLast, children }) {
  return (
    <article className={`agent-card status-${status}`} aria-busy={status === 'working'}>
      <header className="agent-head">
        <div className="agent-id">
          <span className="agent-icon" style={{ '--agent-color': def.color }}>
            {def.icon}
          </span>
          <div className="agent-titles">
            <span className="agent-step">Agent {index + 1} of 4</span>
            <h3>{def.name}</h3>
            <p>{def.role}</p>
          </div>
        </div>
        <span className={`status-pill ${status}`}>
          <span className="status-dot" />
          {STATUS_LABEL[status]}
        </span>
      </header>

      {status === 'waiting' && (
        <p className="agent-waiting">
          {index === 0 ? 'Queued — runs first.' : 'Runs after the previous agent finishes.'}
        </p>
      )}

      {status === 'working' && (
        <div className="agent-working">
          <p>
            <span className="pulse-dot" />
            {ACTIVITY[def.id] || 'Working…'}
          </p>
          <div className="skeleton">
            <span style={{ width: '88%' }} />
            <span style={{ width: '72%' }} />
            <span style={{ width: '54%' }} />
          </div>
        </div>
      )}

      {status === 'done' && children}

      {!isLast && <span className="agent-connector" aria-hidden="true" />}
    </article>
  );
}
