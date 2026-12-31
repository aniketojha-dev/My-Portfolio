import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { FiGithub, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { pages, profile } from '../data/portfolio';
import ResumeMenu from './ResumeMenu';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage can be blocked; the toggle still works for this visit */
    }
  }, [theme]);

  const links = pages.map((p) => (
    <NavLink
      key={p.path}
      to={p.path}
      onClick={() => setOpen(false)}
      className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink aria-[current]:bg-raised aria-[current]:text-ink"
    >
      {p.label}
    </NavLink>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-5 lg:px-8">
        <p className="flex min-h-11 items-center gap-2 font-display text-lg font-bold">
          <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm text-on-accent">AO</span>
          <span className="sr-only min-[420px]:not-sr-only">{profile.name}</span>
        </p>
        <nav aria-label="Main" className="hidden gap-1 lg:flex">
          {links}
        </nav>
        <div className="flex gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="btn btn-secondary w-11 !px-0">
            <FiGithub size={18} />
          </a>
          <ResumeMenu />
          <button
            type="button"
            className="btn btn-secondary w-11 !px-0"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button
            type="button"
            className="btn btn-secondary w-11 !px-0 sm:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>
      <nav aria-label="Main" className="mx-auto hidden max-w-6xl gap-1 border-t border-line px-2 py-1 sm:flex lg:hidden">
        {links}
      </nav>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col border-t border-line px-3 py-2 sm:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
