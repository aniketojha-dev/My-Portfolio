import { skills } from '../data/portfolio';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Tools and topics I work with.">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.title} className="card">
            <h2 className="font-display font-bold">{group.title}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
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
