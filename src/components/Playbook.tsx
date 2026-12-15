import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

import { lessons } from '@/data/lessons';
export default function Playbook() {
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState('');
  const [, label, prompt, result] = lessons[index];
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus('Copied');
    } catch {
      setStatus('Select the text above to copy');
    }
  }
  return (
    <div className="interactive-panel playbook console-window">
      <div className="lab-title">
        <span className="traffic" /> studio / practice <small>Prompt lab</small>
      </div>
      <div className="lesson-tabs">
        {lessons.map(([title], i) => (
          <button
            key={title}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              setStatus('');
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div key={index} className="lesson">
        <p className="cmd-line">
          <em>❯</em> {label}
        </p>
        <p>
          {prompt} <i className="caret" />
        </p>
        <small>Check for</small>
        <p>{result}</p>
      </div>
      <button className="copy-prompt" onClick={copy}>
        {status === 'Copied' ? <Check size={15} /> : <Copy size={15} />}
        {status || 'Copy prompt'}
      </button>
    </div>
  );
}
