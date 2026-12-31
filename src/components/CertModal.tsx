import { useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';

export interface Viewing {
  title: string;
  image: string;
}

// The native dialog gives focus trapping, Escape to close and focus return.
export default function CertModal({ viewing, onClose }: { viewing: Viewing; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-label={viewing.title}
      className="m-auto w-[min(56rem,92vw)] rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/80"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line py-2 pl-5 pr-2">
        <h3 className="truncate text-sm font-semibold">{viewing.title}</h3>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="btn w-11 !px-0 hover:bg-raised">
          <FiX size={18} />
        </button>
      </div>
      <img src={viewing.image} alt={`${viewing.title} certificate`} className="max-h-[75vh] w-full object-contain p-3" />
    </dialog>
  );
}
