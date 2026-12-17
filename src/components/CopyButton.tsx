import { useEffect, useRef, useState } from 'react';
import { Check, Copy, AlertCircle } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  ariaLabel: string;
  className?: string;
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none;';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function CopyButton({ text, label = 'Copy', ariaLabel, className = '' }: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [announcement, setAnnouncement] = useState('');
  const timerRef = useRef<number | null>(null);
  const lastAnnouncementRef = useRef('');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopy(text);
      }
    } catch {
      ok = legacyCopy(text);
    }

    setStatus(ok ? 'copied' : 'failed');

    let message = ok ? 'Copied to clipboard' : 'Copy failed';
    if (message === lastAnnouncementRef.current) {
      message += '\u00A0';
    }
    lastAnnouncementRef.current = message;
    setAnnouncement('');
    requestAnimationFrame(() => setAnnouncement(message));

    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setAnnouncement('');
    }, 2000);
  };

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={ariaLabel}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
        className={`inline-flex min-h-8 min-w-8 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
          status === 'copied'
            ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
            : status === 'failed'
              ? 'border-rose-500/35 bg-rose-500/15 text-rose-300'
              : 'border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white'
        } ${className}`}
      >
        {status === 'copied' ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : status === 'failed' ? (
          <>
            <AlertCircle className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
            <span>Failed</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            {label ? <span>{label}</span> : null}
          </>
        )}
      </button>
      <span role="status" className="visually-hidden">
        {announcement}
      </span>
    </span>
  );
}
