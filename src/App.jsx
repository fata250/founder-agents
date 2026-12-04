import { useEffect, useRef, useState } from 'react';
import { AGENT_DEFS, SAMPLE_IDEA, parseIdea } from './lib/idea.js';
import { demoOutputFor } from './lib/generate.js';
import { runLiveAgent, DEFAULT_MODEL } from './lib/live.js';
import AgentCard from './components/AgentCard.jsx';
import { LegalOutput, PricingOutput, ResearchOutput, WebsiteOutput } from './components/AgentOutputs.jsx';
import LaunchPlan from './components/LaunchPlan.jsx';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function allWaiting() {
  return Object.fromEntries(AGENT_DEFS.map((def) => [def.id, 'waiting']));
}

function AgentResult({ agentId, data }) {
  if (!data) return null;
  if (agentId === 'research') return <ResearchOutput data={data} />;
  if (agentId === 'pricing') return <PricingOutput data={data} />;
  if (agentId === 'website') return <WebsiteOutput data={data} />;
  if (agentId === 'legal') return <LegalOutput data={data} />;
  return null;
}

export default function App() {
  const [ideaText, setIdeaText] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState(DEFAULT_MODEL);

  const [statuses, setStatuses] = useState(allWaiting);
  const [outputs, setOutputs] = useState({});
  const [launch, setLaunch] = useState(null);
  const [ideaSummary, setIdeaSummary] = useState(null);

  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const resultsRef = useRef(null);
  const runToken = useRef(0);
  const abortRef = useRef(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      runToken.current += 1;
      abortRef.current?.abort();
    };
  }, []);

  async function runAll(text) {
    const trimmed = (text ?? ideaText).trim();
    if (trimmed.length < 8) {
      setError('Give the agents a little more to work with — one short sentence is enough.');
      return;
    }

    setError('');
    setNotice('');
    setStarted(true);
    setRunning(true);
    setOutputs({});
    setLaunch(null);
    setStatuses(allWaiting());

    const token = runToken.current + 1;
    runToken.current = token;
    abortRef.current?.abort();
    abortRef.current = new AbortController();
    const signal = abortRef.current.signal;

    const idea = parseIdea(trimmed);
    setIdeaSummary(idea);

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);

    const collected = {};
    const key = apiKey.trim();
    const chosenModel = model.trim() || DEFAULT_MODEL;

    for (let index = 0; index < AGENT_DEFS.length; index += 1) {
      if (token !== runToken.current) return;
      const def = AGENT_DEFS[index];
      setStatuses((prev) => ({ ...prev, [def.id]: 'working' }));

      const demo = demoOutputFor(def.id, idea, collected);
      const startedAt = Date.now();
      let output;

      if (key) {
        try {
          output = await runLiveAgent({
            agentId: def.id,
            idea,
            prior: { ...collected },
            demo,
            apiKey: key,
            model: chosenModel,
            signal,
          });
        } catch (err) {
          if (token !== runToken.current) return;
          setNotice(`${def.name} live call failed (${err.message}). Demo output was used instead.`);
          output = demo;
        }
      } else {
        await sleep(1050 + Math.random() * 650);
        output = demo;
      }

      if (token !== runToken.current) return;

      const elapsed = Date.now() - startedAt;
      if (elapsed < 850) await sleep(850 - elapsed);
      if (token !== runToken.current) return;

      collected[def.id] = output;
      setOutputs({ ...collected });
      setStatuses((prev) => ({ ...prev, [def.id]: 'done' }));
      await sleep(320);
    }

    if (token !== runToken.current) return;
    setLaunch(demoOutputFor('launch', idea, collected));
    setRunning(false);
  }

  function cancelRun() {
    runToken.current += 1;
    abortRef.current?.abort();
    setRunning(false);
    setStatuses((prev) => {
      const next = { ...prev };
      for (const id of Object.keys(next)) {
        if (next[id] === 'working') next[id] = 'waiting';
      }
      return next;
    });
  }

  function handleSample() {
    setIdeaText(SAMPLE_IDEA);
    runAll(SAMPLE_IDEA);
  }

  const live = Boolean(apiKey.trim());
  const mode = live ? 'Live AI' : 'Demo mode';
  const modeDetail = live
    ? `Live AI · real OpenAI calls · ${model.trim() || DEFAULT_MODEL}`
    : 'Demo mode · simulated output';

  return (
    <div className="app">
      <header className="site-header">
        <a className="logo" href="#top">
          <span className="logo-mark">FA</span>
          <span>
            Founder <em>Agents</em>
          </span>
        </a>
        <div className="header-right">
          <span className="mode-chip small" title={live ? 'Live AI: each agent makes a real OpenAI call with your key.' : 'Demo mode: output is generated locally in your browser, no key needed.'}>{mode}</span>
          <span className="hack-badge">SLAY HACKS 2026</span>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <span className="eyebrow">One idea · four agents · a launch plan</span>
          <h1>
            Your startup, built by <span className="grad">four agents</span> while you watch.
          </h1>
          <p className="hero-sub">
            Describe your business in one sentence. Market research, pricing, a complete landing page, and a US legal
            checklist — then a 30-day plan that ties it together.
          </p>

          <div className="idea-card">
            <div className="idea-card-head">
              <label htmlFor="idea">Your business idea</label>
              <span className="form-mode">{modeDetail}</span>
            </div>
            <textarea
              id="idea"
              value={ideaText}
              onChange={(event) => {
                setIdeaText(event.target.value);
                if (error) setError('');
              }}
              onKeyDown={(event) => {
                if ((event.metaKey || event.ctrlKey) && event.key === 'Enter' && !running) {
                  runAll();
                }
              }}
              maxLength={600}
              rows={3}
              disabled={running}
              placeholder="A subscription dog-treat box for busy dog owners in Austin, Texas…"
            />

            {error && <p className="form-error">{error}</p>}

            <div className="idea-actions">
              <div className="button-row">
                <button className="btn primary" type="button" onClick={() => runAll()} disabled={running}>
                  {running ? (
                    <>
                      <span className="btn-spinner" /> Agents working…
                    </>
                  ) : (
                    <>
                      Run the agents <span className="btn-arrow">→</span>
                    </>
                  )}
                </button>
                <button className="btn ghost" type="button" onClick={handleSample} disabled={running}>
                  Try a sample idea
                </button>
                {running && (
                  <button className="btn plain" type="button" onClick={cancelRun}>
                    Cancel
                  </button>
                )}
              </div>
              <span className="char-count">{ideaText.length}/600</span>
            </div>

            <p className="form-note">
              {live
                ? `Live AI is on: each agent makes a real OpenAI call with your key (${model.trim() || DEFAULT_MODEL}). Remove the key to go back to Demo mode.`
                : 'Demo mode is on: the agents generate realistic, idea-specific output locally in your browser — no key, no card, no backend. Add your OpenAI key below to switch to Live AI, where each agent makes a real OpenAI call instead.'}
            </p>

            <details className="key-panel">
              <summary>Switch to Live AI with your own OpenAI key (optional)</summary>
              <div className="key-fields">
                <div className="field">
                  <label htmlFor="api-key">OpenAI API key</label>
                  <input
                    id="api-key"
                    type="password"
                    autoComplete="off"
                    spellCheck="false"
                    placeholder="sk-…"
                    value={apiKey}
                    onChange={(event) => setApiKey(event.target.value)}
                    disabled={running}
                  />
                </div>
                <div className="field">
                  <label htmlFor="model">Model</label>
                  <input
                    id="model"
                    type="text"
                    spellCheck="false"
                    value={model}
                    onChange={(event) => setModel(event.target.value)}
                    disabled={running}
                  />
                </div>
              </div>
              <p className="fine-print">
                Your key stays in this browser tab and is sent only to OpenAI. Leave it blank to use demo mode. If a
                live call fails, the app automatically falls back to demo output for that agent.
              </p>
            </details>
          </div>

          <div className="hero-points">
            <span>🔍 Real US competitors</span>
            <span>💵 USD pricing &amp; unit economics</span>
            <span>🎨 Landing page rendered live</span>
            <span>⚖️ State-specific legal checklist</span>
          </div>
        </section>

        {started && (
          <section className="results" ref={resultsRef}>
            <div className="results-head">
              <div>
                <span className="eyebrow">
                  Working for {ideaSummary?.city}, {ideaSummary?.stateCode} · {ideaSummary?.category.label}
                </span>
                <h2>{ideaSummary?.brand}</h2>
                <p className="results-idea">“{ideaSummary?.raw}”</p>
              </div>
              <span className={`mode-chip${live ? ' live' : ''}`} title={live ? 'Live AI: each agent makes a real OpenAI call with your key.' : 'Demo mode: output is generated locally in your browser, no key needed.'}>{modeDetail}</span>
            </div>

            {notice && (
              <div className="notice" role="status">
                <span>{notice}</span>
                <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notice">
                  ×
                </button>
              </div>
            )}

            <div className="pipeline">
              {AGENT_DEFS.map((def, index) => (
                <AgentCard
                  key={def.id}
                  def={def}
                  index={index}
                  status={statuses[def.id]}
                  isLast={index === AGENT_DEFS.length - 1}
                >
                  <AgentResult agentId={def.id} data={outputs[def.id]} />
                </AgentCard>
              ))}
            </div>

            {running && (
              <p className="pipeline-note" aria-live="polite">
                Agents run in sequence — each one uses what the previous agent found.
              </p>
            )}

            {launch && <LaunchPlan launch={launch} website={outputs.website} />}
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div>
          <strong>Founder Agents</strong>
          <span>A working demo built for SLAY HACKS 2026.</span>
        </div>
        <p>
          Demo output is illustrative and not financial, market, or legal advice. Legal checklists vary by state and
          change often — confirm with a licensed attorney or CPA.
        </p>
      </footer>
    </div>
  );
}
