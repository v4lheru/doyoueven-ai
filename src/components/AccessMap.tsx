import { useEffect, useRef, useState } from 'react';
import { BookOpen, FileLock2, Handshake, LockKeyhole, Pause, Play, Users } from 'lucide-react';

const records = [
  {
    id: 'shared',
    name: 'Partner update',
    icon: BookOpen,
    scope: 'Shared',
    text: 'Report sharing is on hold. The release lead will announce a new date.',
    reach: 'Both groups can use this update. It confirms the delay but gives no reason.',
  },
  {
    id: 'private',
    name: 'Test report',
    icon: FileLock2,
    scope: 'Internal only',
    text: 'A guest could read private comments during testing. Fix permissions and retest.',
    reach: 'Only the product team can use this report. The partner’s search skips it entirely.',
  },
] as const;
type Source = (typeof records)[number]['id'];

// A pair of corrugated surfaces, projected from above. Draw once at screen resolution.
// Motion lives on the connecting paths so the diagram stays light on mobile.
function Brain() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const { sin, cos, PI } = Math;
    ctx.setTransform(3, 0, 0, 3, 0, 0);
    ctx.clearRect(0, 0, 240, 240);
    ctx.globalCompositeOperation = 'lighter';
    for (const side of [-1, 1]) {
      const tint = side < 0 ? '88,228,255' : '146,133,255';
      for (let row = 0; row <= 82; row++) {
        const latitude = (row / 82 - 0.5) * PI;
        const v = sin(latitude),
          ring = cos(latitude);
        ctx.beginPath();
        const stars: number[][] = [];
        for (let col = 0; col <= 132; col++) {
          const u = (col / 132) * PI;
          const x = ring * cos(u),
            z = ring * sin(u);
          const fold =
            Math.sin(11 * x + 3 * sin(5 * v + side)) +
            Math.sin(14 * v + 4 * x + 2 * sin(x * 6 + side)) +
            0.55 * cos(25 * z + 6 * v);
          const amp = 1 + 0.046 * fold;
          const px = 120 + side * (2 + (44 * (1 - 0.65 * v * v) + x * 44) * amp + z * 2);
          const py = 122 + v * 98 * amp - z * 11 + 4 * sin(7 * x + 4 * v) * ring;
          ctx.lineTo(px, py);
          if ((col + row * 7) % 5 === 0 && ring > 0.15)
            stars.push([px, py, (col * 43 + row * 17 + col * row) % 199]);
        }
        ctx.strokeStyle = 'rgba(' + tint + ',.34)';
        ctx.lineWidth = 0.65;
        ctx.stroke();
        for (const [x, y, n] of stars) {
          const size = n < 3 ? 1.65 : n < 14 ? 0.96 : 0.52;
          if (n < 3) {
            const halo = ctx.createRadialGradient(x, y, 0, x, y, 10);
            halo.addColorStop(0, 'rgba(' + tint + ',.54)');
            halo.addColorStop(1, 'rgba(' + tint + ',0)');
            ctx.fillStyle = halo;
            ctx.fillRect(x - 10, y - 10, 20, 20);
          }
          ctx.fillStyle = 'rgba(' + tint + ',.88)';
          ctx.beginPath();
          ctx.arc(x, y, size, 0, PI * 2);
          ctx.fill();
        }
      }
    }
  }, []);
  return <canvas aria-hidden="true" ref={canvas} width={720} height={720} />;
}

const paths = [
  ['shared', 'M0 90 C104 90 84 163 193 163', 0, 90],
  ['private', 'M0 270 C104 270 84 197 193 197', 0, 270],
  ['shared', 'M287 154 C393 154 374 82 480 82', 480, 82],
  ['private', 'M287 177 C405 177 389 98 480 98', 480, 98],
  ['shared', 'M287 205 C391 205 376 270 480 270', 480, 270],
] as const;

function Routes({ vertical = false }: { vertical?: boolean }) {
  return (
    <svg
      className={vertical ? 'map-lines vertical' : 'map-lines'}
      viewBox="0 0 480 360"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g transform={vertical ? 'matrix(0 .75 1.33333 0 0 0)' : undefined}>
        {paths.map(([source, d, cx, cy], idx) => (
          <g key={d} className={'map-path ' + source}>
            <path d={d} className="rail" />
            <circle cx={cx} cy={cy} r={0.1} vectorEffect="non-scaling-stroke" strokeWidth="8" />
            <path
              d={d}
              pathLength="100"
              className="packet"
              style={{ animationDelay: idx < 2 ? '0s' : '-1.5s' }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function AccessMap() {
  const [selected, setSelected] = useState<Source | null>(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setAnimate(!motion.matches);
    change();
    motion.addEventListener('change', change);
    return () => motion.removeEventListener('change', change);
  }, []);
  const record = records.find((r) => r.id === selected);
  return (
    <figure
      className="access-demo"
      data-source={selected || 'all'}
      data-moving={animate}
      aria-labelledby="access-question"
    >
      <div className="map-heading">
        <div>
          <p className="eyebrow">Example question</p>
          <h3 id="access-question">Why did we delay report sharing?</h3>
        </div>
        <button
          type="button"
          aria-label={animate ? 'Pause diagram' : 'Play diagram'}
          onClick={() => setAnimate(!animate)}
        >
          {animate ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
      <div className="map-body">
        <div className="map-sources" role="group" aria-label="Trace a document">
          {records.map(({ id, icon: Icon, name, scope }) => (
            <button
              type="button"
              key={id}
              className={'map-doc ' + id}
              aria-pressed={selected === id}
              onClick={() => setSelected(selected === id ? null : id)}
            >
              <Icon aria-hidden="true" size={24} />
              <span>
                <strong>{name}</strong>
                <small>{scope}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="map-core" aria-hidden="true">
          <Routes />
          <Routes vertical />
          <div className="map-brain">
            <Brain />
            <span>Second Brain</span>
          </div>
        </div>
        <div className="map-answers">
          <div>
            <h4>
              <Users size={20} aria-hidden="true" />
              Product team
            </h4>
            <p>“A guest could see private comments. We need to fix access and test again.”</p>
            <small>
              <i className="shared" />
              <i className="private" />
              Both documents
            </small>
          </div>
          <div>
            <h4>
              <Handshake size={20} aria-hidden="true" />
              External partner
            </h4>
            <p>“The launch is on hold. The update gives no reason or new date.”</p>
            <small>
              {selected === 'private' ? (
                <>
                  <LockKeyhole size={14} />
                  Test report excluded
                </>
              ) : (
                <>
                  <i className="shared" />
                  Partner update only
                </>
              )}
            </small>
          </div>
        </div>
      </div>
      <figcaption aria-live="polite">
        {record ? (
          <>
            <p>
              <strong>{record.name}</strong> “{record.text}”
            </p>
            <p>{record.reach}</p>
          </>
        ) : (
          <p>
            Select a document to trace who can use it. Only the product team can see the reason for the delay.
          </p>
        )}
      </figcaption>
    </figure>
  );
}
