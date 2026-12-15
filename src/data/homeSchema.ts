export const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I know if my business is ready for AI or automation?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'An AI readiness audit looks at where your team spends time, what data you have, and how you handle exceptions. We use that to rank the opportunities and recommend a first project.',
      },
    },
    {
      '@type': 'Question',
      name: 'What can you actually build?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build custom applications, internal tools, n8n workflows, AI assistants, and data pipelines. For example, one workflow checks whether a product report’s claims match the underlying feedback.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you work within our existing tools and ecosystem?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We work with tools such as HubSpot, Slack, Notion, Airtable, and Google Workspace. For custom systems, we start by reviewing the APIs, export options, and access controls.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the most common pain points you solve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Common examples include entering the same data in multiple systems, assembling weekly reports by hand, and chasing approvals. A good starting point is a task your team repeats often and can describe step by step.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do we get started?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Book a free 30-minute discovery call. Bring one process that slows your team down. We’ll walk through it and decide whether a single automation, a broader audit, or a custom application makes sense.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer training for teams?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We run hands-on training for individuals and teams, including Claude Code and Codex for developers and Claude Cowork for knowledge work. We practice on tasks participants need to do in their own roles.',
      },
    },
  ],
};

export const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AI & Workflow Automation Consulting',
  provider: { '@type': 'Organization', name: 'doyoueven.ai', url: 'https://www.doyoueven.ai' },
  areaServed: 'Worldwide',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Automation Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Workflow Automation',
          description:
            'End-to-end automation that connects your entire stack. From simple triggers to complex multi-step workflows.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI & Agentic Systems',
          description:
            'Agentic workflows, retrieval, evaluation and custom tools engineered for reliable production use.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Data Architecture',
          description:
            'Data pipelines, historical snapshots and operational reporting across the tools your team uses.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'System Integration',
          description:
            'Connect sales, billing and operations systems with clear rules for conflicts, retries and review.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom AI Applications',
          description: 'Internal tools, dashboards and AI-enabled applications built around real operations.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Training',
          description:
            'Claude Code, Codex, Claude Cowork and practical AI adoption training for teams and individuals.',
        },
      },
    ],
  },
};
