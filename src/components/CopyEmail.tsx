import { useState } from 'react';
import { FiCopy } from 'react-icons/fi';
import { profile } from '../data/portfolio';

export default function CopyEmail({ className = '' }: { className?: string }) {
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Email address copied.');
    } catch {
      setStatus(`Could not copy. The address is ${profile.email}`);
    }
  };

  return (
    <div className={className}>
      <button type="button" onClick={copy} className="btn btn-secondary w-full">
        <FiCopy aria-hidden /> Copy address
      </button>
      <p role="status" className="mt-1 min-h-5 text-[13px] text-muted">{status}</p>
    </div>
  );
}
