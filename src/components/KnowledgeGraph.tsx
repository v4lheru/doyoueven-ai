import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MousePointer2, X } from 'lucide-react';
import './graph.css';

const notes = [
  {
    x: 50,
    y: 46,
    name: 'Launch plan',
    type: 'Wiki page',
    color: '#a3adff',
    text: 'We delayed the public launch to test guest permissions. Open Decisions for the reason or Prototype for the change we made.',
  },
  {
    x: 26,
    y: 24,
    name: 'Research',
    type: 'Interview notes',
    color: '#54e6ff',
    text: 'People export several charts every Friday and assemble one report by hand. Sharing the entire view would remove that step.',
  },
  {
    x: 62,
    y: 16,
    name: 'Pricing',
    type: 'Meeting notes',
    color: '#dfacff',
    text: 'Test pricing per workspace. Readers should be able to open a shared report without buying an editor seat.',
  },
  {
    x: 82,
    y: 43,
    name: 'Decisions',
    type: 'Decision log',
    color: '#76fff0',
    text: 'An external reader could see internal comments. Keep the beta invitation-only until we can preview their exact view.',
  },
  {
    x: 68,
    y: 75,
    name: 'Prototype',
    type: 'Design file',
    color: '#9dbbff',
    text: 'The share dialog now previews the report as a guest. Hidden tabs and internal comments stay out of the preview.',
  },
  {
    x: 33,
    y: 77,
    name: 'AI chats',
    type: 'Design review',
    color: '#ffc291',
    text: 'We used a chat to list permission edge cases. What happens if an editor revokes access while a guest is reading?',
  },
  {
    x: 15,
    y: 54,
    name: 'Voice memo',
    type: 'Audio transcript',
    color: '#9ee8ff',
    text: '“I keep hearing the same request on calls. Show me what the client will see before I send the link.”',
  },
];
const connections = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 6],
  [1, 2],
  [1, 5],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 0],
];
function neighbors(i: number) {
  return connections.filter((pair) => pair.includes(i)).map(([a, b]) => (a === i ? b : a));
}

// Fixed seed keeps the clusters stable as their connections light up.
function makeMap() {
  let seed = 812;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const dots = notes.map(({ x, y }, group) => ({ x, y, group, r: 0, px: 0, py: 0 }));
  const lines = connections.slice();
  notes.forEach(({ x, y }, group) => {
    const count = group === 0 ? 88 : 51;
    const first = dots.length;
    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2;
      const radius = 2 + random() ** 0.78 * (group === 0 ? 21 : 16);
      const index = dots.length;
      const nx = x + radius * Math.cos(angle);
      const ny = y + radius * 1.31 * Math.sin(angle);
      const r = i % 11 === 0 ? 3.2 + random() * 2 : 0.6 + random() ** 2 * 2.1;
      dots.push({ x: nx, y: ny, r, group, px: 0, py: 0 });
      const nearest = dots
        .slice(first, index)
        .map((p, j) => ({ d: Math.hypot(nx - p.x, ny - p.y), n: first + j }))
        .sort((a, b) => a.d - b.d);
      if (i < 8 || random() < 0.32) lines.push([group, index]);
      nearest.slice(0, 2).forEach(({ n }) => lines.push([n, index]));
      if (i % 8 === 0) lines.push([neighbors(group)[0], index]);
    }
  });
  return { dots, lines };
}
function drawMap(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let active = -1;
  // Each anchor moves its own neighborhood. More distant notes lag behind the pointer.
  const anchors = Array.from(canvas.parentElement!.querySelectorAll<HTMLButtonElement>('.topic'));
  let pull: { index: number; x: number; y: number; held: boolean } | null = null;

  const { dots, lines } = makeMap();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0,
    height = 0,
    frame = 0,
    last = 0,
    visible = false,
    prevFocus = -2;
  const point = (x: number, y: number, r: number, color: string) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  function paint(time: number) {
    if (!width) return;
    if ((!reduced.matches && time - last > 34) || active !== prevFocus || pull) {
      if (pull && !pull.held) {
        const damping = reduced.matches ? 0 : Math.exp(-Math.min(time - last, 50) / 100);
        pull.x *= damping;
        pull.y *= damping;
        if (Math.hypot(pull.x, pull.y) < 0.25) pull = null;
      }
      anchors.forEach((a, i) => {
        a.style.translate = pull?.index === i ? pull.x + 'px ' + pull.y + 'px' : '';
      });
      const t = reduced.matches ? 0 : time / 1000;
      const related = neighbors(active);
      prevFocus = active;
      last = time;
      ctx.clearRect(0, 0, width, height);
      const size = Math.min(1.45, width / 590);
      for (const [i, p] of dots.entries()) {
        const weight =
          pull?.index === p.group
            ? Math.max(0.25, 1 - Math.hypot(p.x - notes[p.group].x, p.y - notes[p.group].y) / 30)
            : 0;
        p.px =
          (pull?.x ?? 0) * weight +
          ((p.x + 10) * width) / 120 +
          (p.r ? Math.sin(t * 0.51 + i) * 4 * size : 0);
        p.py =
          (pull?.y ?? 0) * weight +
          ((p.y + 10) * height) / 120 +
          (p.r ? Math.cos(t * 0.43 + i * 3) * 6 * size : 0);
      }
      ctx.lineWidth = 0.85;
      for (const [i, [a, b]] of lines.entries()) {
        const p = dots[a],
          q = dots[b];
        const hit = p.group === active || q.group === active;
        ctx.globalAlpha = (i < connections.length ? 0.75 : 0.29) * (active < 0 ? 1 : hit ? 1.22 : 0.15);
        ctx.strokeStyle = notes[p.group].color;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(q.px, q.py);
        ctx.stroke();
        if (i < connections.length && (hit || active < 0)) {
          const progress = (t * 0.19 + i * 0.32) % 1;
          point(p.px + (q.px - p.px) * progress, p.py + (q.py - p.py) * progress, 2.1, '#fff');
        }
      }
      for (const [i, p] of dots.entries()) {
        ctx.globalAlpha =
          (active < 0 || p.group === active ? 1 : related.includes(p.group) ? 0.45 : 0.14) *
          (0.8 + 0.2 * Math.sin(t + i));
        if (p.r > 3) point(p.px, p.py, p.r * size * 2.8, notes[p.group].color + '22');
        if (p.r)
          point(p.px, p.py, Math.max(0.65, p.r * size), i % 6 === 0 ? '#ffffff' : notes[p.group].color);
      }
      ctx.globalAlpha = 1;
    }
    if (visible && !reduced.matches) frame = requestAnimationFrame(paint);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(paint);
  }
  const size = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    prevFocus = -2;
    refresh();
  });
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) refresh();
  });
  size.observe(canvas);
  intersection.observe(canvas);
  reduced.addEventListener('change', refresh);
  return {
    highlight(i: number) {
      active = i;
      refresh();
    },
    move(index: number, x: number, y: number) {
      const limit = Math.min(width, height) * 0.115;
      const scale = Math.min(1, limit / Math.max(1, Math.hypot(x, y)));
      pull = { index, x: x * scale, y: y * scale, held: true };
      refresh();
    },
    release() {
      if (pull) pull.held = false;
      refresh();
    },
    dispose() {
      cancelAnimationFrame(frame);
      size.disconnect();
      intersection.disconnect();
      reduced.removeEventListener('change', refresh);
    },
  };
}

