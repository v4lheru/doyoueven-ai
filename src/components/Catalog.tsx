import { useState } from 'react';
import { CheckCircle2, Database, TriangleAlert } from 'lucide-react';

const events = [
  [
    'Price change',
    'Team · $49',
    'Team · $49',
    'Team · $39',
    'Price mismatch',
    'Billing still shows the old price. Route the discrepancy to a reviewer before the next invoice.',
  ],
  [
    'New ID',
    'Pro · A-62',
    'A-51 → A-62',
    'Pro · A-62',
    'Identity preserved',
    'The sales identifier changed. One matching row already exists, so the product keeps its history.',
  ],
  [
    'Two matches',
    'Scale · C-1',
    'Scale · C-2',
    'Scale · —',
    'Review needed',
    'Two candidates share a product name. Keep the records separate until a reviewer confirms the link.',
  ],
];
export default function Catalog() {
  const [idx, setIdx] = useState(0);
  const item = events[idx];
  return (
    <div className="catalog interactive-panel">
      <div className="panel-bar">
        <Database size={17} /> Catalog sync <small>Sample data</small>
      </div>
      <div className="sources">
        {events.map(([name], i) => (
          <button key={name} onClick={() => setIdx(i)} aria-pressed={idx === i}>
            {name}
          </button>
        ))}
      </div>
      <div className="compare" key={idx}>
        {['Product', 'Sales', 'Billing'].map((name, i) => (
          <div key={name}>
            <span>{name}</span>
            <b>{item[i + 1]}</b>
            {idx === 2 || (idx === 0 && i === 2) ? (
              <TriangleAlert color="#b73f20" />
            ) : (
              <CheckCircle2 color="#147961" />
            )}
          </div>
        ))}
      </div>
      <div className="catalog-note" aria-live="polite">
        <strong>{item[4]}</strong>
        <p>{item[5]}</p>
      </div>
    </div>
  );
}
