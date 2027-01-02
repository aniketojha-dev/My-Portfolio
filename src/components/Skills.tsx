import { skills } from '../data/portfolio';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Tools and topics I work with.">
      <div className="card divide-y divide-line !py-1">
        {skills.map((group) => (
          <div key={group.title} className="py-3 lg:grid lg:grid-cols-[17rem_1fr] lg:items-center lg:gap-6 lg:py-2.5">
            <h2 className="font-display text-sm font-bold">{group.title}</h2>
            <ul className="mt-2 flex flex-wrap gap-2 lg:mt-0">
              {group.items.map((item) => (
                <li key={item} className="chip">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
