import { calendar } from '@/data/links';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Terminal, Users, User } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import TeachingTrack from '@/components/TeachingTrack';
import Playbook from '@/components/Playbook';

const tracks = [
  {
    name: 'Teams',
    icon: Users,
    heading: 'One workflow, from brief to review.',
    intro:
      'Bring an example your team can safely share. We run a workshop around it, then leave you with a playbook for the next person who does the job.',
    steps: [
      [
        'Map the handoff',
        'Pick a recurring task, agree on the inputs the model may use and define where it must stop for approval.',
      ],
      [
        'Run a paired exercise',
        'Developers test a change in Claude Code or Codex. Operations teams turn a folder of notes into a decision log in Cowork.',
      ],
      [
        'Challenge the output',
        'Swap results with another participant. Look for a missed edge case, a missing source or an assumption a teammate would question.',
      ],
      [
        'Write the playbook',
        'Record the prompt, allowed tools, review checklist and task owner so a colleague can repeat the exercise.',
      ],
    ],
  },
  {
    name: 'Individuals',
    icon: User,
    heading: 'A working session in your own tools.',
    intro:
      'Pick a job you want to get better at. We’ll work through it together and leave you with a reusable exercise and review checklist.',
    steps: [
      [
        'Choose your example',
        'Bring an approved file, query or sample repository and describe what a useful result looks like.',
      ],
      [
        'Direct the assistant',
        'Set a narrow scope, provide the right context and have the assistant plan its first step.',
      ],
      [
        'Verify the result',
        'Check a source or run a test yourself. Record what the assistant missed and refine your instructions.',
      ],
      [
        'Make it repeatable',
        'Save a short prompt and a verification step. Try it again with a different input before the session ends.',
      ],
    ],
  },
];
export default function AITrainingPage() {
  const [track, setTrack] = useState(0);
  const current = tracks[track];
  return (
    <>
      <Navigation />
      <main className="training">
        <section className="practice">
          <div className="shell block-space">
            <div>
              <p className="eyebrow">
                <Terminal size={18} /> Studio / Training
              </p>
              <h1 className="display">
                Hands-on
                <br /> AI training<span>.</span>
              </h1>
              <p className="intro-copy">
                Give Claude Code, Codex or Cowork a real task. Learn what to put in the brief and how to tell
                when the work is done.
              </p>
              <div className="actions items-center">
                <a className="action" href="#workshops">
                  Find a workshop <ArrowRight size={17} />
                </a>
                <a className="text-link" href="#instructor">
                  Meet your instructor <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <Playbook />
          </div>
        </section>
        <section className="teaching instructor" id="instructor" aria-labelledby="instructor-name">
          <div className="shell">
            <header>
              <div className="instructor-profile">
                <div className="portrait-frame">
                  <img
                    src="/speaking/uros-pesic.webp"
                    width="500"
                    height="500"
                    loading="lazy"
                    alt="Uroš Pešić"
                  />
                </div>
                <div>
                  <p className="eyebrow">Your instructor</p>
                  <h2 className="display" id="instructor-name">
                    Uroš Pešić<span>.</span>
                  </h2>
                </div>
              </div>
              <div className="instructor-intro">
                <p>
                  I’m a teaching assistant at Uprighted, where I help people learn prompt engineering and
                  build AI workflows. In my workshops, you’ll bring a task from your own work and learn how to
                  check the result yourself.
                </p>
                <Link className="text-link" to="/speaking#education">
                  Education and certifications <ArrowRight size={16} />
                </Link>
              </div>
            </header>
            <TeachingTrack />
          </div>
        </section>
        <section className="shell block-space workshop" id="workshops">
          <div>
            <div className="filters">
              {tracks.map(({ name, icon: Icon }, i) => (
                <button aria-pressed={track === i} key={name} onClick={() => setTrack(i)}>
                  <Icon size={16} />
                  {name}
                </button>
              ))}
            </div>
            <h2>{current.heading}</h2>
            <p>{current.intro}</p>
            <a className="action dark" href={calendar} target="_blank" rel="noopener noreferrer">
              Discuss training <ArrowUpRight size={17} />
            </a>
          </div>
          <ol aria-live="polite" key={track}>
            {current.steps.map(([title, copy], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div className="more-reading">
          <div className="shell join">
            <h2>Practice reviewing an agent’s work.</h2>
            <Link to="/case-studies/repacted" className="action">
              Try the rePACTed demo <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
