import { useEffect, useId, useRef, useState } from 'react';
import { FiChevronDown, FiCode, FiCpu, FiDownload, FiFileText } from 'react-icons/fi';
import { resumes } from '../data/portfolio';

const icons = { general: FiFileText, sde: FiCode, aiml: FiCpu };

export default function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="sm:relative"
      // Close when keyboard focus moves somewhere else on the page.
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={button}
        type="button"
        className="btn btn-primary !px-4"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={listId}
      >
        <FiDownload aria-hidden /> Resume <FiChevronDown aria-hidden />
      </button>
      {open && (
        <div
          id={listId}
          className={`absolute inset-x-4 z-50 mt-2 rounded-2xl border border-line bg-surface p-2 text-left shadow-xl sm:inset-x-auto sm:right-0 sm:w-80`}
        >
          <p className="px-3 py-2 text-[13px] font-semibold uppercase tracking-wider text-muted">Select resume</p>
          <ul>
            {resumes.map((r) => {
              const Icon = icons[r.id];
              const body = (
                <>
                  <Icon aria-hidden size={18} className="shrink-0 text-accent" />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">{r.title}</span>
                    <span className="block text-[13px] text-muted">{r.file ? r.detail : 'Coming soon'}</span>
                  </span>
                </>
              );
              return (
                <li key={r.id} className="border-t border-line">
                  {r.file ? (
                    <a
                      href={r.file}
                      download
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-raised"
                    >
                      {body}
                      <FiDownload aria-hidden />
                    </a>
                  ) : (
                    <div className="flex min-h-14 items-center gap-3 px-3 py-2 opacity-70">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