type Selection = { selected: number; setSelected: (i: number) => void };
export function KnowledgeGraph({ selected, setSelected }: Selection) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof drawMap>>();
  const [hover, setHover] = useState(-1);
  const drag = useRef<{ pointer: number; x: number; y: number }>();
  const moved = useRef(false);
  function release(pointer: number) {
    if (pointer !== drag.current?.pointer) return;
    drag.current = undefined;
    scene.current?.release();
    if (moved.current) setHover(-1);
  }
  const active = hover >= 0 ? hover : selected;
  useEffect(() => {
    scene.current = drawMap(ref.current!);
    return () => scene.current?.dispose();
  }, []);
  useEffect(() => {
    scene.current?.highlight(active);
  }, [active]);
  return (
    <div className="knowledge">
      <div className="cosmos">
        <canvas ref={ref} aria-hidden="true" />
        {notes.map(({ x, y, name, color }, i) => (
          <button
            key={name}
            id={'topic-' + i}
            className={
              'topic' +
              (active === i ? ' lit' : '') +
              (active !== -1 && active !== i && !neighbors(active).includes(i) ? ' dim' : '')
            }
            aria-pressed={selected === i}
            style={{ left: x + '%', top: y + '%', color }}
            onPointerDown={(e) => {
              if (e.button !== 0 || !e.isPrimary) return;
              moved.current = false;
              drag.current = { pointer: e.pointerId, x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const start = drag.current;
              if (!start || start.pointer !== e.pointerId) return;
              const dx = e.clientX - start.x,
                dy = e.clientY - start.y;
              if (!moved.current && Math.hypot(dx, dy) < 6) return;
              moved.current = true;
              setHover(i);
              scene.current?.move(i, dx, dy);
            }}
            onLostPointerCapture={(e) => release(e.pointerId)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setHover(i);
            }}
            onPointerLeave={() => setHover(-1)}
            onClick={(e) => {
              if (moved.current && e.detail) return;
              setHover(-1);
              setSelected(selected === i ? -1 : i);
            }}
          >
            <i />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="map-instruction">
        <MousePointer2 size={15} /> Sample vault · Drag or open a note
      </div>
    </div>
  );
}
export function GraphNote({ selected, setSelected }: Selection) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (selected >= 0 && matchMedia('(max-width: 900px)').matches)
      box.current?.scrollIntoView({ block: 'nearest' });
  }, [selected]);
  const note = notes[selected];
  if (!note) return null;
  return (
    <div ref={box} className="note-view" aria-live="polite">
      <button aria-label="Close note" onClick={() => setSelected(-1)}>
        <X size={18} />
      </button>
      <div className="eyebrow">Second Brain / {note.type}</div>
      <strong>{note.name}</strong>
      <p>{note.text}</p>
      <div className="backlinks">
        {neighbors(selected).map((i) => (
          <button key={i} onClick={() => setSelected(i)}>
            {notes[i].name}
            <ArrowUpRight size={13} />
          </button>
        ))}
      </div>
    </div>
  );
}
