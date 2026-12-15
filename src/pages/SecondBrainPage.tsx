import { SecondBrainSpotlight } from '@/components/SecondBrainSpotlight';
import { calendar } from '@/data/links';
import { ArrowUpRight, Check, LockKeyhole, Cloud } from 'lucide-react';
import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

import CompanyBrain from '@/components/CompanyBrain';
import { stages, tiers, faqs, companyTiers, companyTerms, costTerms } from '@/data/vault';
function Packages({ tiers }: { tiers: typeof companyTiers }) {
  return (
    <div className="tiers">
      {tiers.map((tier) => (
        <article key={tier.name} className={tier.featured ? 'tier-featured' : ''}>
          <h3>{tier.name}</h3>
          <div>
            <strong>{tier.price}</strong>
            {tier.period}
          </div>
          <p>{tier.bestFor}</p>
          <ul>
            {tier.features.map((feature) => (
              <li key={feature}>
                <Check size={15} />
                {feature}
              </li>
            ))}
          </ul>
          <p>{tier.timeline}</p>
          <a href={calendar} target="_blank" rel="noopener noreferrer" className="action">
            Discuss {tier.name} <ArrowUpRight size={16} />
          </a>
        </article>
      ))}
    </div>
  );
}
export default function SecondBrainPage() {
  const [stage, setStage] = useState(0);
  const [, file, sample, explanation] = stages[stage];
  return (
    <>
      <Navigation />
      <main>
        <SecondBrainSpotlight page />
        <nav className="shell brain-options" id="packages" aria-label="Compare Second Brain packages">
          <a href="#company-pricing">
            <span>Company assessment</span>
            <b>
              From $12,000 <ArrowUpRight size={17} />
            </b>
          </a>
          <a href="#pricing">
            <span>Personal setup</span>
            <b>
              From $2,500 <ArrowUpRight size={17} />
            </b>
          </a>
        </nav>
        <CompanyBrain />
        <section className="shell block-space brain-rates" id="company-pricing">
          <h2 className="display">
            Company pricing<span>.</span>
          </h2>
          <p>
            Start with a free 30-minute call. We’ll send a written proposal with dates and scope. You own the
            access policy, group map, project guides, code and evaluation data. Your data stays in your
            accounts.
          </p>
          <Packages tiers={companyTiers} />
          <p>
            {companyTerms} {costTerms}
          </p>
          <a className="text-link" href="#individuals">
            Looking for a personal setup? <ArrowUpRight size={16} />
          </a>
        </section>
        <section id="individuals" className="personal-brain">
          <div className="shell vault-stats">
            <div>
              <p className="eyebrow text-blue">For individuals</p>
              <h2>A personal vault in numbers</h2>
            </div>
            <div>
              <b>55</b> projects
            </div>
            <div>
              <b>1.9 GB</b> session history
            </div>
            <div>
              <b>80+</b> linked pages
            </div>
          </div>
          <section className="shell block-space pipeline">
            <div>
              <p className="eyebrow text-blue">Your personal Second Brain</p>
              <h2 className="display">
                One memo becomes a wiki page<span>.</span>
              </h2>
              <p>
                We set up an Obsidian vault around your work. You own the Python code and the Markdown files,
                with updates that run on your schedule.
              </p>
              <a
                href="https://github.com/v4lheru/obsidian-kb-pipeline"
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore the open-source pipeline <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="notebook interactive-panel">
              <div>
                {stages.map(([name], i) => (
                  <button key={name} aria-pressed={stage === i} onClick={() => setStage(i)}>
                    {name}
                  </button>
                ))}
              </div>
              <div key={stage} aria-live="polite">
                <div className="eyebrow">Sample vault / {file}</div>
                <blockquote>{sample}</blockquote>
                <p>{explanation}</p>
              </div>
            </div>
          </section>
          <section className="privacy">
            <div className="shell block-space">
              <h2 className="display">Choose where it runs.</h2>
              <div>
                <article>
                  <LockKeyhole />
                  <h3>On your machine</h3>
                  <p>
                    A small open-source model processes local files offline. You can keep the archive and
                    inference on your own hardware with no per-request fees.
                  </p>
                </article>
                <article>
                  <Cloud />
                  <h3>With an AI provider</h3>
                  <p>
                    Send selected content to your chosen model’s API for classification and synthesis. We
                    review what leaves your machine and show you how to monitor usage costs.
                  </p>
                </article>
              </div>
            </div>
          </section>
          <section id="pricing" className="shell block-space brain-rates">
            <h2 className="display">
              Personal pricing<span>.</span>
            </h2>
            <p>
              Start with a free 30-minute call to map your sources. We build the vault, run it on your data
              and tune it with you before handoff.
            </p>
            <Packages tiers={tiers} />
            <p>{costTerms}</p>
          </section>
          <section className="shell split block-space">
            <h2 className="display">
              Personal FAQs<span>.</span>
            </h2>
            <Accordion type="single" collapsible>
              {faqs.map(({ q, a }) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </section>
      </main>
      <Footer />
    </>
  );
}
