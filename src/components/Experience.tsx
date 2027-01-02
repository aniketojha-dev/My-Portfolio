import { useState } from 'react';
import { experience } from '../data/portfolio';
import CertModal, { type Viewing } from './CertModal';
import Section from './Section';

export default function Experience() {
  const [viewing, setViewing] = useState<Viewing | null>(null);

  return (
    <Section id="experience" title="Experience" intro="Internships and industry work.">
      <ol className="space-y-3">
        {experience.map((job, i) => (
          <li key={job.role} className={`card grid gap-2 md:grid-cols-[10rem_1fr] md:gap-6 lg:!py-4 ${i === 0 ? 'border-accent/60' : ''}`}>
            <div>
              <p className="text-sm font-medium text-muted">{job.period}</p>
              {job.certificate && (
                <button
                  type="button"
                  onClick={() => setViewing({ title: job.role, image: job.certificate! })}
                  className="mt-2 flex h-20 w-32 items-center justify-center overflow-hidden rounded-xl border border-line bg-raised hover:border-accent"
                >
                  <img src={job.certificate} alt="" loading="lazy" className="h-full w-full object-contain p-1" />
                  <span className="sr-only">View {job.role} certificate</span>
                </button>
              )}
              {!job.certificate && job.period.endsWith('Present') && (
                <p className="mt-2 text-[13px] text-muted">Certificate on completion</p>
              )}
            </div>
            <div>
              <h2 className="font-display text-lg font-bold">{job.role}</h2>
              <p className="text-sm text-muted">{job.company}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-accent">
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
