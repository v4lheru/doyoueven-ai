import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function About({ page = false }: { page?: boolean }) {
  const Title = page ? 'h1' : 'h2';
  return (
    <section className={'shell block-space studio-profile' + (page ? ' bio-page' : '')} id="about">
      <div className="studio-opening">
        <div>
          <p className="eyebrow">
            <span className="signal-dot" />
            About the studio
          </p>
          <Title className="display">
            doyoueven<span>.ai</span>
          </Title>
          <p className="intro-copy">
            We’re an independent AI engineering studio. We work alongside the people who run your operations,
            from mapping the first manual step to handing over a system your team can maintain.
          </p>
          <Link to={page ? '/partners' : '/about'} className="text-link">
            {page ? 'Meet our partners' : 'Inside the studio'} <ArrowRight size={18} />
          </Link>
        </div>
        <div className="founder">
          <div className="portrait-frame">
            <img
              className="portrait"
              src="/speaking/uros-pesic.webp"
              width="500"
              height="500"
              loading={page ? 'eager' : 'lazy'}
              alt="Uroš Pešić"
            />
          </div>
          <div>
            <div className="eyebrow text-blue">Founder</div>
            <h3>Uroš Pešić</h3>
            <p>
              AI Workflow Architect at <a href="https://www.semrush.com/">Semrush</a> and co-founder of{' '}
              <a href="https://syntunia.com/">Syntunia</a>.
            </p>
            <a
              href="https://www.linkedin.com/in/pesicuros/"
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>{' '}
            <Link className="speaker-profile text-link" to="/speaking">
              Speaking <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
      <div className="vault-stats">
        <div>
          <p className="eyebrow text-blue">September 2026 snapshot</p>
          <h2>One enterprise environment</h2>
        </div>
        {[
          [144, 'Workflows authored'],
          [63, 'Active workflows'],
          [16, 'Business functions'],
          [54, 'Initiatives shipped'],
        ].map(([n, label]) => (
          <div key={label}>
            <b>{n}</b>
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}
