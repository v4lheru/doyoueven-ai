import { casePaths } from '@/data/site';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Github, Play, ArrowLeft } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import projects from '@/data/portfolio.json';
import { Demo } from './Demos';

type Project = (typeof projects)[number];

function Story({ project }: { project: Project }) {
  return (
    <div className="case-story">
      <h3>{project.headline}</h3>
      <p>{project.story}</p>
      <h4>How it works</h4>
      <p>{project.build}</p>
      <h4>Why it matters</h4>
      <p>{project.value}</p>
      <div className="flex flex-wrap gap-2">
        {project.tools.map((t) => (
          <span className="chip" key={t}>
            {t}
          </span>
        ))}
      </div>
      {project.tools.includes('n8n') && (
        <Link to={'/n8n-workflows#' + project.id} className="text-link mr-6">
          Explore workflow <ArrowRight size={16} />
        </Link>
      )}
      {casePaths[project.id] && (
        <Link className="text-link mr-6" to={casePaths[project.id]}>
          Full case study <ArrowRight size={16} />
        </Link>
      )}
      {project.url ? (
        <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
          {project.url.includes('github.com') ? (
            <>
              <Github size={17} /> View on GitHub
            </>
          ) : (
            'Explore Syntunia'
          )}
          <ArrowUpRight size={16} />
        </a>
      ) : (
        <Link className="text-link" to="/contact">
          Discuss a similar build
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

export function ProjectDetail({
  project,
  children,
  fromHero = false,
}: {
  project: Project;
  children: React.ReactNode;
  fromHero?: boolean;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.target as HTMLElement).focus({ preventScroll: true });
        }}
        className={'case-dialog' + (project.form ? ' has-demo' : '')}
      >
        <div className="case-scroll">
          <div>
            <div className="eyebrow text-blue">
              {project.category} /{' '}
              {project.url ? (project.url.includes('github') ? 'Open source' : 'Venture') : 'Private build'}
            </div>
            <DialogTitle>{project.title}</DialogTitle>
            <DialogDescription>{fromHero ? project.metaphor : project.summary}</DialogDescription>
          </div>
          <div className="case-body">
            {project.form && <Demo id={project.id} />}
            <Story project={project} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="shell block-space">
      <div className="section-title">
        <h2 className="display">
          Selected work<span>.</span>
        </h2>
        <Link className="text-link" to="/case-studies">
          Explore our work
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="featured-grid">
        {projects
          .filter((p) => p.form)
          .map((project) => (
            <ProjectDetail key={project.id} project={project}>
              <button className="project">
                <Demo id={project.id} preview />
                <span className="eyebrow">
                  {project.category} · {project.url ? 'Open source' : 'Private build'}
                </span>
                <span className="project-title">
                  {project.title}
                  <ArrowUpRight />
                </span>
                <span className="project-sub">{project.summary}</span>
                <span className="try">
                  <Play size={12} fill="currentColor" />
                  Try demo
                </span>
              </button>
            </ProjectDetail>
          ))}
      </div>
    </section>
  );
}

export function ProjectIndex() {
  const [params, setParams] = useSearchParams();
  const demos = projects.filter((p) => casePaths[p.id]);
  const index = Math.max(
    0,
    demos.findIndex((p) => p.id === params.get('demo')),
  );
  const active = demos[index];
  const [area, setArea] = useState('All');
  const change = (i: number) => setParams({ demo: demos[(i + demos.length) % demos.length].id });
  return (
    <>
      <section className="shell work-feature">
        <div>
          <h1 className="eyebrow">
            AI case studies{' '}
            <span aria-hidden="true">
              / 0{index + 1} of 0{demos.length}
            </span>
          </h1>
          <h2 className="display">
            {active.title}
            <span>.</span>
          </h2>
          <p className="intro-copy">{active.summary}</p>
          <div className="actions items-center">
            <Link to={casePaths[active.id]} className="action">
              Read case study <ArrowUpRight size={17} />
            </Link>
            <div className="shape-actions">
              <button aria-label="Previous project" onClick={() => change(index - 1)}>
                <ArrowLeft size={18} />
              </button>
              <button aria-label="Next project" onClick={() => change(index + 1)}>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
        <Demo id={active.id} key={active.id} />
      </section>
      <Link className="workflow-jump shell" to="/n8n-workflows">
        <div>
          <p className="eyebrow">n8n / Handpicked automations</p>
          <h2>Explore workflow use cases</h2>
        </div>
        <div className="jump-track" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <ArrowUpRight />
      </Link>
      <section className="shell block-space archive" id="index">
        <h2 className="display">
          Project index<span>.</span>
        </h2>
        <div className="filters" aria-label="Filter by project type">
          {['All', ...new Set(projects.map((p) => p.category))].map((name) => (
            <button key={name} onClick={() => setArea(name)} aria-pressed={area === name}>
              {name}
            </button>
          ))}
        </div>
        {projects
          .filter((item) => area === 'All' || item.category === area)
          .map((project, i) => {
            const row = (
              <>
                <span className="eyebrow text-blue">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  {project.title}
                  <small>{project.summary}</small>
                </span>
                <span>{project.category}</span>
                <ArrowUpRight />
              </>
            );
            return casePaths[project.id] ? (
              <Link key={project.id} className="work-row" to={casePaths[project.id]}>
                {row}
              </Link>
            ) : (
              <ProjectDetail key={project.id} project={project}>
                <button className="work-row">{row}</button>
              </ProjectDetail>
            );
          })}
      </section>
    </>
  );
}
