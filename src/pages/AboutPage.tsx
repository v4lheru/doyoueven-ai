import { casePaths } from '@/data/site';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { About } from '@/components/About';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import projects from '@/data/portfolio.json';

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        <About page />
        <section className="process-story">
          <div className="shell block-space">
            <div className="eyebrow">The idea behind the forms</div>
            <h2 className="display">How we build.</h2>
            <div className="featured-grid">
              {projects
                .filter((p) => p.form)
                .map((p, i) => (
                  <Link key={p.id} to={casePaths[p.id]}>
                    <img src={'/forms/' + i + '.webp'} alt="" loading="lazy" />
                    <h3>
                      0{i + 1} / {p.form}
                    </h3>
                    <p>{p.metaphor}</p>
                    <span className="text-link">
                      {p.title}
                      <ArrowUpRight size={16} />
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </section>
        <section className="shell block-space studio-links">
          <h2 className="display">
            Beyond the studio<span>.</span>
          </h2>
          <a href="https://syntunia.com/">
            Syntunia · Co-founder and technical lead <ArrowUpRight />
          </a>
          <a href="https://www.synapticlabs.ai/">
            Synaptic Labs · Chief Automation Engineer, 2023–2026 <ArrowUpRight />
          </a>
          <Link to="/speaking">
            Conference talks <ArrowUpRight />
          </Link>
          <Link to="/speaking#teaching">
            Teaching experience <ArrowUpRight />
          </Link>
          <Link to="/speaking#education">
            Education and certifications <ArrowUpRight />
          </Link>
          <a href="https://github.com/Synaptic-Labs-AI/PACT-Plugin">
            PACT · Contributor <ArrowUpRight />
          </a>
          <a href="https://www.jumpahead.ai/vetted/uros-pesic-24?via=badge">
            Ahead · Vetted AI advisor <ArrowUpRight />
          </a>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
