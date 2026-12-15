import { ReactNode } from 'react';

type Props = {
  label: string;
  title: string;
  intro: string;
  visual?: ReactNode;
  children?: ReactNode;
};
export default function PageHeading({ label, title, intro, visual, children }: Props) {
  return (
    <section className={'shell feature-heading' + (visual ? ' with-visual' : '')}>
      <div className="feature-intro">
        <div className="eyebrow">
          <span className="signal-dot" />
          {label}
        </div>
        <h1 className="display">
          {title}
          <span>.</span>
        </h1>
        <p className="intro-copy">{intro}</p>
        {children && <div className="actions">{children}</div>}
      </div>
      {visual}
    </section>
  );
}
