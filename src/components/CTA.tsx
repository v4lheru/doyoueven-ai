import { ArrowUpRight } from 'lucide-react';
import { calendar } from '@/data/links';

export default function CTA() {
  return (
    <section id="contact">
      <div className="shell block-space">
        <div>
          <p className="eyebrow">Free 30-minute discovery call</p>
          <h2 className="display">
            Let’s talk<span>.</span>
          </h2>
        </div>
        <div className="actions">
          <a className="action" href={calendar} target="_blank" rel="noopener noreferrer">
            Book a discovery call <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
