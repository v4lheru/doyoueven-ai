import { ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import TimeEstimator from '@/components/TimeEstimator';
import { calendar } from '@/data/links';

import { useState } from 'react';
import { sample, readiness, pilot } from '@/data/sample';

function ReadinessCheck() {
  const [checked, setChecked] = useState(readiness.map(() => false));
  const next = checked.indexOf(false);
  return (
    <section className="audit-plan readiness">
      <div>
        <h2>Is this task ready for a pilot?</h2>
        <p>Check what’s already in place for the task you just estimated. Your answers stay on this page.</p>
        <div role="status">
          <strong className="eyebrow text-blue">{next === -1 ? 'Pilot plan' : 'Next step'}</strong>
          <p>{next === -1 ? pilot : readiness[next][1]}</p>
        </div>
      </div>
      <fieldset>
        <legend className="eyebrow">
          Readiness check / {checked.filter(Boolean).length} of {readiness.length}
        </legend>
        {readiness.map(([item], i) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={checked[i]}
              onChange={() => setChecked((state) => state.map((value, j) => (i === j ? !value : value)))}
            />
            {item}
          </label>
        ))}
      </fieldset>
    </section>
  );
}

export default function AuditPage() {
  return (
    <>
      <Navigation />
      <main className="shell audit">
        <section className="audit-intro">
          <div className="eyebrow">
            <span className="signal-dot" /> AI readiness assessment <span>1–2 weeks</span>
          </div>
          <h1 className="display">
            What should you
            <br /> automate <span>first?</span>
          </h1>
        </section>
        <section className="audit-plan">
          <div>
            <h2>Start with one recurring task.</h2>
            <p>
              Use the sliders to estimate how much time it takes. Then consider the cost of a mistake. An hour
              spent checking a payment can be worth keeping.
            </p>
            <p>
              During the audit, we map your workflows, check data access and rank the changes by expected
              return, effort and risk.
            </p>
            <a href={calendar} target="_blank" rel="noopener noreferrer" className="action dark">
              Discuss the audit <ArrowUpRight size={17} />
            </a>
          </div>
          <TimeEstimator />
        </section>
        <ReadinessCheck />
        <section className="block-space audit-report">
          <p className="eyebrow text-blue">Sample audit / Illustrative recommendations</p>
          <h2 className="display">
            Three different calls<span>.</span>
          </h2>
          {sample.map(([task, goal, decision, why], i) => (
            <article key={task}>
              <div>
                <h3>{task}</h3>
                <p>{goal}</p>
              </div>
              <span className={'verdict rank-' + i}>{decision}</span>
              <p>{why}</p>
            </article>
          ))}
        </section>
        <section className="join">
          <div>
            <h2>What you take away</h2>
            <p>
              A workflow map, a technology assessment and a ranked plan with expected costs, returns, rollout
              dates and owners. We include an executive summary for the people funding the work.
            </p>
          </div>
          <a className="action" target="_blank" rel="noopener noreferrer" href={calendar}>
            Book a call <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
