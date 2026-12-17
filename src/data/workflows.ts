export const selection =
  'What happens when an invoice arrives late or a customer reports the same issue twice? Try four interactive examples, then explore a selection from hundreds of workflows we’ve built.';

export interface Workflow {
  id: 'invoice' | 'support' | 'search' | 'feedback';
  name: string;
  team: string;
  title: string;
  intro: string;
  context: string;
  scenarios: [label: string, result: string][];
}

export const workflows: Workflow[] = [
  {
    id: 'invoice',
    name: 'Invoice intake',
    context: 'The full invoice workflow has 90 steps. This example follows one request.',
    team: 'Finance',
    title: 'What if the invoice comes later?',
    intro: 'A payment request opens a case. When does the invoice arrive?',
    scenarios: [
      [
        'Arrives a day late',
        'The case waits overnight. The invoice joins the original request and finance gets one complete file.',
      ],
      [
        'Attached up front',
        'Both documents arrive together. The matched file goes straight to finance for review.',
      ],
      [
        'Still missing',
        'The case stays open. Finance can see which document is missing before chasing the sender.',
      ],
    ],
  },
  {
    id: 'support',
    name: 'Support triage',
    context: 'Two help desks use this approach to handle requests directly in chat.',
    team: 'IT support',
    title: 'Does this need a ticket?',
    intro: 'A message arrives in a busy support channel. Try a new issue, a follow-up or a thank-you.',
    scenarios: [
      [
        '“I can’t edit my deal”',
        'Sales IT gets a new request with the conversation attached. The rep can stay in chat.',
      ],
      [
        '“The bill is still wrong”',
        'The thread points to an open Finance IT case. The owner gets the update without a duplicate ticket.',
      ],
      [
        '“Thanks, fixed it”',
        'The reply stays in the conversation. Neither desk gets a new item in its queue.',
      ],
    ],
  },
  {
    id: 'search',
    name: 'Knowledge search',
    context: 'The search assistant handled over 4,500 questions in 144 days.',
    team: 'Sales enablement',
    title: 'Which policy applies?',
    intro: 'A rep needs an answer they can verify. Try changing how much detail they give about a renewal.',
    scenarios: [
      [
        'Annual plan',
        'The answer links to the annual terms and the matching pricing table. The rep can check both before replying.',
      ],
      [
        'Monthly plan',
        'The guide and FAQ agree on the monthly renewal terms. Both sources are linked in the reply.',
      ],
      [
        'Plan unspecified',
        'The documents describe different renewal terms. The assistant asks which plan the customer has.',
      ],
    ],
  },
  {
    id: 'feedback',
    name: 'Feedback review',
    context: 'The monthly review also checks quotes against the original conversations.',
    team: 'Product',
    title: 'Is it really a trend?',
    intro:
      'A report flags a recurring issue. Three comments sound convincing until a reviewer checks who said what.',
    scenarios: [
      [
        'One thread, three quotes',
        'The draft goes back for revision. All three quotes came from one customer, so the report describes a single case.',
      ],
      [
        'Three customers',
        'Three separate customers describe the issue. The finding goes into the report with a link to each conversation.',
      ],
    ],
  },
];

