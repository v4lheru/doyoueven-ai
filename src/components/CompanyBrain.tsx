import { ArrowRight } from 'lucide-react';
import AccessMap from './AccessMap';

export default function CompanyBrain() {
  return (
    <section className="company-brain" id="companies">
      <div className="shell block-space">
        <header>
          <div>
            <p className="eyebrow text-blue">For companies</p>
            <h2 className="display">
              Who can see
              <br />
              what<span>?</span>
            </h2>
          </div>
          <div>
            <p>
              Your team wants to know what went wrong. Your partner needs a status update. Second Brain checks
              which documents each person can read before it searches for an answer.
            </p>
            <a href="#company-pricing" className="text-link">
              Company pricing <ArrowRight size={16} />
            </a>
          </div>
        </header>
        <AccessMap />
      </div>
      <ol className="shell brain-method">
        <li>
          <span className="eyebrow">01 / Prepare</span>
          <h3>Map the sources</h3>
          <p>
            Read-only connectors bring in approved wiki pages and tickets. We tag each record by group and
            project. Anything missing a tag waits for review.
          </p>
        </li>
        <li>
          <span className="eyebrow">02 / Answer</span>
          <h3>Use the same rules everywhere</h3>
          <p>
            Chat, assistants and automations use one search service. A project guide defines the scope. If
            evidence runs out, the answer points to the owner.
          </p>
        </li>
        <li>
          <span className="eyebrow">03 / Evaluate</span>
          <h3>Test with real questions</h3>
          <p>
            Your team writes reference answers. We repeat each question five times, check the facts and
            citations, test for leaks and compare response times with today’s process.
          </p>
        </li>
      </ol>
    </section>
  );
}
