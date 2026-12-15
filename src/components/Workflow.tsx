import { useEffect, useState } from 'react';
import { Check, FileText, Play, RotateCcw, Sparkles, SquareCheckBig } from 'lucide-react';
import slack from '@/assets/logos/slack.svg';
import airtable from '@/assets/logos/airtable.svg';

const stages = [
  {
    name: 'Capture',
    icon: <img src={slack} alt="Slack" />,
    info: 'Three customer comments arrived through Slack.',
  },
  {
    name: 'Clean',
    icon: <img src={airtable} alt="Airtable" />,
    info: 'One duplicate was removed. Two source links remain.',
  },
  { name: 'Group themes', icon: <Sparkles />, info: 'Both messages ask for scheduled report delivery.' },
  {
    name: 'Check claims',
    icon: <SquareCheckBig />,
    info: 'The review traced one claim to both source messages.',
  },
  {
    name: 'Publish',
    icon: <FileText />,
    info: 'The draft report links back to two requests for scheduled delivery.',
  },
];
export default function Workflow() {
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    if (step >= stages.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep(step + 1), 1100);
    return () => clearTimeout(timer);
  }, [playing, step]);
  return (
    <div className="flow-diagram interactive-panel">
      <div className="panel-bar">
        Feedback workflow <small>Simulation</small>
      </div>
      <div className="path-map">
        <svg viewBox="0 0 500 250" preserveAspectRatio="none" aria-hidden="true">
          {['M75 60 H250', 'M250 60 H425', 'M425 60 V148 Q425 178 395 178H280', 'M250 178H75'].map((d, i) => (
            <path
              key={d}
              d={d}
              className={step > i ? 'flow-on' : ''}
              strokeWidth="2"
              strokeDasharray="5 4"
              fill="none"
            />
          ))}
        </svg>
        {stages.map(({ icon, name }, i) => (
          <button
            key={name}
            aria-pressed={step === i}
            className={step >= i ? 'complete' : ''}
            onClick={() => {
              setPlaying(false);
              setStep(i);
            }}
          >
            {icon}
            {i < step && <Check />}
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="flow-response">
        <p aria-live="polite">
          {step === -1
            ? 'Run the example or inspect a step to follow a report from intake to publication.'
            : stages[step].info}
        </p>
        <button
          className="action dark"
          onClick={() => {
            setStep(0);
            setPlaying(true);
          }}
        >
          {step === -1 ? <Play size={14} /> : <RotateCcw size={14} />}
          {step === -1 ? 'Run' : 'Replay'}
        </button>
      </div>
    </div>
  );
}
