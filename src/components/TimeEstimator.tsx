import { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { track } from '@/analytics';
import { estimate } from '@/lib/roi';
import './roi.css';

const fields = [
  ['Runs per month', 1000000],
  ['Minutes saved per run', 1440],
  ['Adoption (%)', 100],
  ['Hourly cost ($)', 10000],
  ['One-time build ($)', 10000000],
  ['Monthly upkeep ($)', 1000000],
] as const;
const presets = [
  { name: 'Invoice checks', values: [400, 10, 75, 45, 9000, 450] },
  { name: 'Lead routing', values: [1200, 4, 90, 35, 4800, 200] },
  { name: 'Weekly report', values: [4, 90, 100, 50, 3400, 100] },
];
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
  const [initial, setInitial] = useState(0);
  const [values, setValues] = useState(presets[0].values.map(String));
  const valid = values.map((s, i) => s !== '' && Number.isInteger(+s) && +s >= 0 && +s <= fields[i][1]);
  const ready = valid.every(Boolean);
  const numbers = values.map(Number);
  const { hours, monthly, net, roi, payback } = estimate(numbers);
  function select(i: number) {
    setInitial(i);
    setValues(presets[i].values.map(String));
  }
  const csv = [
    ['Assumption', 'Value'],
    ...fields.map(([name], i) => [name, numbers[i]]),
    ['Hours released per month', hours],
    ['Net monthly value USD', monthly],
    ['Year one net value USD', net],
    ['Year one ROI percent', roi ?? 'Undefined'],
    ['Payback months', payback ?? 'No payback'],
    ['Month', 'Cumulative net value USD'],
    ...Array.from({ length: 13 }, (_, i) => [i, i * monthly - numbers[4]]),
  ]
    .map((row) => row.join(','))
    .join('\r\n');
  return (
    <section id="roi" className="roi" aria-labelledby="roi-title">
      <div className="roi-inputs">
        <div className="eyebrow text-blue">Interactive estimate / USD</div>
        <h2 id="roi-title">Automation ROI calculator</h2>
        <div className="roi-options">
          {presets.map(({ name }, i) => (
            <button key={name} aria-pressed={i === initial} onClick={() => select(i)}>
              {name}
            </button>
          ))}
        </div>
        <div className="roi-fields">
          {fields.map(([label, max], i) => (
            <label key={label}>
              {label}
              <input
                type="number"
                min="0"
                max={max}
                step="1"
                inputMode="numeric"
                value={values[i]}
                aria-invalid={!valid[i]}
                onChange={(e) => setValues(values.map((v, j) => (j === i ? e.target.value : v)))}
              />
              {!valid[i] && <small>Enter a whole number from 0 to {num.format(max)}.</small>}
            </label>
          ))}
        </div>
        <p>
          Start with a sample, then enter your numbers. Deduct review time from minutes saved. Adoption is the
          percentage of runs that will use the automation.
        </p>
        <button className="text-link" onClick={() => select(initial)}>
          <RotateCcw size={15} /> Reset sample
        </button>
      </div>
      <div className="roi-output">
        <div className="eyebrow">Year one / Net value</div>
        <div role="status">
          {ready ? (
            <>
              <strong>{money.format(net)}</strong>
              <div className="roi-stats">
                <div>
                  Annual ROI<b>{roi === null ? 'No cost' : num.format(roi) + '%'}</b>
                </div>
                <div>
                  Break-even<b>{duration(payback)}</b>
                </div>
              </div>
            </>
          ) : (
            <p>Check the highlighted inputs to see your estimate.</p>
          )}
        </div>
        {ready && (
          <>
            <div className="eyebrow mt-6">Cumulative net value / USD</div>
            <Timeline monthly={monthly} build={numbers[4]} />
            <p>
              At {num.format(hours)} hours back each month, the time is worth{' '}
              {money.format(hours * numbers[3])}. After upkeep, that leaves {money.format(monthly)} per month.
            </p>
            <p>
              {monthly <= 0
                ? 'The time value doesn’t exceed monthly upkeep. Try a smaller pilot or a different task.'
                : net < 0
                  ? 'The build takes longer than a year to pay back.'
                  : 'The estimate assumes steady usage from month one.'}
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
      </div>
    </section>
  );
}