type UseCase = { name: string; detail: string; demo?: Workflow['id'] };
export const useCases: { team: string; slug: string; test: string; items: UseCase[] }[] = [
  {
    team: 'Finance & IT',
    slug: 'finance-it',
    test: 'Send the same invoice twice, once without the attachment. Finance should see one complete request and one approval history.',
    items: [
      {
        name: 'Invoice processing',
        detail: 'Match late attachments to open requests so finance can review the complete file once.',
        demo: 'invoice',
      },
      {
        name: 'Help desk routing',
        detail:
          'Read the conversation around a message and send new issues and follow-ups to the right support desk.',
        demo: 'support',
      },
      {
        name: 'Purchase order reminders',
        detail:
          'Alert the person responsible when a purchase order needs more funding so they have time to act.',
      },
      {
        name: 'Hardware lifecycle reviews',
        detail:
          'Flag equipment due for review so procurement can plan replacements before the next buying cycle.',
      },
    ],
  },
  {
    team: 'Sales & success',
    slug: 'sales',
    test: 'Give the assistant two versions of a pricing policy. Check that its answer cites the current version and that the rep can open it.',
    items: [
      {
        name: 'Document search with citations',
        detail: 'Answer questions in chat and link to the passage a rep can share or double-check.',
        demo: 'search',
      },
      {
        name: 'Account handoffs',
        detail:
          'Turn sales conversations into a brief covering the customer’s goals, promises made and questions still open.',
      },
      {
        name: 'Onboarding follow-through',
        detail:
          'Pull agreed actions from a launch call into the team’s task tracker while the conversation is still fresh.',
      },
      {
        name: 'Call coaching',
        detail: 'Gather the calls selected for review so managers can coach from the exact words a rep used.',
      },
    ],
  },
  {
    team: 'Product',
    slug: 'product',
    test: 'Repeat the same complaint in a call, a ticket and a chat. Check that the report counts one customer and keeps all three references.',
    items: [
      {
        name: 'Feedback verification',
        detail: 'Trace a proposed trend to independent conversations before it goes into a product report.',
        demo: 'feedback',
      },
      {
        name: 'Demand shifts',
        detail: 'Compare requests across months to show which needs are emerging and which keep coming up.',
      },
      {
        name: 'Release tracking',
        detail:
          'Collect product updates in one tracker so customer-facing teams can find what changed between calls.',
      },
      {
        name: 'Expert feedback intake',
        detail:
          'Capture feedback from specialists directly in chat and put it in the review queue with its original context.',
      },
    ],
  },
  {
    team: 'Marketing',
    slug: 'marketing',
    test: 'Change the launch date after a brief is approved. Check that the campaign calendar updates and the owner sees which posts need review.',
    items: [
      {
        name: 'Creative brief intake',
        detail:
          'Turn a campaign request into a working brief and follow up with the requester about missing details.',
      },
      {
        name: 'Campaign scheduling',
        detail: 'Keep future social requests on file and remind the team when production needs to begin.',
      },
      {
        name: 'Pre-publish checks',
        detail: 'Identify broken links and missing images so an editor can fix a page before it goes out.',
      },
      {
        name: 'Partner follow-ups',
        detail:
          'Keep replies in the original email conversation and update the team’s board when a partner responds.',
      },
    ],
  },
  {
    team: 'Research',
    slug: 'research',
    test: 'Include three articles that quote the same press release. A useful briefing should show one announcement and identify the original source.',
    items: [
      {
        name: 'Industry news briefings',
        detail:
          'Bring newsletter coverage into one daily read so a team can follow a market across publications.',
      },
      {
        name: 'Community listening',
        detail:
          'Flag public discussions that mention a problem and take the reviewer back to the original exchange.',
      },
      {
        name: 'Speaker research',
        detail: 'Gather public references about prospective speakers into a short brief for the event team.',
      },
      {
        name: 'Market watchlists',
        detail:
          'Follow a set of companies across daily searches and compile the findings into a weekly research report.',
      },
    ],
  },
  {
    team: 'Operations',
    slug: 'operations',
    test: 'Interrupt a workflow after it creates a task. When you retry, the original task should still be the only one in the queue.',
    items: [
      {
        name: 'Automation intake',
        detail:
          'Turn a suggestion in a team channel into a trackable proposal so it can be reviewed alongside other requests.',
      },
      {
        name: 'Training requests',
        detail:
          'Collect workshop requests from chat in a shared planning queue so related topics can be scheduled together.',
      },
      {
        name: 'Submission tracking',
        detail:
          'Bring award and industry report submissions into a single queue for the people preparing the entries.',
      },
      {
        name: 'Workflow failure alerts',
        detail:
          'Bring failed runs to the team’s attention so someone can investigate before a user reports a missing result.',
      },
    ],
  },
];

export const useCaseCount = useCases.reduce((total, group) => total + group.items.length, 0);
