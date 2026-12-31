import { useState } from 'react';
import { experience } from '../data/portfolio';
import CertModal, { type Viewing } from './CertModal';
import Section from './Section';

export default function Experience() {
  const [viewing, setViewing] = useState<Viewing | null>(null);

  return (
    <Section id="experience" title="Experience" intro="Internships and industry work.">
      <ol className="space-y-4">
        {experience.map((job, i) => (
          <li key={job.role} className={`card grid gap-2 md:grid-cols-4 md:gap-6 ${i === 0 ? 'border-accent/60' : ''}`}>
            <div>
              <p className="text-sm font-medium text-muted">{job.period}</p>
              {job.certificate && (
                <button
                  type="button"
                  onClick={() => setViewing({ title: job.role, image: job.certificate! })}
                  className="mt-3 flex h-32 w-full max-w-60 items-center justify-center overflow-hidden rounded-xl border border-line bg-raised hover:border-accent"
                >
                  <img src={job.certificate} alt="" loading="lazy" className="h-full w-full object-contain p-2" />
                  <span className="sr-only">View {job.role} certificate</span>
                </button>
              )}
            </div>
            <div className="md:col-span-3">
              <h2 className="font-display text-lg font-bold">{job.role}</h2>
              <p className="text-sm text-muted">{job.company}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      {viewing && <CertModal viewing={viewing} onClose={() => setViewing(null)} />}
    </Section>
  );
}
