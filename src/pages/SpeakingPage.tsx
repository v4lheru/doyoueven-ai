import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Play, Copy, Download, GraduationCap, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { calendar } from '@/data/links';
import { recording, speakerBio, talks, degree, certifications } from '@/data/speaking';
import TeachingTrack from '@/components/TeachingTrack';

import InquiryForm from '@/components/InquiryForm';

export default function SpeakingPage() {
  const [status, setStatus] = useState('');
  return (
    <>
      <Navigation />
      <main className="speaking">
        <header className="shell on-stage">
          <div>
            <p className="eyebrow">
              <span className="signal-dot" />
              Conference talks & workshops
            </p>
            <h1 className="display">
              Uroš Pešić<span>.</span>
              <br />
              <em>AI speaker.</em>
            </h1>
            <p className="intro-copy">
              I show teams where AI works, where it breaks and how to tell the difference. My talks start with
              real decisions from the systems I build.
            </p>
            <div className="actions items-center">
              <a className="action" href="#invite">
                Invite me to speak <ArrowRight size={17} />
              </a>
              <a className="text-link" href={recording} target="_blank" rel="noopener noreferrer">
                <Play size={15} fill="currentColor" />
                Watch the talk
              </a>
            </div>
          </div>
          <figure className="speaker-photo">
            <div>
              <img
                src="/speaking/dsc-26.webp"
                alt="Uroš Pešić speaking to a seated audience about building with AI"
                fetchPriority="high"
              />
            </div>
            <figcaption className="eyebrow">DSC Europe / 2026</figcaption>
          </figure>
        </header>
        <section id="marketing" className="talk-film">
          <div className="shell">
            <a
              className="film-still"
              href={recording}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Play The Reality of AI in Marketing on YouTube"
            >
              <img
                src="/speaking/marketing-room.webp"
                loading="lazy"
                width="1920"
                height="1280"
                alt="Uroš Pešić on stage with the audience at AI × Marketing, DSC Europe 2025"
              />
              <span>
                <Play size={28} fill="currentColor" />
              </span>
            </a>
            <div>
              <p className="eyebrow">Featured recording / DSC Europe 2025</p>
              <h2 className="display">
                The reality of AI in marketing<span>.</span>
              </h2>
              <p>
                A marketing team wants to automate reporting. Who checks the claims? What happens when the
                input changes? See how those questions shape what we build.
              </p>
              <a className="text-link" href={recording} target="_blank" rel="noopener noreferrer">
                Watch on YouTube <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
        <nav aria-label="Speaking page sections" className="shell speaker-links">
          {[
            ['Program', 'program'],
            ['Teaching', 'teaching'],
            ['Education', 'education'],
            ['Speaker kit', 'invite'],
          ].map(([name, id]) => (
            <a className="text-link" key={id} href={'#' + id}>
              {name}
              <ArrowRight size={15} />
            </a>
          ))}
        </nav>
        <section id="program" className="shell program">
          <figure className="session-photo">
            <img
              src="/speaking/dsc-25.webp"
              width="1320"
              height="882"
              loading="lazy"
              alt="Uroš Pešić presenting in the DSC Europe prompt engineering breakout room"
            />
            <figcaption className="eyebrow">Prompt engineering / DSC Europe 2025</figcaption>
          </figure>
          <h2 className="display">
            On the program<span>.</span>
          </h2>
          {talks.map((t) => (
            <article key={t.title} id={t.id}>
              <div>
                <p className="eyebrow text-blue">
                  {t.year} / {t.format}
                </p>
                <h3>{t.event}</h3>
              </div>
              <div>
                <h4>{t.title}</h4>
                <p>{t.summary}</p>
                {t.url &&
                  (t.url.startsWith('/') ? (
                    <Link className="text-link" to={t.url}>
                      {t.action}
                      <ArrowRight size={15} />
                    </Link>
                  ) : (
                    <a className="text-link" href={t.url} target="_blank" rel="noopener noreferrer">
                      {t.action}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
              </div>
            </article>
          ))}
        </section>

        <section id="teaching" className="teaching">
          <div className="shell">
            <header>
              <h2 className="display">
                Teaching<span>.</span>
              </h2>
              <Link className="text-link" to="/ai-training">
                Explore workshops <ArrowRight size={16} />
              </Link>
            </header>
            <TeachingTrack />
          </div>
        </section>
        <section className="shell education" id="education">
          <div>
            <h2 className="display">
              Education<span>.</span>
            </h2>
            <article className="degree">
              <GraduationCap aria-hidden="true" size={39} strokeWidth={1.55} />
              <div>
                <p className="eyebrow">{degree.year} / Degree</p>
                <h3>{degree.name}</h3>
                <p>{degree.school}</p>
              </div>
            </article>
          </div>
          <div className="credentials">
            <h3 className="eyebrow text-blue">Certifications</h3>
            <ul>
              {certifications.map(([name, issuer]) => (
                <li key={name}>
                  <BadgeCheck aria-hidden="true" size={21} />
                  <div>
                    <h4>{name}</h4>
                    <p>{issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="speaker-kit shell" id="invite">
          <div>
            <p className="eyebrow">For event organizers</p>
            <h2 className="display">
              Invite Uroš to speak<span>.</span>
            </h2>
            <p>
              Planning a conference talk, panel or workshop? Tell me who’s attending and what you’d like them
              to learn. I’ll reply with my availability and ideas for the session.
            </p>
            <div className="actions items-center">
              <a href={calendar} target="_blank" rel="noopener noreferrer" className="action">
                Book a call <ArrowUpRight size={17} />
              </a>
            </div>
            <aside>
              <h3>Speaker bio</h3>
              <p>{speakerBio}</p>
              <div className="actions items-center">
                <button
                  className="text-link"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(speakerBio);
                      setStatus('Bio copied');
                    } catch {
                      setStatus('Select and copy the bio above.');
                    }
                  }}
                >
                  <Copy size={15} />
                  Copy bio
                </button>
                <a className="text-link" href="/speaking/uros-pesic.png" download="Uros-Pesic.png">
                  <Download size={15} />
                  Headshot
                </a>
              </div>
              <small role="status">{status}</small>
            </aside>
          </div>
          <InquiryForm speaking />
        </section>
      </main>
      <Footer />
    </>
  );
}
