import { speakerBio, talks, teaching, degree, certifications } from './data/speaking';
import { selection, workflows, useCases } from './data/workflows';
import { pages, origin, casePaths, type Page } from './data/site';
import { calendar } from './data/links';
import projects from './data/portfolio.json';
import { notes } from './data/notes';
import { stages, tiers, faqs, companyTiers, companyTerms, costTerms } from './data/vault';
import { capabilities, consulting, paths } from './data/capabilities';
import { sample, readiness, pilot } from './data/sample';
import { lessons } from './data/lessons';
import { examples } from './data/examples';
import { homeFaqSchema } from './data/homeSchema';

const link = (label: string, url: string) =>
  '[' + label + '](' + (url.startsWith('/') ? origin : '') + url + ')';
const list = (items: string[]) => items.map((item) => '- ' + item).join('\n');
const title = (value: string) => '## ' + value;
const services = list(paths.map(([label, text, url]) => link(label, url) + ' — ' + text));
const contact = link('Book a free 30-minute discovery call', calendar) + '.';
export const guide = [
  '# doyoueven.ai',
  '> Independent AI engineering studio founded by Uroš Pešić. We build custom software, automate workflows and train teams to use AI. Interactive examples use simulated data.',
  ...['Studio', 'Services', 'Case studies', 'Resources'].flatMap((label, i) => {
    const sections = pages.filter(
      (p) => (p.project ? 2 : p.service ? 1 : p.path === '/blog' || p.parent === '/blog' ? 3 : 0) === i,
    );
    return [title(label), list(sections.map((p) => link(p.label, p.path) + ' — ' + p.description))];
  }),
  '## Contact',
  contact,
  '## Optional',
  list([link('Combined Markdown summaries', '/llms-full.txt'), link('XML sitemap', '/sitemap.xml')]),
].join('\n\n');
function article(page: Page): string[] {
  if (page.project) {
    const p = projects.find((x) => x.id === page.project)!;
    return [
      title(p.headline),
      p.story,
      p.build,
      p.value,
      'The interactive example uses simulated data.',
      ...examples[p.id].flatMap(([n, t]) => [title(n), t]),
      ...(p.url ? [link('Source on GitHub', p.url)] : []),
    ];
  }
  switch (page.path) {
    case '/':
      return [
        'We build custom software for operations teams and connect the tools they use every day.',
        title('Services'),
        services,
        title('Questions'),
        ...homeFaqSchema.mainEntity.map((f) => '### ' + f.name + '\n\n' + f.acceptedAnswer.text),
      ];
    case '/services':
      return [
        ...consulting.flatMap(([name, text]) => [title(name), text]),
        link('Estimate automation ROI', '/ai-readiness-audit#roi'),
        ...capabilities.flatMap(([, name, q, t, label, url]) => [title(name), q + ' ' + t, link(label, url)]),
        title('Where to start'),
        services,
      ];
    case '/second-brain':
      return [
        title('Second Brain for companies'),
        'Connect approved work trackers and wikis. Group permissions apply before search. Chat, AI assistants and automations share a service that cites sources and timestamps, or refers you to the owner when evidence is missing.',
        link('Compare answers for a team and a partner', '/second-brain#companies'),
        ...companyTiers.map(
          (t) =>
            '### ' +
            t.name +
            ' — ' +
            t.price +
            (t.period || '') +
            '\n\n' +
            t.bestFor +
            ' ' +
            t.timeline +
            '\n\n' +
            list(t.features),
        ),
        companyTerms,
        costTerms,
        title('Second Brain for individuals'),
        'You own the Python pipeline and the Markdown files. Choose local processing or send selected material to an external model provider.',
        title('Workflow'),
        list(stages.map(([n, , , detail]) => n + ' — ' + detail)),
        title('Personal pricing'),
        ...tiers.map(
          (t) =>
            '### ' +
            t.name +
            ' — ' +
            t.price +
            (t.period || '') +
            '\n\n' +
            t.bestFor +
            ' ' +
            t.timeline +
            '\n\n' +
            list(t.features),
        ),
        title('Questions'),
        ...faqs.map((f) => '### ' + f.q + '\n\n' + f.a),
      ];
    case '/case-studies':
      return [
        'Interactive examples use simulated data. Private builds are anonymized.',
        ...projects.map(
          (p) =>
            title(p.title) +
            '\n\n' +
            p.story +
            '\n\n' +
            p.build +
            '\n\n' +
            p.value +
            (casePaths[p.id]
              ? '\n\n' + link('Try the example', casePaths[p.id])
              : p.url
                ? '\n\n' + link('Project', p.url)
                : ''),
        ),
      ];
    case '/ai-training':
      return [
        'Choose a team workshop or an individual session. Work on an example you can safely share, check the output and write a playbook.',
        title('Your instructor — Uroš Pešić'),
        'Uroš leads the workshops and helps participants check AI outputs against a real task from their work.',
        list(teaching.map((s) => s.join(' — '))),
        link('Education and certifications', '/speaking#education'),
        ...lessons.flatMap(([tool, exercise, prompt, check]) => [
          title(tool + ' — ' + exercise),
          prompt,
          'Check for ' + check,
        ]),
      ];
    case '/ai-readiness-audit':
      return [
        'The audit takes one to two weeks. We assess data access, risk, effort and return. The automation ROI calculator multiplies monthly runs by adoption, minutes saved after review and hourly cost, then divides by 60. Year one ROI equals the annual value of recovered time less build and upkeep costs, divided by those costs. Recovered time may not translate into cash savings.',
        title('Readiness check'),
        list(
          readiness.map(
            ([criterion, advice]) =>
              criterion + ' If this is missing, ' + advice[0].toLowerCase() + advice.slice(1),
          ),
        ),
        pilot,
        title('Illustrative recommendations'),
        list(sample.map(([n, , v, w]) => n + ' — ' + v + '. ' + w)),
      ];
    case '/blog':
      return notes.flatMap((n) => [
        title(n.title),
        ...n.paragraphs,
        link('Interactive example', casePaths[n.demo]),
      ]);
    case '/speaking':
      return [
        speakerBio,
        title('Conference appearances'),
        ...talks.map(
          (t) =>
            t.event +
            ' ' +
            t.year +
            ' — ' +
            t.title +
            ' (' +
            t.format +
            '). ' +
            t.summary +
            (t.url ? ' ' + link(t.action!, t.url) : ''),
        ),
        title('Teaching'),
        list(teaching.map((s) => s.join(' — '))),
        title('Education'),
        [degree.name, degree.school, degree.year].join(' — '),
        title('Certifications'),
        list(certifications.map(([name, issuer]) => name + ' — ' + issuer)),
        link('Invite Uroš to speak', '/speaking#invite'),
      ];
    case '/n8n-workflows':
      return [
        selection,
        'The interactive examples use fictional data and simplified steps.',
        ...workflows.flatMap((w) => [
          title(w.name),
          w.intro,
          w.context,
          list(w.scenarios.map(([label, result]) => label + ' — ' + result)),
          link('Try this example', '/n8n-workflows#' + w.id),
        ]),
        ...useCases.flatMap(({ team, items, slug, test }) => [
          title(team + ' use cases'),
          link('Explore ' + team + ' workflows', '/n8n-workflows#' + slug),
          'Pilot test — ' + test,
          list(items.map((item) => item.name + ' — ' + item.detail)),
        ]),
      ];
    case '/about':
      return [
        'Uroš Pešić founded doyoueven.ai. He is an AI Workflow Architect at Semrush, co-founded Syntunia and was Chief Automation Engineer at Synaptic Labs from 2023 to 2026.',
        'September 2026 snapshot in one enterprise environment — 144 workflows authored, 63 active workflows, 16 business functions and 54 initiatives shipped.',
        link('Open source projects', 'https://github.com/v4lheru'),
      ];
    case '/partners':
      return [
        'The studio works with Synaptic Labs, Syntunia, Synthminds and Joshua Francis across engineering, AI training, design and leadership.',
      ];
    case '/custom-ai-applications':
      return [
        'We design internal tools around a decision and the exceptions a team sees. For example, catalog reconciliation links product, sales and billing data. Conflicts go to a reviewer. We test retries, define permissions and document recovery.',
        link('Customer feedback analysis', casePaths.feedback),
      ];
    case '/contact':
      return [
        'Bring one process, the tools you already use and the outcome you want. Submit the brief directly on the contact page with your name and reply email.',
      ];
    default:
      return [];
  }
}
export const markdown = (p: Page) =>
  ['# ' + p.label, '> ' + p.description, link('Page', p.path), ...article(p), title('Contact'), contact].join(
    '\n\n',
  ) + '\n';
