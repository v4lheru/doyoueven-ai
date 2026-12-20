import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const services = [
  [
    'Workflow automation',
    'We connect the steps between tools like Slack, HubSpot, and Google Workspace. When a step fails, your team can see what happened and safely pick up where it left off.',
    '/n8n-workflows',
  ],
  [
    'AI agents & integrations',
    'Give a team assistant access to your data and tools. We build in quality checks and hand decisions back to people at the steps that need judgment.',
    '/services#agents',
  ],
  [
    'Custom applications',
    'Replace scattered spreadsheets with dashboards, internal tools, and client portals that fit the way your team works.',
    '/custom-ai-applications',
  ],
  [
    'AI training',
    'Bring real tasks to a hands-on workshop. Your team will learn when to use Claude Code, Codex or Cowork, how to give instructions, and how to check the results.',
    '/ai-training',
  ],
  [
    'AI readiness audit',
    'We map manual work across your business and rank opportunities by effort, risk, and expected return. You get a plan for what to build first.',
    '/ai-readiness-audit',
  ],
];

export const Services = () => (
  <section id="services" className="shell split block-space">
    <div>
      <h2 className="display">
        Services<span>.</span>
      </h2>
      <Link className="text-link mt-6" to="/services">
        Workflow automation consulting <ArrowRight size={18} />
      </Link>
    </div>
    <Accordion type="single" collapsible defaultValue={services[0][0]}>
      {services.map(([name, copy, url], i) => (
        <AccordionItem key={name} value={name}>
          <AccordionTrigger>
            <span className="eyebrow text-blue">0{i + 1}</span>
            {name}
          </AccordionTrigger>
          <AccordionContent>
            <p>{copy}</p>
            <Link to={url} className="text-link mt-5">
              {i === 0 ? 'Explore 24 n8n workflow examples' : 'Explore service'} <ArrowRight size={16} />
            </Link>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);
