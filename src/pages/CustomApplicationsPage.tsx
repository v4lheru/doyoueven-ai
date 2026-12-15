import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Catalog from '@/components/Catalog';
import { ProjectDetail } from '@/components/Portfolio';
import projects from '@/data/portfolio.json';
import { calendar } from '@/data/links';

export default function CustomApplicationsPage() {
  const project = projects.find((p) => p.id === 'catalog')!;
  return (
    <>
      <Navigation />
      <main className="products">
        <div className="shell">
          <header>
            <p className="eyebrow">
              <span className="signal-dot" />
              Internal tools / Data products / Portals
            </p>
            <h1 className="display">
              Custom AI applications<span>.</span>
            </h1>
            <p className="intro-copy">
              Our custom AI development work starts with a decision your team makes across spreadsheets,
              inboxes and disconnected systems.
            </p>
          </header>
          <section className="product-stage">
            <div>
              <p className="eyebrow">Interactive prototype</p>
              <h2>
                One product.
                <br />
                Three versions.
              </h2>
              <p>
                Sales updates a plan, but billing still has the old price. Switch scenarios to see when the
                app can safely join records and when it asks a person to review them.
              </p>
              <ProjectDetail project={project}>
                <button className="text-link">
                  Read the case study <ArrowUpRight size={17} />
                </button>
              </ProjectDetail>
            </div>
            <Catalog />
          </section>
        </div>
        <section className="shell service-map">
          <article>
            <div>
              <p className="eyebrow text-blue">01 / Design</p>
              <h2>Start at the decision.</h2>
            </div>
            <div>
              <p>
                We sit with the people doing the work. What’s on their screen, what do they check in another
                tab, and who can approve a change? The first prototype covers a real decision and the
                exception that slows it down.
              </p>
            </div>
          </article>
          <article>
            <div>
              <p className="eyebrow text-blue">02 / Build</p>
              <h2>Use AI where judgment is hard to encode.</h2>
            </div>
            <div>
              <p>
                Use explicit rules to match known identifiers. Let a model suggest matches from messy
                descriptions and show the evidence beside its recommendation. Access stays tied to the user’s
                role.
              </p>
              <Link className="text-link" to="/case-studies/customer-feedback-analysis">
                Inspect a model’s sources <ArrowRight size={16} />
              </Link>
            </div>
          </article>
          <article>
            <div>
              <p className="eyebrow text-blue">03 / Handoff</p>
              <h2>Plan for the first failure.</h2>
            </div>
            <div>
              <p>
                Before launch, we replay duplicate events and interrupted runs. Your team gets a log of
                changes, a way to recover failed jobs, and documentation for maintaining the app and
                monitoring model costs.
              </p>
            </div>
          </article>
        </section>
        <div className="more-reading">
          <div className="shell join">
            <h2>Show us the spreadsheet.</h2>
            <a className="action dark" href={calendar} target="_blank" rel="noopener noreferrer">
              Book a discovery call <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
