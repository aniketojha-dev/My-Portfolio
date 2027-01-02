import type { FormEvent } from 'react';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { profile } from '../data/portfolio';
import CopyEmail from './CopyEmail';
import Section from './Section';

// No backend: the form hands the message to the visitor's email app, or to Gmail in a new tab.
function sendMessage(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const field = (key: string) => String(data.get(key) ?? '').trim();
  const name = field('name');
  const message = field('message');
  // Add a greeting only when the visitor has not written their own.
  const greeting = /^(hi|hello|hey|dear|good (morning|afternoon|evening))\b/i.test(message) ? [] : [`Hello ${profile.name.split(' ')[0]},`, ''];
  const letter = [...greeting, message, '', 'Best regards,', name, field('email'), '', '--', 'Sent from your portfolio contact form'];
  const subject = encodeURIComponent(`${field('subject') || 'Portfolio enquiry'} | ${name}`);
  // Mail apps expect CRLF line breaks.
  const body = encodeURIComponent(letter.join('\n').replace(/\r?\n/g, '\r\n'));
  const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value');
  if (via === 'gmail') {
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
  } else {
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }
}

const handle = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const links = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: FiLinkedin },
  { label: 'GitHub', href: profile.github, Icon: FiGithub },
];

export default function Contact() {
  return (
    <Section id="contact" title="Get in touch" intro="Open to full-time roles and internships. Send a message or reach me directly.">
      <div className="grid gap-4 lg:grid-cols-5">
        <form onSubmit={sendMessage} className="card space-y-4 lg:col-span-3 lg:space-y-3 lg:!p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Name
              <input name="name" required autoComplete="name" className="field mt-1.5" />
            </label>
            <label className="block text-sm font-medium">
              Email
              <input name="email" type="email" required autoComplete="email" className="field mt-1.5" />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Subject <span className="font-normal text-muted">(optional)</span>
            <input name="subject" placeholder="Job opportunity, internship, collaboration" className="field mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            Message
            <textarea name="message" required rows={4} className="field mt-1.5 resize-y" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="submit" value="app" className="btn btn-primary w-full">
              <FiSend aria-hidden /> Open in email app
            </button>
            <button type="submit" value="gmail" className="btn btn-secondary w-full">
              <FiMail aria-hidden /> Open in Gmail
            </button>
          </div>
          <p className="text-[13px] text-muted">Your message opens as a draft. Press send there to deliver it.</p>
        </form>
        <div className="card flex flex-col lg:col-span-2 lg:!p-5">
          <p className="text-sm text-muted">Email</p>
          <a href={`mailto:${profile.email}`} className="mt-1 block break-all font-semibold hover:text-accent">
            {profile.email}
          </a>
          <CopyEmail className="mt-3" />
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {links.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 py-4">
                  <Icon aria-hidden size={20} className="shrink-0 text-accent" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold group-hover:text-accent">{label}</span>
                    <span className="block break-all text-[13px] text-muted">{handle(href)}</span>
                  </span>
                  <FiArrowUpRight aria-hidden className="shrink-0 text-muted group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <FiMapPin aria-hidden /> {profile.location}
          </p>
        </div>
      </div>
    </Section>
  );
}
