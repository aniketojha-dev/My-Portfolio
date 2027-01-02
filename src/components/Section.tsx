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
    <section id={id} aria-labelledby={`${id}-title`} className="py-10 lg:py-6">
      <div className="lg:flex lg:items-baseline lg:gap-4">
        <Heading id={`${id}-title`} className="font-display text-3xl font-bold tracking-tight">
          {title}
        </Heading>
        <p className="mt-2 text-muted lg:mt-0">{intro}</p>
      </div>
      <div className="mt-6 lg:mt-5">{children}</div>
    </section>
  );
}
