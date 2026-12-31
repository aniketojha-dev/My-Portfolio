import type { FormEvent } from 'react';
import { FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import { profile } from '../data/portfolio';
import CopyEmail from './CopyEmail';
import Section from './Section';

// No backend: the form hands the message to the visitor's email app.
function sendMessage(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = `Portfolio message from ${data.get('name')}`;
  const body = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`;
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  return (
    <Section id="contact" title="Get in touch" intro="Hiring, collaborating or just curious? Send me a message.">
      <div className="grid gap-4 lg:grid-cols-5">
        <form onSubmit={sendMessage} className="card space-y-4 lg:col-span-3">
          <label className="block text-sm font-medium">
            Name
            <input name="name" required autoComplete="name" className="field mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input name="email" type="email" required autoComplete="email" className="field mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            Message
            <textarea name="message" required rows={4} className="field mt-1.5 resize-y" />
          </label>
          <button type="submit" className="btn btn-primary w-full">
            <FiSend aria-hidden /> Open in email app
          </button>
        </form>
        <div className="card space-y-4 lg:col-span-2">
          <p className="text-sm text-muted">Email</p>
          <a href={`mailto:${profile.email}`} className="block break-all font-semibold hover:text-accent">
            {profile.email}
          </a>
          <CopyEmail />
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full">
            <FiLinkedin aria-hidden /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full">
            <FiGithub aria-hidden /> GitHub
          </a>
        </div>
      </div>
    </Section>
  );
}
