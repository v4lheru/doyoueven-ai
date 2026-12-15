import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Workflow from '@/components/Workflow';
import PageHeading from '@/components/PageHeading';
import CTA from '@/components/CTA';

import { capabilities, paths } from '@/data/capabilities';
export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeading
          label="Services"
          title="Workflow automation services"
          intro="We connect business systems with n8n, APIs and AI agents. Run a sample workflow to see how customer feedback gets checked before it reaches a report."
          visual={<Workflow />}
        >
          <a href="#capabilities" className="action">
            What we build <ArrowRight size={17} />
          </a>
          <Link to="/case-studies" className="text-link">
            See our work
          </Link>
        </PageHeading>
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
