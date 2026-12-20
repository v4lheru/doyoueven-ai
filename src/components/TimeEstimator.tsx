import { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { track } from '@/analytics';
import { estimate } from '@/lib/roi';
import './roi.css';

const periods = { Workday: 260, Day: 365, Week: 52, Month: 12, Year: 1 };
const fields = [
  'How often does it happen across your team?',
  'How many minutes of work does it take each time?',
  'How many minutes would still need human work?',
  'What percentage of runs could use automation?',
  'What does an hour of staff time cost ($)?',
  'What would it cost to set up ($)?',
  'What would it cost each month to operate ($)?',
];
const steps = ['Current workload', 'Time saved', 'Costs and return'];
const empty = ['', '', '', '100', '', '', ''];
const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
const duration = (months: number | null) =>
  months === null
    ? 'No payback'
    : months === 0
      ? 'Immediate'
      : months < 0.1
        ? '<0.1 months'
        : num.format(months) + ' months';

function Timeline({ build, monthly }: { build: number; monthly: number }) {
  const points = Array.from({ length: 13 }, (_, i) => monthly * i - build);
  const span = Math.max(1, ...points.map(Math.abs));
  const y = (v: number) => 90 - (78 * v) / span;
  return (
    <div className="roi-chart">
      <svg viewBox="0 0 480 180" aria-hidden="true">
        <path d="M0 90H480" stroke="#ffffff88" strokeDasharray="5 4" />
        {points.map((v, i) => (
          <rect
            key={i}
            x={i * 37 + 5}
            y={Math.min(y(v), 90)}
            width="26"
            height={Math.abs(y(v) - 90)}
            rx="3"
            fill={v < 0 ? '#ffba8b' : '#89f4d8'}
          />
        ))}
      </svg>
      <div>
        <span>Build</span>
        <span>6 months</span>
        <span>12 months</span>
      </div>
    </div>
  );
}

export default function TimeEstimator() {
  const [step, setStep] = useState(0);
  const [period, setPeriod] = useState<keyof typeof periods>('Week');
  const [values, setValues] = useState(empty);
  const [attempt, setAttempt] = useState(false);
  const [count, before, after, share, rate, build, upkeep] = values.map(Number);
  const runs = (count * periods[period]) / 12;
  const valid = values.map(
    (raw, i) =>
      raw !== '' && Number.isFinite(+raw) && +raw >= (i < 2 ? 0.01 : 0) && +raw <= (i === 3 ? 100 : 1e9),
  );
  const start = [0, 2, 4][step];
  const end = [2, 4, 7][step];
  const complete = valid.slice(0, end).every(Boolean);
  const baseline = (runs * before) / 60;
  const { hours, monthly, net, roi, payback } = estimate([runs, before - after, share, rate, build, upkeep]);
  const csv = [
    ['Assumption', 'Value'],
    ['Period', period],
    ...fields.map((label, i) => [label, Number(values[i])]),
    ['Current hours per month', baseline],
    ['Hours released per month', hours],
    ['Net monthly value USD', monthly],
    ['Year one net value USD', net],
    ['Year one ROI percent', roi ?? 'Undefined'],
    ['Payback months', payback ?? 'No payback'],
    ['Month', 'Cumulative net value USD'],
    ...Array.from({ length: 13 }, (_, i) => [i, i * monthly - build]),
  ]
    .map((row) => row.join(','))
    .join('\r\n');
  function move(to: number) {
    setAttempt(false);
    setStep(to);
    requestAnimationFrame(() => document.getElementById('roi-step')?.focus());
  }
  return (
    <section id="roi" className="roi" aria-labelledby="roi-title">
      <div className="roi-inputs">
        <div className="eyebrow text-blue">
          Step {step + 1} of 3 / {steps[step]}
        </div>
        <h2 id="roi-title">Automation ROI calculator</h2>
        <div className="roi-progress" aria-hidden="true">
          {steps.map((label, i) => (
            <i key={label} className={i <= step ? 'active' : ''} />
          ))}
        </div>
        <p id="roi-step" tabIndex={-1}>
          {
            [
              'Think of any recurring task. Add up everyone’s working time for one run, including checks and handoffs.',
              'Include any review or corrections that would remain. If every run can use automation, leave coverage at 100%.',
              'Use rough estimates in USD. Include setup time, subscriptions and support. Enter zero for any cost that doesn’t apply.',
            ][step]
          }
        </p>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!complete) {
              setAttempt(true);
              document.getElementById('roi-' + valid.indexOf(false))?.focus();
              return;
            }
            if (step < 2) move(step + 1);
            else document.getElementById('roi-result')?.focus();
          }}
        >
          <div className="roi-fields">
            {fields.map((label, i) => {
              if (i < start || i >= end) return null;
              const error = !valid[i] && (attempt || values[i] !== '');
              return (
                <div key={label}>
                  <label htmlFor={'roi-' + i}>{label}</label>
                  <div className="flex gap-2">
                    <input
                      required
                      id={'roi-' + i}
                      type="number"
                      step="any"
                      min={i < 2 ? 0.01 : 0}
                      max={i === 3 ? 100 : 1e9}
                      inputMode="decimal"
                      value={values[i]}
                      aria-invalid={error}
                      onChange={(e) => setValues(values.map((v, j) => (j === i ? e.target.value : v)))}
                    />
                    {i === 0 && (
                      <select
                        aria-label="Frequency"
                        value={period}
                        onChange={(e) => setPeriod(e.target.value as keyof typeof periods)}
                      >
                        {Object.keys(periods).map((k) => (
                          <option key={k} value={k}>
                            per {k.toLowerCase()}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                  {error && (
                    <small>
                      {i === 3
                        ? 'Enter a percentage from 0 to 100.'
                        : +values[i] > 1e9
                          ? 'Enter a value up to 1 billion.'
                          : i < 2
                            ? 'Enter at least 0.01.'
                            : 'Enter zero or a positive number.'}
                    </small>
                  )}
                </div>
              );
            })}
          </div>
          {step === 1 && complete && (
            <p className="min-[901px]:hidden">
              {num.format(Math.abs(hours))} hours {hours < 0 ? 'added' : 'saved'} per month.
            </p>
          )}
          <div className="flex flex-wrap items-center gap-4">
            {step > 0 && (
              <button type="button" className="text-link" onClick={() => move(step - 1)}>
                Back
              </button>
            )}
            <button className="action" type="submit">
              {['Next step', 'Add costs', 'See estimate'][step]}
            </button>
          </div>
        </form>
      </div>
      <div className="roi-output" id="roi-result" tabIndex={-1}>
        <div role="status">
          <div className="eyebrow">
            {['Current hours / month', 'Hours saved / month', 'Year one / Net value'][step]}
          </div>
          <strong>
            {complete ? (step === 2 ? money.format(net) : num.format(step === 0 ? baseline : hours)) : '—'}
          </strong>
          {!complete ? (
            <p>
              {step === 0
                ? 'Enter your frequency and time to see your monthly workload.'
                : step === 1
                  ? 'Estimate the time that would remain to see your savings.'
                  : num.format(hours) +
                    ' hours saved per month. Add your costs to calculate payback and ROI.'}
            </p>
          ) : step === 2 ? (
            <div className="roi-stats">
              <div>
                Annual ROI<b>{roi === null ? 'No cost' : num.format(roi) + '%'}</b>
              </div>
              <div>
                Break-even<b>{duration(payback)}</b>
              </div>
            </div>
          ) : (
            <div className="roi-stats">
              <div>
                Runs per month<b>{num.format(runs)}</b>
              </div>
              <div>
                {step === 0 ? 'Hours per year' : 'Hours remaining / month'}
                <b>{num.format(step === 0 ? baseline * 12 : baseline - hours)}</b>
              </div>
            </div>
          )}
        </div>
        {step === 0 && (
          <p>
            We average activity over 12 months using {periods[period]} {period.toLowerCase()}
            {period === 'Year' ? '' : 's'} per year. Your answers stay in this browser.
          </p>
        )}
        {step === 1 && complete && (
          <p>
            {hours > 0
              ? num.format(hours * 12) +
                ' hours saved per year. Add costs to see whether the investment pays back.'
              : hours < 0
                ? 'This would add work. Try reducing manual follow-up.'
                : 'This change would free up no time.'}
          </p>
        )}
        {step === 2 && complete && (
          <>
            <div className="eyebrow mt-6">Cumulative net value / USD</div>
            <Timeline monthly={monthly} build={build} />
            <p>
              {num.format(hours)} hours saved per month. After operating costs, the estimated monthly value is{' '}
              {money.format(monthly)}.
            </p>
            <p>
              {monthly <= 0
                ? 'The time value doesn’t exceed monthly upkeep.'
                : net < 0
                  ? 'The build takes longer than a year to pay back.'
                  : 'This assumes steady usage from month one.'}
            </p>
            <a
              className="text-link"
              href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
              download="automation-roi.csv"
              onClick={() => track('roi-download')}
            >
              <Download size={16} /> Download estimate
            </a>
          </>
        )}
        {step > 0 && (
          <button
            className="text-link mt-6"
            onClick={() => {
              setValues(empty);
              setPeriod('Week');
              move(0);
            }}
          >
            <RotateCcw size={15} /> Start over
          </button>
        )}
      </div>
    </section>
  );
}
