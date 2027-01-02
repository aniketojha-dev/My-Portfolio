import { Link } from 'react-router';
import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import type { Project } from '../types';

// The title link is stretched over the card, so the whole card opens the case study.
// Demo and source links sit above it (z-10) and stay separately clickable.
export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card relative flex flex-col !p-4">
      {p.screenshot && (
        <img src={p.screenshot.src} alt={p.screenshot.alt} width={960} height={540} className="mb-3 aspect-video w-full rounded-xl border border-line object-cover" />
      )}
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
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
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
