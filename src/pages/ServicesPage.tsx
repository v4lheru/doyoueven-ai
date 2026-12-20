import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Workflow from '@/components/Workflow';
import PageHeading from '@/components/PageHeading';
import CTA from '@/components/CTA';

import { capabilities, consulting, paths } from '@/data/capabilities';
export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeading
          label="Business process automation"
          title="Workflow automation consulting"
          intro="We help operations teams decide what to automate, connect their tools and test the result. Try the feedback workflow to see where a human review makes a difference."
          visual={<Workflow />}
        >
          <a href="#capabilities" className="action">
            What we build <ArrowRight size={17} />
          </a>
          <Link to="/ai-readiness-audit#roi" className="text-link">
            Estimate your ROI
          </Link>
        </PageHeading>
        <section className="shell">
          <h2 className="display mb-8">
            How we work<span>.</span>
          </h2>
          <div className="case-steps">
            {consulting.map(([title, detail], i) => (
              <div key={title}>
                <span className="eyebrow text-blue">0{i + 1} / Consulting</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="shell service-map" id="capabilities">
          {capabilities.map(([id, name, question, description, label, url], i) => (
            <article key={id} id={id}>
              <div>
                <span className="eyebrow text-blue">
                  0{i + 1} / {name}
                </span>
                <h2>{question}</h2>
              </div>
              <div>
                <p>{description}</p>
                <Link to={url} className="text-link">
                  {label}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </section>
        <section id="training" className="service-paths">
          <div className="shell block-space split">
            <h2 className="display">
              Where to start<span>.</span>
            </h2>
            <div>
              {paths.map(([title, body, url]) => (
                <Link key={url} to={url}>
                  <h3>
                    {title}
                    <ArrowRight />
                  </h3>
                  <p>{body}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
