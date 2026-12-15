import { ArrowRight, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { KnowledgeGraph, GraphNote } from './KnowledgeGraph';

export function SecondBrainSpotlight({ page = false }: { page?: boolean }) {
  const [selected, setSelected] = useState(-1);
  function showNote(i: number) {
    if (i < 0) document.getElementById('topic-' + selected)?.focus({ preventScroll: true });
    setSelected(i);
  }
  const Title = page ? 'h1' : 'h2';
  return (
    <section
      id="second-brain"
      onKeyDown={(e) => {
        if (e.key === 'Escape') showNote(-1);
      }}
      className={'vault' + (page ? ' vault-hero' : '')}
    >
      <div className={'shell' + (selected === -1 ? '' : ' reading')}>
        <div className="graph-copy">
          <p className="eyebrow">
            <span className="signal-dot" />
            {page ? 'AI knowledge bases' : 'Flagship service'}
          </p>
          <Title className="display">
            Second Brain<span>.</span>
          </Title>
          <p>
            {page
              ? 'Why did we delay report sharing? Trace the decision back to its source in your own Obsidian vault, or give each team an answer based on the records it can access.'
              : 'Find the meeting, voice memo or AI chat behind a decision. Build a private wiki for yourself or a shared knowledge base for your company.'}
          </p>
        </div>
        <KnowledgeGraph selected={selected} setSelected={showNote} />
        <GraphNote selected={selected} setSelected={showNote} />
        <div className="actions items-center">
          {page ? (
            <>
              <a className="action" href="#companies">
                For companies <ArrowDown size={16} />
              </a>
              <a className="text-link" href="#individuals">
                For individuals <ArrowDown size={16} />
              </a>
            </>
          ) : (
            <>
              <Link className="action" to="/second-brain">
                Explore Second Brain <ArrowRight size={17} />
              </Link>
              <Link className="text-link" to="/second-brain#packages">
                Compare pricing
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
