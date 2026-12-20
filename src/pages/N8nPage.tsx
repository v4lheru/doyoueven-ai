import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Check,
  CornerDownRight,
  FileSearch,
  Headphones,
  Layers,
  Megaphone,
  MessagesSquare,
  Receipt,
  RotateCcw,
  Search,
  Settings2,
  Wallet,
  X,
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WorkflowDiagram from '@/components/WorkflowDiagram';
import { calendar } from '@/data/links';
import { selection, workflows, useCases, useCaseCount, type Workflow } from '@/data/workflows';

const icons = { invoice: Receipt, support: Headphones, search: FileSearch, feedback: MessagesSquare };

function Example({ flow, index, active }: { flow: Workflow; index: number; active: boolean }) {
  const [option, setOption] = useState(0);
  const [run, setRun] = useState(0);
  const runAgain = () => setRun((r) => r + 1);
  return (
    <article className="automation-example" aria-labelledby={flow.id + '-title'} hidden={!active}>
      <div className="flow-controls">
        <p className="eyebrow">
          0{index + 1} / {flow.team}
        </p>
        <h2 id={flow.id + '-title'}>{flow.title}</h2>
        <p>{flow.intro}</p>
        <div className="flow-switch" role="group" aria-label={flow.name + ' scenario'}>
          {flow.scenarios.map(([label], i) => (
            <button
              key={label}
              aria-pressed={option === i}
              onClick={() => {
                setOption(i);
                runAgain();
              }}
            >
              <span>{i === option && <Check size={14} strokeWidth={3} />}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="flow-stage">
        <div className="flow-map">
          <div className="flow-tools">
            <span className="eyebrow">Demo / sample data</span>
            <button onClick={runAgain}>
              <RotateCcw size={14} />
              Replay
            </button>
          </div>
          {active && <WorkflowDiagram id={flow.id} key={run} option={option} />}
        </div>
        <div className="example-outcome" aria-live="polite" aria-atomic="true">
          <CornerDownRight size={19} />
          <p>{flow.scenarios[option][1]}</p>
        </div>
      </div>
    </article>
  );
}

function Showcase() {
  const { hash } = useLocation();
  const [selected, setSelected] = useState<Workflow['id']>('invoice');
  // Keep the four existing project links addressable after switching to a single stage.
  useEffect(() => {
    const target = workflows.find((w) => '#' + w.id === hash);
    if (target) setSelected(target.id);
    else if (!hash) setSelected('invoice');
  }, [hash]);
  return (
    <section className="flow-showcase" aria-label="Interactive workflow examples">
      <nav aria-label="Choose a workflow" className="workflow-index">
        {workflows.map((flow) => {
          const Icon = icons[flow.id];
          return (
            <Link
              key={flow.id}
              id={flow.id}
              to={'#' + flow.id}
              aria-current={selected === flow.id ? 'location' : undefined}
            >
              <Icon size={20} />
              {flow.name}
            </Link>
          );
        })}
      </nav>
      <div className="flow-board">
        {workflows.map((flow, index) => (
          <Example key={flow.id} flow={flow} index={index} active={selected === flow.id} />
        ))}
      </div>
      <footer className="flow-note">
        <p>{workflows.find((flow) => flow.id === selected)?.context}</p>
        <Link
          className="text-link"
          to={selected === 'feedback' ? '/case-studies/customer-feedback-analysis' : '/case-studies#index'}
        >
          {selected === 'feedback' ? 'Read the case study' : 'Explore projects'} <ArrowRight size={16} />
        </Link>
      </footer>
    </section>
  );
}

const areas = [Wallet, BriefcaseBusiness, Layers, Megaphone, ChartNoAxesCombined, Settings2];
function Library() {
  const [term, setTerm] = useState('');
  const { hash } = useLocation();
  const [area, setArea] = useState('');
  // The pre-rendered page lists all teams, including on a direct fragment visit.
  useEffect(() => {
    const group = useCases.find((item) => '#' + item.slug === hash);
    if (group || hash === '#use-cases' || !hash) setArea(group?.team ?? '');
  }, [hash]);
  const query = term.trim().toLowerCase();
  const matches = useCases
    .map(({ team, test, items }, index) => ({
      test,
      team,
      Icon: areas[index],
      items: items.filter(
        (item) =>
          (!area || area === team) &&
          (team + ' ' + item.name + ' ' + item.detail).toLowerCase().includes(query),
      ),
    }))
    .filter((group) => group.items.length);
  const total = matches.reduce((sum, g) => sum + g.items.length, 0);
  return (
    <section id="use-cases" className="use-library">
      <div className="use-heading">
        <div>
          <p className="eyebrow text-blue">Selected work / {useCases.length} business areas</p>
          <h2 className="display">
            Use cases<span>.</span>
          </h2>
        </div>
        <label className="use-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search use cases"
            placeholder={'Search ' + useCaseCount + ' use cases'}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
      </div>
      <nav className="use-filters" aria-label="Filter use cases by team">
        <Link to="#use-cases" aria-current={!area ? 'location' : undefined}>
          All teams
        </Link>
        {useCases.map(({ team, slug }) => (
          <Link key={slug} id={slug} to={'#' + slug} aria-current={area === team ? 'location' : undefined}>
            {team}
          </Link>
        ))}
      </nav>
      <p role="status" className="sr-only">
        {total} matching use cases
      </p>
      {matches.map(({ team, Icon, test, items }) => (
        <section className="use-group" key={team}>
          <div>
            <h3>
              <Icon size={24} />
              {team}
            </h3>
            <details className="pilot-test">
              <summary>How to test a pilot</summary>
              <p>{test}</p>
            </details>
          </div>
          <div className="use-list">
            {items.map(({ name, detail, demo }) => (
              <article key={name}>
                <h4>{name}</h4>
                <p>{detail}</p>
                {demo && (
                  <Link to={'#' + demo} aria-label={'Try demo for ' + name}>
                    Try demo <ArrowUp size={15} />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
      {!total && (
        <div className="use-empty">
          <p>No examples match those filters.</p>
          <Link to="#use-cases" className="text-link" onClick={() => setTerm('')}>
            Clear filters <X size={15} />
          </Link>
        </div>
      )}
    </section>
  );
}
export default function N8nPage() {
  return (
    <>
      <Navigation />
      <main className="shell automation-library">
        <header>
          <div>
            <p className="eyebrow">
              <span className="signal-dot" />
              Automation / Selected workflows
            </p>
            <h1 className="display">
              n8n workflows<span>.</span>
            </h1>
          </div>
          <div className="workflow-intro">
            <p>{selection}</p>
            <Link to="#use-cases" className="text-link">
              Browse {useCaseCount} use cases <ArrowDown size={16} />
            </Link>
          </div>
        </header>
        <Showcase />
        <Library />
        <section className="join">
          <div>
            <h2>Need help with n8n?</h2>
            <p>
              Bring a failed run or a process you want to automate. Our n8n consulting starts with the
              trigger, the data and what should happen if a step fails. We’ll help you scope a repair or a new
              build.
            </p>
          </div>
          <a href={calendar} target="_blank" rel="noopener noreferrer" className="action">
            Book a call <ArrowUpRight size={16} />
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
