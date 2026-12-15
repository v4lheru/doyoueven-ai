export const notes = [
  {
    demo: 'renewals',
    category: 'Model evaluation',
    title: 'A churn model can read the answer.',
    paragraphs: [
      'A customer writes “Please cancel our renewal” on Friday. A model flags the account on Monday. The prediction is correct, but the team needed a warning three weeks ago.',
      'Pick a date when someone could still have intervened. Recreate the account using only information available on that date. Check the timestamps on derived fields too. A historical support ticket with its present-day status can quietly give away the ending.',
      'Run the same test twice, once with all eligible messages and once with explicit cancellation requests hidden. Compare which accounts make the top ten. How many of those calls would still be worth making?',
    ],
  },
  {
    demo: 'feedback',
    category: 'Applied AI',
    title: 'Make every claim earn its sources.',
    paragraphs: [
      '“Customers want scheduled exports” and “customers want daily exports” sound close. The second claim adds a frequency. One request for a weekly report is enough to show why the distinction matters.',
      'Break a draft into individual claims. Attach the smallest excerpt that supports each one, with a link to the original conversation. Before counting requests, check whether the same message appeared in two channels.',
      'Ask a second pass to find the exact words that support frequency, quantity and scope. If it cannot, narrow the sentence. A reviewer can now challenge a single phrase without rereading an entire month of feedback.',
    ],
  },
  {
    demo: 'repacted',
    category: 'Developer tools',
    title: 'A passing test has a version.',
    paragraphs: [
      'A coding agent fixes a bug, runs a test, then cleans up a helper. The handoff still says “tests passed.” That result belongs to the code before the cleanup.',
      'Record the failing run alongside the fix. Then record the passing command and a fingerprint of the files it tested. A commit ID alone can miss uncommitted edits in the working tree.',
      'At handoff, compare those fingerprints with the current files. If they differ, run the check again. Matching evidence answers which code was tested. The reviewer still needs to ask whether the test catches the original bug.',
    ],
  },
];
