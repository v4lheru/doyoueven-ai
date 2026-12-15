import semrush from '@/assets/logos/clients/semrush-adobe.svg';
import signals from '@/assets/logos/clients/marketing-signals.svg';
import nomadz from '@/assets/logos/clients/nomadz.webp';
import foxtery from '@/assets/logos/clients/foxtery.svg';
import uprighted from '@/assets/logos/clients/uprighted.svg';
import veza from '@/assets/logos/clients/veza-digital.svg';
import uplimit from '@/assets/logos/clients/uplimit-white.webp';

const sizes = [
  [1305, 310],
  [213, 23],
  [280, 103],
  [280, 66],
  [122, 30],
  [1600, 380],
  [98, 24],
];
const clients = [
  ['Semrush (an Adobe company)', semrush, 'www.semrush.com'],
  ['Marketing Signals', signals, 'marketingsignals.com'],
  ['Nomadz', nomadz, 'www.nomadz.com'],
  ['Uplimit', uplimit, 'uplimit.com'],
  ['Foxtery', foxtery, 'foxtery.com'],
  ['Veza Digital', veza, 'www.vezadigital.com'],
  ['Uprighted', uprighted, 'www.uprighted.com'],
];

export default function TrustedBy() {
  return (
    <section className="trusted">
      <div className="shell">
        <h2 className="eyebrow">Trusted by</h2>
        {clients.map(([name, src, domain], i) => (
          <a key={name} href={'https://' + domain + '/'} target="_blank" rel="noopener noreferrer">
            <img src={src} width={sizes[i][0]} height={sizes[i][1]} loading="lazy" alt={name} />
          </a>
        ))}
      </div>
    </section>
  );
}
