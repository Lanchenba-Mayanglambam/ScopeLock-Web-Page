import { useEffect, useState } from 'react';
import { RotateCcw, Pause, Play, Lock, CheckCircle2, Sparkles } from 'lucide-react';

const FULL_COMMAND = 'scopelock --design "add dark mode"';

/**
 * Continuous-loop interactive TUI terminal.
 * Starts near the locked-spec reveal (tick 92) so first paint is visually rich,
 * holds for ~3.8s, then loops continuously from typing the command through all 3 phases.
 */
export function HeroTerminal() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [tick, setTick] = useState(92);

  const TOTAL_TICKS = 148;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    const id = window.setInterval(() => {
      setTick((prev) => (prev + 1) % TOTAL_TICKS);
    }, 70);

    return () => window.clearInterval(id);
  }, [prefersReducedMotion, isPaused]);

  const effectiveTick = prefersReducedMotion ? TOTAL_TICKS - 1 : tick;

  const typedLength = Math.min(Math.floor(effectiveTick * 1.6), FULL_COMMAND.length);
  const isTyping = typedLength < FULL_COMMAND.length;
  const showScanStart = effectiveTick >= 26;
  const showScanDetails = effectiveTick >= 33;
  const showQuestionsHeader = effectiveTick >= 42;
  const qCount = effectiveTick >= 64 ? 3 : effectiveTick >= 55 ? 2 : effectiveTick >= 47 ? 1 : 0;
  const showCompiling = effectiveTick >= 74;
  const showCreated = effectiveTick >= 84;
  const showReady = effectiveTick >= 92;

  const activePhase = showCreated ? 3 : showQuestionsHeader ? 2 : showScanStart ? 1 : 0;

  const handleReplay = () => {
    setIsPaused(false);
    setTick(0);
  };

  const renderCommand = () => {
    const slice = FULL_COMMAND.slice(0, typedLength);
    const cmdPart = slice.slice(0, 10);
    const flagPart = slice.slice(10, 19);
    const promptPart = slice.slice(19);

    return (
      <>
        <span className="text-zinc-100">{cmdPart}</span>
        {flagPart ? <span className="text-indigo-300">{flagPart}</span> : null}
        {promptPart ? <span className="text-cyan-300">{promptPart}</span> : null}
      </>
    );
  };

  return (
    <div className="relative mx-auto mt-14 max-w-3xl">
      {/* Ambient indigo/cyan spotlight behind the terminal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -top-8 -bottom-6 -z-10 rounded-[36px] opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 35%, rgba(99, 102, 241, 0.22), rgba(6, 182, 212, 0.10) 55%, transparent 80%)',
        }}
      />

      {/* Outer obsidian terminal frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0a0a0e] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.03)]">
        {/* Top specular hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/55 to-transparent"
        />

        {/* macOS Window Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]/90 ring-1 ring-black/30" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]/90 ring-1 ring-black/30" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]/90 ring-1 ring-black/30" />
          </div>

          <div className="font-mono text-xs text-zinc-400">
            Terminal — scopelock
          </div>

          <div className="flex items-center gap-1.5">
            {!prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play terminal loop' : 'Pause terminal loop'}
                className="inline-flex min-h-7 items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                )}
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-7 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* Live pipeline step status strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.05] bg-[#0d0d13] px-5 py-2 font-mono text-[11px]">
          <div className="flex items-center gap-2 text-zinc-500">
            <span className="text-cyan-400">scopelock</span>
            <span>v1.0.0</span>
          </div>
          <div className="flex items-center gap-3">
            {[
              { id: 1, label: '01 Scan' },
              { id: 2, label: '02 Clarify' },
              { id: 3, label: '03 Lock' },
            ].map((step) => {
              const isDone = activePhase > step.id || (step.id === 3 && showCreated);
              const isCurrent = activePhase === step.id && !isDone;
              return (
                <span
                  key={step.id}
                  className={`inline-flex items-center gap-1.5 transition-colors duration-200 ${
                    isDone
                      ? 'text-emerald-400'
                      : isCurrent
                        ? 'text-cyan-300'
                        : 'text-zinc-600'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isDone
                        ? 'bg-emerald-400'
                        : isCurrent
                          ? 'bg-cyan-400 motion-safe:animate-pulse'
                          : 'bg-zinc-700'
                    }`}
                    aria-hidden="true"
                  />
                  {step.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Terminal Body: fixed min-height ensures zero layout shift during loop */}
        <div className="min-h-[344px] overflow-x-auto p-5 text-left font-mono text-[13px] leading-relaxed sm:min-h-[332px] sm:p-6">
          {/* Command line */}
          <div className="flex items-center gap-2">
            <span className="select-none text-cyan-400">$</span>
            <span>
              {renderCommand()}
              {isTyping || !showScanStart ? (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4 w-2 translate-y-[2px] bg-cyan-400 animate-cursor"
                />
              ) : null}
            </span>
          </div>

          {/* TUI Step 1: Scanning Repository Context */}
          {showScanStart ? (
            <div className="mt-4 border-l border-white/10 pl-3.5">
              <div className="flex flex-wrap items-center gap-2 text-zinc-200">
                <span className="text-cyan-400">◆</span>
                <span className="font-medium">Scanning repository context…</span>
                {showScanDetails ? (
                  <span className="text-zinc-400">
                    Found{' '}
                    <span className="text-zinc-100">Next.js 15</span>,{' '}
                    <span className="text-zinc-100">Tailwind CSS</span>,{' '}
                    <span className="text-zinc-100">TypeScript</span>
                  </span>
                ) : null}
              </div>
              {showScanDetails ? (
                <div className="mt-1 text-xs text-zinc-500">
                  tokens: <span className="text-zinc-400">app/globals.css</span> • targets:{' '}
                  <span className="text-zinc-400">layout.tsx, Header.tsx</span>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* TUI Step 2: 3 Clarifying Questions */}
          {showQuestionsHeader ? (
            <div className="mt-4 border-l border-indigo-400/35 pl-3.5">
              <div className="flex items-center gap-2 text-indigo-200">
                <span className="text-indigo-400">◆</span>
                <span className="font-medium">3 Clarifying Questions</span>
              </div>
              <div className="mt-2 space-y-1.5 text-[12.5px]">
                <div className={`transition-opacity duration-200 ${qCount >= 1 ? 'opacity-100' : 'opacity-0'}`}>
                  <span className="text-zinc-400">? Use system preference or manual toggle?</span>{' '}
                  <span className="text-zinc-600">→</span>{' '}
                  <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 text-cyan-300">Manual Toggle</span>
                </div>
                <div className={`transition-opacity duration-200 ${qCount >= 2 ? 'opacity-100' : 'opacity-0'}`}>
                  <span className="text-zinc-400">? Default theme palette?</span>{' '}
                  <span className="text-zinc-600">→</span>{' '}
                  <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 text-cyan-300">Slate &amp; Indigo</span>
                </div>
                <div className={`transition-opacity duration-200 ${qCount >= 3 ? 'opacity-100' : 'opacity-0'}`}>
                  <span className="text-zinc-400">? Persist state in localStorage?</span>{' '}
                  <span className="text-zinc-600">→</span>{' '}
                  <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 text-cyan-300">Yes</span>
                </div>
              </div>
            </div>
          ) : null}

          {/* TUI Step 3: Compiling + Locked Contract Box */}
          {showCompiling ? (
            <div className="mt-4 space-y-2.5">
              {!showCreated ? (
                <div className="flex items-center gap-2 text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Compiling ScopeLock Contract…</span>
                </div>
              ) : (
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span className="font-semibold">Created .scopelock-contract.md</span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-300">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      LOCKED SPEC
                    </span>
                  </div>

                  {showReady ? (
                    <div className="mt-2 flex items-center gap-2 border-t border-emerald-500/15 pt-2 text-xs text-zinc-300">
                      <span className="text-cyan-400">▸</span>
                      <span>Ready for Antigravity, Claude Code, Codex, and Gemini MCP.</span>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
