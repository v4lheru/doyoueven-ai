import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  BriefcaseBusiness,
  Check,
  CircleHelp,
  ClipboardList,
  Clock3,
  FileCheck2,
  FileQuestion,
  FilePenLine,
  FileText,
  FolderOpen,
  Link2,
  ListChecks,
  MessageCircle,
  MessagesSquare,
  Paperclip,
  RefreshCw,
  Search,
  Sheet,
  Ticket,
  Wallet,
} from 'lucide-react';
import type { Workflow } from '@/data/workflows';

type Tone = 'input' | 'process' | 'result' | 'hold' | 'off';
interface NodeProps {
  x: number;
  y: number;
  icon: LucideIcon;
  name: string;
  tone?: Tone;
  stack?: boolean;
}

// All routes are illustrative. Paths run in the direction a case or message travels.
function Node({ x, y, icon: Icon, name, tone = 'process', stack }: NodeProps) {
  return (
    <g className={'step step-' + tone} transform={`translate(${x} ${y})`}>
      {stack && <rect className="step-stack" x="-22" y="-41" width="64" height="64" rx="16" />}
      <rect className="step-tile" x="-32" y="-32" width="64" height="64" rx="16" />
      <Icon x="-15" y="-15" width={30} height={30} strokeWidth={1.8} />
      <text textAnchor="middle" y="60">
        {name}
      </text>
    </g>
  );
}

function Wire({ d, start, tone = 'process' }: { d: string; start: number; tone?: Tone }) {
  return (
    <g className={'wire step-' + tone}>
      <path d={d} />
      {tone !== 'off' && (
        <>
          <path d="M-5 -5L1 0L-5 5" className="wire-tip" style={{ offsetPath: `path("${d}")` }} />
          <path d={d} pathLength="1" className="wire-pulse" style={{ animationDelay: start * 0.55 + 's' }} />
        </>
      )}
    </g>
  );
}

function Invoice({ option }: { option: number }) {
  const immediate = option === 1;
  const missing = option === 2;
  return (
    <>
      <Wire d="M80 92H260" start={0} />
      <Wire d="M80 245C165 245 166 92 260 92" start={0} tone={immediate ? 'input' : 'off'} />
      <Wire d="M260 92H458" start={1} tone={immediate ? 'process' : 'off'} />
      <Wire d="M260 92C371 92 371 245 260 245" start={1} tone={immediate ? 'off' : 'hold'} />
      <Wire d="M80 245H260" start={2} tone={option === 0 ? 'input' : 'off'} />
      <Wire d="M260 245C405 245 367 92 458 92" start={3} tone={option === 0 ? 'process' : 'off'} />
      <Wire d="M458 92H637" start={immediate ? 2 : 4} tone={missing ? 'off' : 'result'} />
      <Node x={80} y={92} icon={ClipboardList} name="Request" tone="input" />
      <Node x={80} y={245} icon={Paperclip} name="Invoice" tone={missing ? 'off' : 'input'} />
      <Node x={260} y={92} icon={FolderOpen} name="Open case" />
      <Node
        x={260}
        y={245}
        icon={Clock3}
        name={missing ? 'Waiting' : 'Wait'}
        tone={immediate ? 'off' : 'hold'}
      />
      <Node x={458} y={92} icon={Link2} name="Match" tone={missing ? 'off' : 'process'} />
      <Node x={637} y={92} icon={FileCheck2} name="Finance" tone={missing ? 'off' : 'result'} />
    </>
  );
}

