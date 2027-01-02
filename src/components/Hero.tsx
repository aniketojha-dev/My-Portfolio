import { FiMapPin } from 'react-icons/fi';
import { profile, stats } from '../data/portfolio';

export default function Hero() {
  return (
    <div className="py-6 lg:my-auto lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-center lg:gap-14 lg:py-10">
      <div>
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[13px] font-medium text-ok">
        <span className="h-2 w-2 rounded-full bg-ok" /> Open to full-time roles and internships
      </p>
      <h1 className="mt-4 max-w-3xl lg:mt-5 font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[52px]">
        {profile.headline}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted lg:mt-5 lg:text-lg">
        <strong className="font-semibold text-ink">{profile.intro}</strong> {profile.summary}
      </p>
      <p className="mt-3 flex items-center gap-2 text-muted">
        <FiMapPin aria-hidden /> {profile.location}
      </p>
      </div>

      <section aria-labelledby="highlights-title" className="mt-5 border-t border-line pt-4 lg:mt-0 lg:border-0 lg:pt-0">
        <h2 id="highlights-title" className="font-display font-bold">Professional highlights</h2>
        <dl className="mt-4 grid grid-cols-2 gap-5 rounded-2xl border border-line bg-surface p-4 lg:gap-8 lg:p-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[13px] text-muted">{s.label}</dt>
              <dd className="font-display text-2xl font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
