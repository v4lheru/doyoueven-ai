import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

import syntuniaLogo from '@/assets/logos/partners/syntunia.svg';

import synapticLabsLogo from '@/assets/logos/partners/synaptic-labs.png';
import synthmindsLogo from '@/assets/logos/partners/synthminds.jpeg';
import joshPhoto from '@/assets/logos/partners/josh.webp';

type Partner = {
  name: string;
  tagline: string;
  description: string;
  focus: string[];
  href: string;
  ctaLabel: string;
  image: string;
  imageAlt?: string;
  imageClassName?: string;
};

const partners: Partner[] = [
  {
    name: 'Synaptic Labs',
    tagline: 'Practical AI for healthcare, nonprofits and small business.',
    description:
      'Synaptic Labs helps teams map where AI actually fits, learn to use it, and build the workflows that make it stick. As Chief Automation Engineer from 2023 to 2026, Uroš built custom applications and taught hands-on AI workshops there.',
    focus: ['AI strategy', 'Team education', 'Workflow implementation', 'AI readiness assessments'],
    href: 'https://www.synapticlabs.ai/',
    ctaLabel: 'Visit Synaptic Labs',
    image: synapticLabsLogo,
    imageAlt: 'Synaptic Labs Professor Synapse brand mark',
    imageClassName: 'object-contain p-3',
  },
  {
    name: 'Syntunia',
    tagline: 'Private models built around your expertise.',
    description:
      'Syntunia turns proprietary expertise into private, inspectable AI models, bringing synthetic data creation, fine-tuning and evaluation into one controlled loop. Joseph Rosenbaum built the underlying technology and leads backend engineering. As co-founder, Uroš works on integrations and the product itself. Syntunia is in development.',
    focus: ['Private AI models', 'Synthetic data', 'Fine-tuning', 'Evaluation'],
    href: 'https://syntunia.com/',
    ctaLabel: 'Explore Syntunia',
    image: syntuniaLogo,
    imageClassName: 'object-contain p-2',
  },
  {
    name: 'Synthminds',
    tagline: 'AI strategy and training for teams.',
    description:
      'Synthminds leads AI strategy, design and training. We build the integrations and automations for teams putting that training into practice.',
    focus: ['AI consulting', 'AI education', 'AI design', 'AI integration'],
    href: 'https://www.synthminds.ai/',
    ctaLabel: 'Visit Synthminds',
    image: synthmindsLogo,
    imageAlt: 'Synthminds brand mark',
    imageClassName: 'object-cover',
  },
  {
    name: 'Joshua Francis',
    tagline: 'Websites that build trust on first contact.',
    description:
      'Joshua designs websites for service businesses. He shapes how visitors discover the offer and submit an inquiry. We connect the form to the systems that qualify, route and follow up with those leads.',
    focus: ['Website rebuilds', 'Brand credibility', 'Conversion design', 'Premium service brands'],
    href: 'https://www.joshuafrancis.ca/',
    ctaLabel: 'Visit Joshua Francis',
    image: joshPhoto,
    imageAlt: 'Portrait of Joshua Francis',
    imageClassName: 'object-cover object-top',
  },
];

export default function PartnersPage() {
  const [index, setIndex] = useState(0);
  const current = partners[index];
  return (
    <>
      <Navigation />
      <main className="network shell">
        <p className="eyebrow">
          <span className="signal-dot" />
          Studio network
        </p>
        <h1 className="display">
          Partners<span>.</span>
        </h1>
        <div className="directory">
          <div className="people">
            {partners.map((partner, i) => (
              <button key={partner.name} aria-pressed={i === index} onClick={() => setIndex(i)}>
                <img src={partner.image} className={partner.imageClassName} alt="" />
                {partner.name}
                <ArrowRight size={20} />
              </button>
            ))}
          </div>
          <article key={index} className={'profile-sheet person-' + index} aria-live="polite">
            <div>
              <img
                className={current.imageClassName}
                src={current.image}
                alt={current.imageAlt || current.name}
              />
              <span className="eyebrow">
                0{index + 1} / 0{partners.length}
              </span>
            </div>
            <h2>{current.tagline}</h2>
            <p>{current.description}</p>
            <ul>
              {current.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="text-link" href={current.href} rel="noopener noreferrer" target="_blank">
              {current.ctaLabel} <ArrowUpRight size={17} />
            </a>
          </article>
        </div>
        <div className="join">
          <h2>Have a project we could build together?</h2>
          <Link className="action" to="/contact">
            Work with us <ArrowRight size={17} />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
