import { ProjectDetail } from './Portfolio';
import projects from '@/data/portfolio.json';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Rotate3D } from 'lucide-react';
import { calendar } from '@/data/links';

const shapes = ['Knot', 'Twist', 'Loop'];

function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const project = projects.filter((p) => p.form)[index];
  const [live, setLive] = useState(false);
  useEffect(() => {
    let stopped = false;
    let dispose: (() => void) | undefined;
    const el = canvas.current!;
    const lost = () => setLive(false);
    el.addEventListener('webglcontextlost', lost);
    // Keep the static first frame visible while the page loads.
    const start = () => {
      if (stopped) return;
      if (
        window.WebGL2RenderingContext &&
        el.getContext('webgl2', {
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
          // Keep the last frame when there's no continuous animation.
          preserveDrawingBuffer: matchMedia('(prefers-reduced-motion: reduce)').matches,
        })
      ) {
        import('./hero/sculpture')
          .then(({ mountSculpture }) => {
            if (!stopped) dispose = mountSculpture(el, index, () => setLive(true));
          })
          .catch(lost);
      }
    };
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(start, window.matchMedia('(max-width: 760px)').matches ? 650 : 80);
    };
    if (index !== 0) start();
    else if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      clearTimeout(timer);
      stopped = true;
      dispose?.();
      el.removeEventListener('webglcontextlost', lost);
    };
  }, [index]);
  const change = (step: number) => {
    setLive(false);
    setIndex((index + shapes.length + step) % shapes.length);
  };
  return (
    <figure className="sculpture">
      <div className="artboard">
        <i />
        <i />
        <i />
        <i />
        <div className="art-shadow" />
        {!live && (
          <img
            width="960"
            height="960"
            src={index === 0 ? '/forms/knot.webp' : '/forms/' + index + '.webp'}
            srcSet={index === 0 ? '/forms/knot-small.webp 680w, /forms/knot.webp 960w' : undefined}
            sizes="(max-width: 540px) 88vw, 580px"
            alt={'Cobalt ' + shapes[index]}
          />
        )}
        <canvas
          key={index}
          ref={canvas}
          style={{ opacity: Number(live) }}
          aria-hidden={!live}
          tabIndex={live ? 0 : -1}
          aria-label={shapes[index] + ' sculpture. Drag or use arrow keys to rotate.'}
        />
      </div>
      <figcaption>
        <ProjectDetail project={project} fromHero>
          <button
            className="signal-link"
            aria-live="polite"
            aria-label={'0' + (index + 1) + ' / ' + project.form + ' — explore ' + project.title}
          >
            <b>0{index + 1}</b> / {project.form} <ArrowUpRight size={15} />
          </button>
        </ProjectDetail>
        <span className="sculpture-key" aria-hidden="true">
          {project.metaphor}
        </span>
        {live && (
          <span className="hint">
            <Rotate3D size={16} strokeWidth={1.5} /> Drag to rotate
          </span>
        )}
        <div className="shape-actions">
          <button aria-label="Previous sculpture" onClick={() => change(-1)}>
            <ArrowLeft size={17} />
          </button>
          <button aria-label="Next sculpture" onClick={() => change(1)}>
            <ArrowRight size={17} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

export const Hero = () => (
  <section id="hero" className="shell studio-hero">
    <div className="intro">
      <p className="eyebrow">
        <span className="signal-dot" /> <span className="lowercase">doyoueven.ai</span> / Engineering studio
      </p>
      <h1>
        Applied AI &amp;
        <br />
        <span>automation.</span>
      </h1>
      <p className="intro-copy">
        We’re an AI automation studio. We build custom software for operations teams and connect the tools
        they use every day.
      </p>
      <div className="actions">
        <a className="action" href={calendar} target="_blank" rel="noopener noreferrer">
          Book a discovery call <ArrowUpRight size={19} />
        </a>
        <a className="action outline-action" href="#portfolio">
          View work <ArrowDown size={17} />
        </a>
      </div>
    </div>
    <Sculpture />
  </section>
);
