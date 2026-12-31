import { Link } from 'react-router';
import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import type { Project } from '../types';

// The title link is stretched over the card, so the whole card opens the case study.
// Demo and source links sit above it (z-10) and stay separately clickable.
export default function ProjectCard({ project: p, wide }: { project: Project; wide?: boolean }) {
  return (
    <article className={`card relative flex flex-col gap-5 ${wide ? 'lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-8 lg:p-8' : ''}`}>
      <ol aria-label="How it works" className={`flex flex-col justify-center gap-2 rounded-xl bg-raised p-4 ${wide ? 'lg:order-2' : ''}`}>
        {p.flow.map((step, i) => (
          <li key={step} className="flex items-center gap-3 text-[13px]">
            <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface font-semibold text-accent">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <div className="flex flex-1 flex-col">
        <p className="text-[13px] font-semibold text-accent">{p.kind}</p>
        <h2 className="mt-1 font-display text-2xl font-bold">
          <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
            {p.title}
          </Link>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {p.tech.slice(0, 5).map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          <span aria-hidden className="mr-auto inline-flex items-center gap-2 text-sm font-semibold text-accent">
            Case study <FiArrowRight />
          </span>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary relative z-10">
              <FiExternalLink aria-hidden /> Live demo<span className="sr-only"> of {p.title}</span>
            </a>
          )}
          <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code`} className="btn btn-secondary relative z-10 w-11 !px-0">
            <FiGithub size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
