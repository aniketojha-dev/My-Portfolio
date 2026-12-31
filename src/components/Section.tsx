import type { ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  intro: string;
  /** Use 'h2' when the section sits below another one on the same page. */
  level?: 'h1' | 'h2';
  children: ReactNode;
}

export default function Section({ id, title, intro, level: Heading = 'h1', children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-12">
      <Heading id={`${id}-title`} className="font-display text-3xl font-bold tracking-tight">
        {title}
      </Heading>
      <p className="mt-2 text-muted">{intro}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}
