import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { FiArrowLeft, FiExternalLink, FiGithub } from 'react-icons/fi';
import { profile, projects } from '../data/portfolio';
import NotFound from './NotFound';

export default function Project() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) document.title = `${project.title} | ${profile.name}`;
  }, [project]);

  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="py-10 lg:py-6">
      <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">
        <FiArrowLeft aria-hidden /> All projects
      </Link>
      <p className="mt-6 text-[13px] font-semibold uppercase tracking-wider text-accent">{project.kind}</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{project.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <FiExternalLink aria-hidden /> Live demo
          </a>
        )}
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <FiGithub aria-hidden /> Source code
        </a>
      </div>
      {project.demoNote && <p className="mt-3 text-[13px] text-muted">{project.demoNote}</p>}

      <h2 className="mt-8 font-display text-2xl font-bold">How it works</h2>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {project.flow.map((step, i) => (
          <li key={step} className="card">
            <span aria-hidden className="font-display text-2xl font-bold text-accent">{i + 1}</span>
            <p className="mt-2 text-sm">{step}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-8 font-display text-2xl font-bold">Engineering highlights</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <h2 className="mt-8 font-display text-2xl font-bold">Tech stack</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
      </ul>

      <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
        Next project:{' '}
        <Link to={`/projects/${next.slug}`} className="font-semibold text-accent hover:underline">
          {next.title}
        </Link>
      </p>
    </article>
  );
}
