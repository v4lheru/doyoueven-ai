import { useId, useState } from 'react';
import {
  ArrowRight,
  Check,
  CircleDashed,
  GitBranch,
  Play,
  RotateCcw,
  Terminal,
  Quote,
  Activity,
  FileText,
} from 'lucide-react';

const history = [
  { days: 90, risk: 'Low', event: 'The team is active and planning a rollout.', count: 6 },
  { days: 60, risk: 'Watch', event: 'Weekly usage falls. The rollout slips a month.', count: 9 },
  { days: 30, risk: 'High', event: 'Usage keeps falling. The account lead has left.', count: 12 },
  { days: 7, risk: 'Critical', event: 'An email confirms the team intends to cancel.', count: 15 },
];
function Backtest({ preview }: { preview: boolean }) {
  const gradient = useId();
  const [time, setTime] = useState(2);
  const [mask, setMask] = useState(true);
  const [reveal, setReveal] = useState(false);
  const point = history[time];
  const report = history[mask && time === 3 ? 2 : time];
  const chart = [34, 27, 30, 17, 26, 21, 42, 39, 59, 51, 69, 78, 67, 85, 88];
  const pts = chart.slice(0, point.count).map((v, i) => [i * 25, v]);
  const line = pts.map(([x, y]) => x + ',' + y).join(' ');
  const [x, y] = pts[pts.length - 1];
  return (
    <div className="lab-window risk">
      <div className="lab-title">
        <Activity size={16} /> Renewal monitor <small>ACCT / 042</small>
      </div>
      <div className="window-inset">
        <div className="risk-row">
          <div>
            <small>Active users</small>
            <strong>
              {100 - y} <em>/{100}</em>
            </strong>
          </div>
          <div className="risk-grade">{report.risk} risk</div>
        </div>
        <svg viewBox="0 0 350 104" aria-label="Illustrative usage over time" role="img">
          <defs>
            <linearGradient id={gradient} x2="0" y2="1">
              <stop stopColor="#7d86ff" stopOpacity=".6" />
              <stop offset="1" stopColor="#594cf5" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[15, 42, 69, 96].map((n) => (
            <path key={n} d={'M0 ' + n + 'H350'} stroke="#d4d8ee" strokeDasharray="3 3" />
          ))}
          <path d={'M0 104 L' + line + ' L' + x + ' 104Z'} fill={'url(#' + gradient + ')'} />
          <polyline points={line} strokeWidth="3.5" strokeLinejoin="round" stroke="#514af6" fill="none" />
          <path d={'M' + x + ' 0V104'} stroke="#514af6" strokeDasharray="3 3" />
          <circle cx={x} cy={y} r="10" fill="#4b49fa25" />
          <circle cx={x} cy={y} r="5" stroke="white" strokeWidth="2" fill="#514af6" />
        </svg>
        <div className="date-row">
          <span>Activity history</span>
          <span>{point.days} days to renewal</span>
        </div>
        {!preview && (
          <>
            <input
              type="range"
              min="0"
              max="3"
              value={time}
              aria-label="Historical cutoff"
              aria-valuetext={point.days + ' days before renewal'}
              onChange={(e) => {
                setTime(+e.target.value);
                setReveal(false);
              }}
            />
            <p aria-live="polite">
              {time === 3 && mask
                ? 'With the cancellation email hidden, falling usage still signals risk.'
                : report.event}
            </p>
            <label>
              <input type="checkbox" checked={mask} onChange={(e) => setMask(e.target.checked)} /> Hide
              cancellation email at 7 days
            </label>
            <button onClick={() => setReveal(!reveal)}>
              {reveal ? 'Hide outcome' : 'Reveal outcome'} <ArrowRight size={15} />
            </button>
            {reveal && (
              <p role="status">
                The account churned.{' '}
                {time === 3 && !mask
                  ? 'The email gave the outcome away. Try masking it.'
                  : time >= 2
                    ? 'There was already a warning a month before renewal.'
                    : 'Move closer to renewal to see when the risk surfaced.'}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
const quotes = [
  'Could you let us export all reports together?',
  'I have to download each report separately.',
  'The new filters saved me a lot of time.',
];
function Digest({ preview }: { preview: boolean }) {
  const [step, setStep] = useState(0);
  const [source, setSource] = useState(0);
  return (
    <div className="lab-window digest">
      <div className="lab-title">
        <FileText size={16} /> Feedback digest <small>JUN / 01</small>
      </div>
      <div className="window-inset">
        <small>01 &nbsp; · &nbsp; Export requests</small>
        <h4>
          {step === 2 ? (
            'Two customers want a bulk export.'
          ) : (
            <>
              Customers <mark>unanimously</mark> want bulk exports.
            </>
          )}
        </h4>
        <div className="evidence">
          <Quote size={18} fill="currentColor" />
          <span>{quotes[source]}</span>
        </div>
        {preview ? (
          <div className="date-row">
            <span>3 linked comments</span>
            <span>Review claim ↗</span>
          </div>
        ) : (
          <>
            <div className="sources">
              {quotes.map((q, i) => (
                <button key={q} aria-pressed={i === source} onClick={() => setSource(i)}>
                  Source {i + 1}
                </button>
              ))}
            </div>
            <p aria-live="polite">
              {
                [
                  'Does the draft overstate the evidence? Inspect all three sources.',
                  'Two comments mention exports. The third is about filters. The draft overstates support.',
                  'Revised claim matches two sources. The unrelated comment stays in the filters section.',
                ][step]
              }
            </p>
            <button
              onClick={() => {
                setStep((step + 1) % 3);
                setSource(step === 0 ? 2 : 0);
              }}
            >
              {['Check claim', 'Revise draft', 'Replay'][step]} <ArrowRight size={15} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// Based on rePACTed’s word-count example. The optional edit demonstrates a stale test run.
const runs = [
  ['Lead → backend specialist', 'Fix the word count across line breaks.', 'Restate the brief'],
  ['Specialist · teachback', 'I’ll fix the counter and keep the tests intact.', 'Run the tests'],
  ['1 failed · 4 passed', 'Expected 9 words. The counter found 8.', 'Fix and retest'],
  ['5 passed · handoff submitted', 'Review the fix or try one more edit.', 'Edit file after test'],
  ['Review blocked · stale evidence', 'The code changed after the passing run.', 'Retest and resubmit'],
  ['5 passed · new handoff', 'The results now match the latest code.', 'Accept handoff'],
  ['Lead accepted the task', 'You decide whether to merge the change.', 'Restart demo'],
];
function Handoff({ preview }: { preview: boolean }) {
  const [step, setStep] = useState(0);
  const current = preview ? 3 : step;
  const [headline, result, action] = runs[current];
  const passed = [3, 5, 6].includes(current);
  const rows = [
    ['Brief', current ? 'confirmed' : 'assigned', current > 0],
    ['Tests', passed ? '5 passed' : current === 2 ? '1 failed' : current === 4 ? 'stale' : 'waiting', passed],
    [
      'Handoff',
      current === 6 ? 'accepted' : passed ? 'in review' : current === 4 ? 'returned' : 'waiting',
      current === 6,
    ],
  ] as const;
  return (
    <div className="lab-window console-window">
      <div className="lab-title">
        <span className="traffic" />
        <span>rePACTed</span>
        <small>
          <GitBranch size={13} /> fix/words
        </small>
      </div>
      <div className="window-inset">
        <div className="cmd-line">
          <em>❯</em> repact inspect 12
        </div>
        <p>Count words across line breaks</p>
        <div className="run-rows">
          {rows.map(([item, status, done]) => (
            <div className={done ? 'done' : ''} key={item}>
              {done ? <Check /> : <CircleDashed />}
              {item} <span>{status}</span>
            </div>
          ))}
        </div>
        {!preview && (
          <div className="result" aria-live="polite" aria-atomic="true">
            <strong>{headline}</strong>
            <br />
            {result}
          </div>
        )}
        <div className="cmd-line">
          <em>❯</em> <i className="caret" />
        </div>
        {!preview && (
          <div className="review-actions">
            <button onClick={() => setStep((step + 1) % runs.length)}>
              {step === 6 ? <RotateCcw size={15} /> : <Play size={13} />} {action}
            </button>
            {step === 3 && <button onClick={() => setStep(6)}>Accept handoff</button>}
          </div>
        )}
      </div>
    </div>
  );
}
const records = [
  ['B-101', '$450', '$450', 'Matched', 'Keep the approval with this change for the audit trail.'],
  [
    'B-102',
    '$950',
    '$590',
    'Amount mismatch',
    'The change exceeds the approval by $360. Ask the owner to check the amount.',
  ],
  [
    'B-103',
    '$230',
    'Missing',
    'Check evidence',
    'Look for a later approval before deciding whether to flag this change.',
  ],
];

function Reconcile() {
  const [selected, select] = useState(1);
  const [id, billed, approved, status, reason] = records[selected];
  return (
    <div className="lab-window ledger">
      <div className="eyebrow">Month end / Select a change</div>
      <div className="ledger-picker">
        {records.map(([key], i) => (
          <button key={key} aria-pressed={i === selected} onClick={() => select(i)}>
            {key}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <dl>
          <div>
            <dt>Billing change</dt>
            <dd>{billed}</dd>
          </div>
          <div>
            <dt>Approval</dt>
            <dd>{approved}</dd>
          </div>
        </dl>
        <div className="ledger-decision" data-match={approved === billed}>
          <span className="eyebrow">
            {id} / {status}
          </span>
          <p>{reason}</p>
        </div>
      </div>
    </div>
  );
}

export function Demo({ id, preview = false }: { id: string; preview?: boolean }) {
  return (
    <div className={'experiment ' + id + (preview ? ' demo-cover' : '')} aria-hidden={preview || undefined}>
      {id === 'controls' ? (
        <Reconcile />
      ) : id === 'renewals' ? (
        <Backtest preview={preview} />
      ) : id === 'feedback' ? (
        <Digest preview={preview} />
      ) : (
        <Handoff preview={preview} />
      )}
      {!preview && <small className="sample-tag">Interactive example · simulated data</small>}
    </div>
  );
}
