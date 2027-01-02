import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import Header from './Header';
import { pages, profile } from '../data/portfolio';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pages.find((p) => p.path !== '/' && pathname.startsWith(p.path));
    // Project pages set their own, more specific title.
    if (!pathname.startsWith('/projects/')) {
      document.title = page ? `${page.label} | ${profile.name}` : `${profile.name} | ${profile.role}`;
    }
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Skip to content
      </a>
      <Header />
      <main id="main" className="mx-auto w-full max-w-7xl flex flex-1 flex-col px-5 lg:px-8">
        <Outlet />
      </main>
      <footer className="px-5 py-2 text-center lg:py-3 text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
      <ScrollRestoration />
    </div>
  );
}
