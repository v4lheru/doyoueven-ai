export const examples: Record<string, string[][]> = {
  controls: [
    [
      'Matching evidence',
      'The change and the approval agree. Keep the reference with the result so a reviewer can retrace the decision during an audit.',
    ],
    [
      'Different amounts',
      'An approval exists, but the amount changed. A simple check for an approval ID would miss this. The reviewer needs both amounts before deciding what to do.',
    ],
    [
      'Missing evidence',
      'An empty match can mean that the approval arrived after the export. Check the reporting window before treating the change as unauthorized.',
    ],
  ],
  renewals: [
    [
      'Choose the decision date',
      'A renewal team needs time to call a customer. Move the cutoff to 30 days before renewal. You can see that usage has fallen and the account lead has left. The cancellation email is still in the future.',
    ],
    [
      'Test for leakage',
      'Move to seven days and switch the email on and off. With the message visible, a model can repeat the customer’s stated intention. Hiding it tests whether usage and earlier conversations already carried a warning.',
    ],
    [
      'Choose a useful measure',
      'If the team can make ten calls each week, compare the ten accounts flagged by each scoring approach. Check how many were at risk while there was still time to help. A score that arrives after the decision has little operational value.',
    ],
  ],
  feedback: [
    [
      'Inspect the evidence',
      'Two people describe exporting several reports. A third praises a filter. Even if a model groups all three messages together, only two support the claim about exports.',
    ],
    [
      'Narrow the wording',
      'Run the check, then revise the draft. The new sentence names what the two customers actually asked for. It drops the claim of unanimity and keeps the unrelated comment available for a separate finding.',
    ],
    [
      'Decide what can ship',
      'A reviewer should be able to open a quote, check its context and judge the recommendation. A new theme with weak support can become a research question before it becomes a roadmap commitment.',
    ],
  ],
  repacted: [
    [
      'Check the brief',
      'The plugin’s sample project has a word counter that misses a word across a line break. The lead assigns one specialist. Its first job is to restate the task, including the instruction to leave the tests alone.',
    ],
    [
      'Reproduce the failure',
      'The counter splits on spaces, so two words on opposite sides of a newline count as one. The test expects nine words and gets eight. Once the specialist fixes the counter, all five tests pass.',
    ],
    [
      'Review the handoff',
      'Our simulation adds a choice. Accept the handoff or change the code again. The second path makes the passing run stale. The lead can inspect the record and ask for fresh results. Accepting the task leaves the merge decision with you.',
    ],
  ],
};
export const nextSteps: Record<string, string[]> = {
  controls: ['Estimate automation ROI', '/ai-readiness-audit#roi'],
  renewals: ['Explore custom AI development', '/custom-ai-applications'],
  feedback: ['Explore workflow automation', '/services'],
  repacted: ['Explore Claude Code training', '/ai-training'],
};
