import { useId, useState } from 'react';
import { Github, Package, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#comparison', label: 'Comparison' },
  { href: '#features', label: 'Features' },
  { href: '#quick-start', label: 'Quick Start' },
];

export const GITHUB_URL = 'https://github.com/Lanchenba-Mayanglambam/ScopeLock';
export const NPM_URL = 'https://www.npmjs.com/package/scopelock-mcp';

export function ScopeLockMark({ size = 28 }: { size?: number }) {
  const uid = useId();
  const gradId = `${uid}-grad`;
  const borderId = `${uid}-border`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill="#0b0b10" />
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="7.25"
        stroke={`url(#${borderId})`}
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <rect x="7" y="8.75" width="14" height="3.25" rx="1.625" fill="#f4f4f5" />
      <rect x="9" y="14.375" width="14" height="3.25" rx="1.625" fill={`url(#${gradId})`} />
      <rect x="11" y="20" width="14" height="3.25" rx="1.625" fill="#a1a1aa" />
      <defs>
        <linearGradient id={gradId} x1="9" y1="16" x2="23" y2="16" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id={borderId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#050507]/80 backdrop-blur-xl">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-md bg-cyan-400 px-3 py-2 text-xs font-semibold text-zinc-950"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-6">
        {/* Left: Minimal geometric ScopeLock mark + bold ScopeLock + v1.0.0 badge */}
        <a
          href="#"
          className="inline-flex min-h-9 items-center gap-2.5 rounded-md text-[#f4f4f5]"
        >
          <ScopeLockMark size={28} />
          <span className="text-[15px] font-bold tracking-tight text-[#f4f4f5]">ScopeLock</span>
          <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-300">
            v1.0.0
          </span>
        </a>

        {/* Center: Smooth-scroll links */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-9 items-center text-sm text-zinc-400 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Ghost GitHub link + bordered npm pill + mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors duration-200 hover:bg-white/[0.05] hover:text-white"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={NPM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/10 bg-[#0c0c10] px-3 py-1 font-mono text-xs font-medium text-zinc-200 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
          >
            <Package className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>npm</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0c0c10] text-zinc-300 transition-colors hover:border-white/20 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile"
          className="border-t border-white/[0.06] bg-[#050507]/95 px-6 py-3 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-10 items-center rounded-md px-2 text-sm text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
