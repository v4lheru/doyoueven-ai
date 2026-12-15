import { useState } from 'react';

export default function TimeEstimator() {
  const [times, setTimes] = useState(35);
  const [minutes, setMinutes] = useState(20);
  const [share, setShare] = useState(60);
  const weekly = (times * minutes) / 60;
  const potential = (weekly * share) / 100;
  function hours(value: number) {
    return value > 0 && value < 0.05 ? '<0.1' : Number(value.toFixed(1));
  }
  return (
    <div className="interactive-panel estimator">
      <div className="panel-bar">
        Time calculator<small>Estimate</small>
      </div>
      <div className="estimate" aria-live="polite">
        <strong>{hours(potential)} h</strong>
        <span>
          potential time back
          <br />
          per week
        </span>
      </div>
      <div className="meter" aria-hidden="true">
        {Array.from({ length: 45 }, (_, i) => (
          <i key={i} className={i < Math.round(share * 0.45) ? 'lit' : ''} />
        ))}
      </div>
      <label>
        Times per week <b>{times}</b>
        <input type="range" value={times} min="1" max="200" onChange={(e) => setTimes(+e.target.value)} />
      </label>
      <label>
        Minutes per task <b>{minutes} min</b>
        <input type="range" value={minutes} min="1" max="120" onChange={(e) => setMinutes(+e.target.value)} />
      </label>
      <label>
        Share you expect to automate <b>{share}%</b>
        <input
          type="range"
          value={share}
          step="5"
          min="0"
          max="100"
          onChange={(e) => setShare(+e.target.value)}
        />
      </label>
      <p>
        Today’s workload is {hours(weekly)} {hours(weekly) === 1 ? 'hour' : 'hours'} a week. This estimate
        excludes setup and review time.
      </p>
    </div>
  );
}