function Support({ option }: { option: number }) {
  const sale = option === 0;
  const bill = option === 1;
  return (
    <>
      <Wire d="M80 163H252" start={0} />
      <Wire d="M252 163C350 163 340 55 451 55" start={1} tone={sale ? 'process' : 'off'} />
      <Wire d="M252 163C350 163 340 271 451 271" start={1} tone={bill ? 'process' : 'off'} />
      <Wire d="M451 55H630" start={2} tone={sale ? 'result' : 'off'} />
      <Wire d="M451 271H630" start={2} tone={bill ? 'result' : 'off'} />
      <Wire d="M252 163H630" start={1} tone={option === 2 ? 'result' : 'off'} />
      <Node x={80} y={163} icon={MessageCircle} name="Chat" tone="input" />
      <Node x={252} y={163} icon={MessagesSquare} name="Thread" stack />
      <Node x={451} y={55} icon={BriefcaseBusiness} name="Sales IT" tone={sale ? 'process' : 'off'} />
      <Node x={451} y={271} icon={Wallet} name="Finance IT" tone={bill ? 'process' : 'off'} />
      <Node x={630} y={55} icon={Ticket} name="New case" tone={sale ? 'result' : 'off'} />
      <Node x={630} y={163} icon={Check} name="No action" tone={option === 2 ? 'result' : 'off'} />
      <Node x={630} y={271} icon={RefreshCw} name="Update" tone={bill ? 'result' : 'off'} />
    </>
  );
}

function Knowledge({ option }: { option: number }) {
  const unsure = option === 2;
  const annual = option === 1 ? 'off' : 'process';
  const monthly = option === 0 ? 'off' : 'process';
  return (
    <>
      <g className="search-rings" fill="none" stroke="#9d9afd">
        <circle cx="360" cy="170" r="71" opacity=".38" />
        <circle cx="360" cy="170" r="96" opacity=".28" strokeDasharray="3 5" />
        <circle cx="360" cy="170" r="121" opacity=".13" />
      </g>
      <Wire d="M83 170H360" start={0} tone="input" />
      <Wire d="M200 61C292 61 306 113 360 170" start={1} tone={annual} />
      <Wire d="M200 276C292 276 306 227 360 170" start={1} tone={annual} />
      <Wire d="M520 61C428 61 414 113 360 170" start={1} tone={monthly} />
      <Wire d="M520 276C428 276 414 227 360 170" start={1} tone={monthly} />
      <Wire d="M360 170H638" start={2} tone={unsure ? 'hold' : 'result'} />
      <Node x={83} y={170} icon={CircleHelp} name="Question" tone="input" />
      <Node x={200} y={61} icon={FileText} name="Terms" tone={annual} />
      <Node x={200} y={276} icon={Sheet} name="Pricing" tone={annual} />
      <Node x={520} y={61} icon={BookOpen} name="Guide" tone={monthly} />
      <Node x={520} y={276} icon={FileQuestion} name="FAQ" tone={monthly} />
      <Node x={360} y={170} icon={Search} name="Search" />
      <Node
        x={638}
        y={170}
        icon={unsure ? MessageCircle : FileCheck2}
        name={unsure ? 'Clarify' : 'Answer'}
        tone={unsure ? 'hold' : 'result'}
      />
    </>
  );
}

function Feedback({ option }: { option: number }) {
  const revision = option === 0;
  return (
    <>
      <Wire d="M82 96H267" start={0} />
      <Wire d="M267 96H452" start={1} />
      <Wire d="M452 96H633" start={2} tone={revision ? 'off' : 'result'} />
      <Wire d="M452 96C583 96 583 248 360 248" start={2} tone={revision ? 'hold' : 'off'} />
      <Wire d="M360 248C137 248 137 96 267 96" start={3} tone={revision ? 'hold' : 'off'} />
      <Node x={82} y={96} icon={MessagesSquare} name="Comments" tone="input" stack />
      <Node x={267} y={96} icon={FileText} name="Draft" />
      <Node x={452} y={96} icon={ListChecks} name="Verify" />
      <Node x={633} y={96} icon={FileCheck2} name="Report" tone={revision ? 'off' : 'result'} />
      <Node x={360} y={248} icon={FilePenLine} name="Revise" tone={revision ? 'hold' : 'off'} />
    </>
  );
}

const diagrams = { invoice: Invoice, support: Support, search: Knowledge, feedback: Feedback };

export default function WorkflowDiagram({ id, option }: { id: Workflow['id']; option: number }) {
  const Graph = diagrams[id];
  return (
    <svg viewBox="0 0 720 364" className={'workflow-diagram diagram-' + id} aria-hidden="true">
      <Graph option={option} />
    </svg>
  );
}
