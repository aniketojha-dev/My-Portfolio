import { education, semesters } from '../data/portfolio';
import Section from './Section';

export default function Education() {
  return (
    <Section level="h2" id="education" title="Education" intro="Academic background and semester grades.">
      <div className="grid gap-4 lg:grid-cols-2">
        <ul className="card space-y-5">
          {education.map((e) => (
            <li key={e.title}>
              <p className="text-[13px] font-semibold text-accent">{e.period}</p>
              <h3 className="mt-1 font-semibold">{e.title}</h3>
              <p className="text-sm text-muted">{e.place}</p>
            </li>
          ))}
        </ul>
        <div className="card">
          <h3 className="font-display font-bold">SGPA by semester</h3>
          <ul className="mt-5 space-y-3">
            {semesters.map((sgpa, i) => (
              <li key={i} className="grid grid-cols-[3.5rem_1fr_3rem] items-center gap-3 text-sm">
                <span className="text-muted">Sem {i + 1}</span>
                <span aria-hidden className="h-2.5 rounded-full bg-raised">
                  <span className="block h-full rounded-full bg-accent" style={{ width: `${sgpa * 10}%` }} />
                </span>
                <span className="text-right font-semibold tabular-nums">{sgpa.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
