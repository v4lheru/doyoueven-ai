import { teaching } from '@/data/speaking';

export default function TeachingTrack() {
  return (
    <div className="teaching-track">
      {teaching.map(([org, role, course, dates]) => (
        <article key={org}>
          <p className="eyebrow text-blue">{dates}</p>
          <h3>{org}</h3>
          <p>{role}</p>
          <p>{course}</p>
        </article>
      ))}
    </div>
  );
}
