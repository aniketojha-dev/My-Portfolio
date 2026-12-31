import { useSearchParams } from 'react-router';
import { projects } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import Section from './Section';

// Only categories that have a project get a button, so none opens an empty list.
const categories = ['SDE', 'AI/ML'].filter((c) => projects.some((p) => p.tags.some((t) => t === c)));
const filters = ['All', ...categories];

export default function Projects() {
  // The filter lives in the address, so a filtered list can be shared.
  const [params, setParams] = useSearchParams();
  const active = filters.find((f) => f === params.get('type')) ?? 'All';
  const featuredFirst = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const shown = featuredFirst.filter((p) => active === 'All' || p.tags.some((t) => t === active));

  return (
    <Section id="projects" title="Projects" intro="What I built, and how it works.">
      {categories.length > 1 && (
        <div role="group" aria-label="Filter projects" className="mb-6 flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => setParams(f === 'All' ? {} : { type: f }, { replace: true, preventScrollReset: true })}
              className="btn btn-secondary aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {f}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-5 lg:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} wide={p.featured} />
        ))}
      </div>
    </Section>
  );
}
