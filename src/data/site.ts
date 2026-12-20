import projects from './portfolio.json';

export const origin = 'https://www.doyoueven.ai';
export const casePaths: Record<string, string> = {
  renewals: '/case-studies/churn-prediction',
  feedback: '/case-studies/customer-feedback-analysis',
  controls: '/case-studies/financial-reconciliation',
  repacted: '/case-studies/repacted',
};
export type Page = {
  path: string;
  component: string;
  label: string;
  title: string;
  description: string;
  parent?: string;
  type?: 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'Article';
  service?: string;
  project?: string;
};
export const pages: Page[] = [
  {
    path: '/',
    component: 'Index',
    label: 'doyoueven.ai',
    title: 'AI Automation Studio & Custom Software | doyoueven.ai',
    description:
      'We build AI systems, custom applications and automated workflows for operations teams. Try interactive case studies or book a free discovery call.',
  },
  {
    path: '/services',
    component: 'ServicesPage',
    label: 'Workflow automation',
    title: 'Workflow Automation Consulting & Services | doyoueven.ai',
    description:
      'Map a manual process, test a pilot and hand it over to your team. Explore workflow automation consulting with n8n, custom integrations and AI.',
    service: 'Business process automation consulting and integration',
  },
  {
    path: '/ai-training',
    component: 'AITrainingPage',
    label: 'AI training',
    title: 'AI Training for Teams | Claude Code, Codex & Cowork',
    description:
      'Learn Claude Code, Codex and Cowork with Uroš Pešić, a teaching assistant at Uprighted. Try a prompt exercise or book a hands-on AI workshop for your team.',
    parent: '/services',
    service: 'Hands-on AI training for teams and individuals',
  },
  {
    path: '/custom-ai-applications',
    component: 'CustomApplicationsPage',
    label: 'Custom AI applications',
    title: 'Custom AI Development for Internal Tools & Apps | DYE',
    description:
      'We build internal tools, dashboards and portals with AI where it helps. Try a catalog reconciliation app that catches conflicts between sales and billing.',
    parent: '/services',
    service: 'Custom AI application development',
  },
  {
    path: '/second-brain',
    component: 'SecondBrainPage',
    label: 'Second Brain',
    title: 'Second Brain for Individuals & Companies | doyoueven.ai',
    description:
      'Compare a personal Obsidian vault from $2,500 with a company knowledge base from $12,000 for assessment. Try a demo of answers with sources and group permissions.',
    service: 'Personal and company AI knowledge bases',
  },
  {
    path: '/case-studies',
    component: 'CaseStudiesPage',
    label: 'AI case studies',
    title: 'AI & Workflow Automation Case Studies | doyoueven.ai',
    description:
      'Try interactive case studies in financial reconciliation, churn prediction, customer feedback analysis and AI coding agents. Explore selected automation projects.',
    type: 'CollectionPage',
  },
  {
    path: '/about',
    component: 'AboutPage',
    label: 'About the studio',
    title: 'About doyoueven.ai | AI Engineering Studio & Founder',
    description:
      'Meet studio founder Uroš Pešić. See the engineering record behind the studio, explore our open-source projects and learn how we verify AI systems.',
    type: 'AboutPage',
  },
  {
    path: '/ai-readiness-audit',
    component: 'AuditPage',
    label: 'AI readiness assessment',
    title: 'Automation ROI Calculator & AI Readiness Audit | doyoueven.ai',
    description:
      'Estimate automation ROI, payback and hours saved with your own costs. Download the monthly forecast and check whether your workflow is ready for a pilot.',
    parent: '/services',
    service: 'AI readiness assessment and automation audit',
  },
  {
    path: '/blog',
    component: 'BlogPage',
    label: 'Field notes',
    title: 'AI Engineering Field Notes | Testing, Data & Automation',
    description:
      'Practical notes on detecting data leakage in churn models, verifying customer feedback summaries and testing changes made by coding agents.',
    type: 'CollectionPage',
  },
  {
    path: '/contact',
    component: 'ContactPage',
    label: 'Contact',
    title: 'Contact doyoueven.ai | Book a Free Discovery Call',
    description:
      'Tell us about a workflow, application or AI training need. Send a project brief directly to Uroš or book a free 30-minute call with the studio.',
    type: 'ContactPage',
  },
  {
    path: '/partners',
    component: 'PartnersPage',
    label: 'Partners',
    title: 'Studio Partners | AI, Design & Operations | DYE',
    description:
      'Meet our collaborators in AI, education, design and operations, including Synaptic Labs, Syntunia, Synthminds and Joshua Francis.',
  },
  {
    path: '/speaking',
    component: 'SpeakingPage',
    label: 'Speaking',
    title: 'Uroš Pešić | AI Conference Speaker & Workshop Leader',
    description:
      'Invite Uroš Pešić to speak about AI in marketing, data analysis and workflow automation. Watch a conference talk, explore past sessions and get a speaker bio.',
  },
  {
    path: '/n8n-workflows',
    component: 'N8nPage',
    label: 'n8n workflows',
    title: '24 n8n Workflow Examples for Operations Teams | doyoueven.ai',
    description:
      'Explore 24 handpicked n8n use cases across finance, IT, sales, marketing, product and research. Try four interactive workflow examples with sample data.',
    parent: '/services',
    service: 'n8n workflow automation and consulting',
  },
  ...projects
    .filter((p) => casePaths[p.id])
    .map((p) => ({
      path: casePaths[p.id],
      component: 'CasePage',
      label: p.title,
      parent: '/case-studies',
      project: p.id,
      type: 'Article' as const,
      title: (
        {
          renewals: 'Customer Churn Prediction Backtest | DYE Case Study',
          feedback: 'AI Customer Feedback Analysis | DYE Case Study',
          controls: 'Financial Reconciliation Automation | doyoueven.ai',
          repacted: 'rePACTed | Multi-Agent Orchestration for Claude Code',
        } as Record<string, string>
      )[p.id],
      description: p.summary,
    })),
];
export const missing: Page = {
  path: '/404',
  component: 'NotFound',
  label: 'Page not found',
  title: 'Page not found | doyoueven.ai',
  description: 'Find the studio, our services and our work on doyoueven.ai.',
};
export const markdownPath = (page: Page) => (page.path === '/' ? '/index.md' : page.path + '.md');
export function trail(page: Page) {
  if (page.path === '/') return [page];
  const parent = pages.find((p) => p.path === page.parent);
  return [pages[0], ...(parent ? [parent] : []), page];
}
