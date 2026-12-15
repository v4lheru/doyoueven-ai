import { casePaths } from '@/data/site';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Demo } from '@/components/Demos';

import { notes } from '@/data/notes';
export default function BlogPage() {
  return (
    <>
      <Navigation />
      <main className="shell journal">
        <header>
          <h1 className="display">
            Field notes<span>.</span>
          </h1>
        </header>
        {notes.map(({ title, paragraphs, demo, category }, i) => (
          <article id={demo} key={title}>
            <div>
              <span className="eyebrow text-blue">
                Note 0{i + 1} / {category}
              </span>
              <Demo id={demo} preview />
            </div>
            <div>
              <h2>{title}</h2>
              {paragraphs.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <Link className="text-link" to={casePaths[demo]}>
                Try the example <ArrowRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </main>
      <Footer />
    </>
  );
}
