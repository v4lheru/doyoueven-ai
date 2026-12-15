import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from './Navigation';
import { calendar, services, pages } from '@/data/links';

const social = [
  ['LinkedIn', 'https://www.linkedin.com/in/pesicuros/'],
  ['GitHub', 'https://github.com/v4lheru'],
  ['Ahead advisor profile', 'https://www.jumpahead.ai/vetted/uros-pesic-24?via=badge'],
];
export default function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <a href={calendar} target="_blank" rel="noopener noreferrer">
              Book a call <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <p className="eyebrow">Studio</p>
            {pages.map(([name, url]) => (
              <Link key={url} to={url}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <p className="eyebrow">Services</p>
            {services.map(([name, url]) => (
              <Link key={url} to={url}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <p className="eyebrow">Connect</p>
            {social.map(([name, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
        <div className="credits">
          <p>© {new Date().getFullYear()} doyoueven.ai</p>
          <a href="#root">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
