import { useState } from 'react';
import { LayoutGrid, Play } from 'lucide-react';
import semrush from '@/assets/logos/clients/semrush-adobe.svg';
import signals from '@/assets/logos/clients/marketing-signals.svg';
import nomadz from '@/assets/logos/clients/nomadz.webp';
import foxtery from '@/assets/logos/clients/foxtery.svg';
import uprighted from '@/assets/logos/clients/uprighted.svg';
import veza from '@/assets/logos/clients/veza-digital.svg';
import uplimit from '@/assets/logos/clients/uplimit-white.webp';
import synaptic from '@/assets/logos/clients/synaptic-labs.svg';
import hubspot from '@/assets/logos/clients/hubspot.svg';

const organizations = [
  ['Semrush (an Adobe company)', semrush, 'www.semrush.com', 1305, 310],
  ['Synaptic Labs', synaptic, 'www.synapticlabs.ai', 217, 34],
  ['HubSpot', hubspot, 'www.hubspot.com', 1256, 356],
  ['Marketing Signals', signals, 'marketingsignals.com', 213, 23],
  ['Nomadz', nomadz, 'www.nomadz.com', 280, 103],
  ['Uplimit', uplimit, 'uplimit.com', 98, 24],
  ['Foxtery', foxtery, 'foxtery.com', 280, 66],
  ['Veza Digital', veza, 'www.vezadigital.com', 1600, 380],
  ['Uprighted', uprighted, 'www.uprighted.com', 122, 30],
] as const;

export default function TrustedBy() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="trusted" aria-labelledby="trusted-title" data-expanded={expanded}>
      <div className="shell">
        <div className="trusted-heading">
          <h2 className="eyebrow" id="trusted-title">
            Worked with
          </h2>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="organizations"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>
                <Play size={13} /> Resume
              </>
            ) : (
              <>
                <LayoutGrid size={13} /> Show all
              </>
            )}
          </button>
        </div>
        <div
          className="logo-window"
          id="organizations"
          onFocus={(event) => {
            if (
              event.target.matches(':focus-visible') &&
              !window.matchMedia('(prefers-reduced-motion: reduce)').matches
            )
              setExpanded(true);
          }}
        >
          {[false, true].map((copy) => (
            <div className="logo-track" key={String(copy)} aria-hidden={copy || undefined}>
              {organizations.map(([name, src, domain, width, height]) => (
                <a
                  key={domain}
                  href={'https://' + domain + '/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={copy ? -1 : undefined}
                >
                  <img src={src} width={width} height={height} alt={name} />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
