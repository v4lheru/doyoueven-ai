export const stages = [
  [
    'Collect',
    'voice-memo.txt',
    '“I keep hearing the same request on calls. Show me what the client will see before I send the link.”',
    'We connect the sources you choose and import new items on a schedule. Repeated content and boilerplate get filtered out.',
  ],
  [
    'Extract',
    'research.md',
    'A report author needs to preview what a guest can see. Source → voice memo.',
    'The pipeline looks for reusable findings, decisions and open questions. Every extracted point links back to the material behind it.',
  ],
  [
    'Connect',
    'launch-plan.md',
    'Guest access → [[Research]] → [[Decisions]] → [[Prototype]]',
    'Related ideas across meetings, voice notes and AI chats get grouped into topics. The wiki links the new request to the launch decision.',
  ],
  [
    'Review',
    'decisions.md',
    'Launch remains on hold. The design includes a guest preview, but permission tests are still open.',
    'We check the first run together, adjust what gets kept and show you how to run it. Premium adds checks for contradictions and outdated information.',
  ],
];
export const tiers = [
  {
    name: 'Standard',
    price: '$2,500',
    bestFor: 'Individual knowledge workers with a clear set of tools and 3–5 core domains.',
    timeline: '2–3 weeks from kickoff to handoff.',
    features: [
      'Intake questionnaire + 1 discovery call (60 min)',
      'Custom pipeline build with up to 3 input source adapters',
      'Personalized taxonomy and wiki schema for your domains',
      'Obsidian vault with an agent guide, index and import log',
      'Automated weekly scheduling',
      '1 follow-up tuning session (45 min)',
      'Setup documentation',
    ],
  },
  {
    name: 'Premium',
    price: '$4,000',
    bestFor: 'Founders, fractional executives, or advisors juggling multiple domains and client contexts.',
    timeline: '2–3 weeks + 30 days support.',
    featured: true,
    features: [
      'Includes Standard setup',
      '2 discovery calls for a deeper workflow audit',
      'Up to 6 input source adapters',
      'Advanced classification tuning — custom scoring rubric',
      'Drift detection and contradiction flagging enabled',
      'Merge duplicate notes even when the wording differs',
      'Hourly chat and meeting checks, weekly call imports and a shared work log for agents',
      '2 follow-up tuning sessions (45 min each)',
      '30 days of async support (email/Slack)',
      'Priority scheduling',
    ],
  },
  {
    name: 'Retainer',
    price: '$1,500',
    period: '/month',
    bestFor: 'People whose workflow evolves frequently and want their Second Brain to evolve with them.',
    timeline: 'Requires Standard or Premium as initial setup.',
    features: [
      'Monthly pipeline updates and new adapter builds',
      'Taxonomy evolution — new domains, refined clustering',
      'Monthly quality audits and threshold retuning',
      'Priority support (email/Slack, 24-hour response)',
      'New feature integration as the engine evolves',
    ],
  },
];

export const faqs = [
  {
    q: 'Do I need to be technical?',
    a: 'No. You fill out a questionnaire, get on a call, and we build it. After setup you run it with a single command — or it runs automatically on a schedule.',
  },
  {
    q: 'What tools can you connect to?',
    a: 'Anything with an export or API. Common sources include Claude, Gemini, Obsidian, Notion, Apple Notes, Roam, Slack, email, voice memos, Google Docs, PDFs, HubSpot, and Salesforce. Niche tools are handled during discovery.',
  },
  {
    q: 'Where does my data go?',
    a: 'You choose. For maximum privacy, the entire pipeline can run locally on your machine with a small open-source model — your data never leaves your computer. For higher quality synthesis, we can connect an external AI API of your choice. We’ll help you decide based on your sensitivity and quality needs.',
  },
  {
    q: 'What about AI API costs?',
    a: 'If you choose the external AI API option, the initial estimate is $2–10 a month. Actual costs depend on the model and volume. The local model option has zero ongoing API costs. We set up your API key during the build and show you how to monitor usage.',
  },
  {
    q: 'Can I customize it after handoff?',
    a: 'Yes. The pipeline is open Python code on your machine. You can modify it directly or use the retainer for ongoing changes.',
  },
  {
    q: "What if I don't use Obsidian?",
    a: 'Obsidian is the default — local-first, markdown-based, with an interactive graph view. The wiki writer is modular, so we can adapt to Logseq, Notion, or plain markdown during discovery.',
  },
  {
    q: 'How is this different from built-in AI memory?',
    a: 'Built-in memory is typically a limited list of facts. Your Second Brain is a curated, structured knowledge graph that synthesizes insights across sources, catches contradictions, and improves over time.',
  },
  {
    q: "What's the refund policy?",
    a: "If after the discovery call you decide it's not a fit, you pay nothing. If the pipeline doesn't deliver value after the tuning session, we refund 50% of the build fee.",
  },
];

export const companyTiers = [
  {
    name: 'Assessment',
    price: '$12,000',
    bestFor: 'Decide whether to buy a product, build your own system or combine the two.',
    timeline: '4–5 weeks from kickoff.',
    features: [
      'Two workshops with your sponsor and access owner',
      'Inventory of sources, groups and access rules, with one project mapped in full',
      '30–50 real questions, answers written by your team and a baseline for how long each answer takes today',
      'Up to three options tested for accuracy, consistency, privacy and speed',
      'A written recommendation with running costs per group',
    ],
  },
  {
    name: 'Build',
    price: '$35,000',
    featured: true,
    bestFor: 'Launch a pilot with one or two groups. The assessment is included in this price.',
    timeline: '10–12 weeks including assessment.',
    features: [
      'Read-only connections to up to three sources, with nightly project summaries',
      'A shared glossary, project guides and group access rules applied before search',
      'A chat bot and an MCP server for AI assistants and automations',
      'Expand the test set toward 100 questions and check for cross-group leaks',
      'Monitoring, rollback instructions, handover and 60 days of support',
    ],
  },
  {
    name: 'Retainer',
    price: '$2,500',
    period: '/month',
    bestFor: 'Keep results accurate as teams, permissions and tools change.',
    timeline: 'Available after Assessment or Build.',
    features: [
      'Review new sources and test access boundaries for new groups',
      'Rerun reference questions monthly and check automated scores against human judgments',
      'Review permissions quarterly with your access owner',
      'Connect more assistants, automations and agents',
      'Priority support with a one-business-day response',
    ],
  },
];
export const companyTerms =
  'Company packages cover up to four groups and three sources. We quote larger setups after discovery. Timelines assume you name a sponsor, an access owner and people to verify answers in week one.';
export const costTerms =
  'Prices exclude model usage, software licenses, hosting and connector fees. You pay providers directly or we bill you at cost.';
