import { useState } from 'react';
import { FiAward } from 'react-icons/fi';
import { certifications } from '../data/portfolio';
import CertModal, { type Viewing } from './CertModal';
import Section from './Section';

export default function Certificates() {
  const [viewing, setViewing] = useState<Viewing | null>(null);

  return (
    <Section id="certificates" title="Certificates" intro="Credentials and programs.">
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {certifications.map((c) => (
          <li key={c.title} className="card flex flex-col !p-4">
            <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl bg-raised">
              {c.image ? (
                <button type="button" onClick={() => setViewing({ title: c.title, image: c.image! })} className="h-full w-full">
                  <img src={c.image} alt="" loading="lazy" className="h-full w-full object-contain p-2" />
                  <span className="sr-only">View {c.title} certificate</span>
                </button>
              ) : (
                <FiAward aria-hidden size={40} className="text-accent" />
              )}
            </div>
            <h2 className="mt-3 text-sm font-semibold">{c.title}</h2>
            <p className="text-[13px] text-muted">{c.issuer}</p>
          </li>
        ))}
      </ul>
      {viewing && <CertModal viewing={viewing} onClose={() => setViewing(null)} />}
    </Section>
  );
}
