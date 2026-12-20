import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Demo } from '@/components/Demos';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import projects from '@/data/portfolio.json';
import { casePaths } from '@/data/site';

import { examples, nextSteps } from '@/data/examples';
export default function CasePage() {
  const { pathname } = useLocation();
  const project = projects.find((p) => casePaths[p.id] === pathname.replace(/\/$/, '').toLowerCase())!;
  const [name, url] = nextSteps[project.id];
  return (
    <>
      <Navigation />
      <main className="case-page">
        <article>
          <header className="work-feature shell">
            <div>
              <Link to="/case-studies" className="eyebrow">
                ← Case studies / {project.category}
              </Link>
              <h1 className="display">
                {project.title}
                <span>.</span>
              </h1>
              <p className="intro-copy">{project.summary}</p>
              <a href="#method" className="text-link">
                How it works <ArrowRight size={16} />
              </a>
            </div>
            <Demo id={project.id} key={project.id} />
          </header>
          <section id="method" className="shell service-map">
            <div className="case-intro">
              <h2>{project.headline}</h2>
              <div>
                <p>{project.story}</p>
                <p>{project.build}</p>
                <p>{project.value}</p>
                {project.url && (
                  <a className="text-link" href={project.url}>
                    Source on GitHub <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
            </div>
            <div className="case-steps">
              {examples[project.id].map(([label, detail], i) => (
                <div key={label}>
                  <span className="eyebrow text-blue">0{i + 1} / Example</span>
                  <h3>{label}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
        <div className="more-reading">
          <div className="shell join">
            <Link className="text-link" to={project.id === 'controls' ? '/services' : '/blog#' + project.id}>
              {project.id === 'controls' ? 'Workflow consulting' : 'Related field note'}{' '}
              <ArrowRight size={16} />
            </Link>
            <Link className="action" to={url}>
              {name}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
