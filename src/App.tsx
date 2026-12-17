import { useState } from 'react';
import {
  FolderSearch,
  MessageSquareQuote,
  FileLock2,
  XCircle,
  CheckCircle2,
  ScanSearch,
  Palette,
  TerminalSquare,
  PlugZap,
  Github,
  Package,
  GitBranch,
  ArrowRight,
} from 'lucide-react';
import { Navbar, ScopeLockMark, GITHUB_URL, NPM_URL } from './components/Navbar';
import { CopyButton } from './components/CopyButton';
import { HeroTerminal } from './components/HeroTerminal';
import { QuickStartTabs } from './components/QuickStartTabs';

type InstallMode = 'npm' | 'npx';

const INSTALL_COMMANDS: Record<InstallMode, { label: string; cmd: string }> = {
  npm: {
    label: 'npm',
    cmd: 'npm install -g scopelock-mcp',
  },
  npx: {
    label: 'npx',
    cmd: 'npx -p scopelock-mcp scopelock --help',
  },
};

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Scan Repo Context',
    description:
      'Reads your directory tree, dependencies, and existing design tokens automatically.',
    icon: FolderSearch,
    artifact: 'AST • package.json • CSS tokens',
  },
  {
    num: '02',
    title: 'Clarify Intent',
    description:
      'Resolves ambiguities up front with 3–5 targeted questions instead of letting the LLM guess.',
    icon: MessageSquareQuote,
    artifact: 'Targeted spec questions',
  },
  {
    num: '03',
    title: 'Lock the Contract',
    description:
      'Outputs .scopelock-contract.md locking target files, palette tokens, and strict scope boundaries.',
    icon: FileLock2,
    artifact: '.scopelock-contract.md',
  },
];

const AGENT_CLIENTS = ['Antigravity', 'Claude Code', 'Codex', 'Gemini MCP'];

export function App() {
  const [installMode, setInstallMode] = useState<InstallMode>('npm');
  const activeInstall = INSTALL_COMMANDS[installMode];

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f4f4f5]">
      {/* Fixed 48x48 architectural grid + ultra-subtle film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-architectural-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-noise-overlay"
      />

      <Navbar />

      <main id="main-content" className="relative z-10 overflow-x-clip">
        {/* Hero Section */}
        <section className="relative pt-20 pb-24 sm:pt-28 sm:pb-28">
          {/* Soft radial ambient glow behind hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[580px]"
            style={{
              background:
                'radial-gradient(ellipse 60% 40% at 50% -10%, rgba(99, 102, 241, 0.18), rgba(6, 182, 212, 0.08), transparent 70%)',
            }}
          />

          <div className="mx-auto max-w-[1120px] px-6 text-center">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0c0c10]/90 px-3.5 py-1.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] motion-safe:animate-pulse"
                aria-hidden="true"
              />
              <span>Open Source • TypeScript CLI &amp; MCP Server</span>
            </div>

            {/* H1 Headline */}
            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[#f4f4f5] sm:text-6xl">
              Stop AI agents from guessing
              <br />
              <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                and rewriting the wrong code.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
              ScopeLock scans your repository context, asks targeted clarifying questions, and compiles a strict{' '}
              <code className="rounded-md border border-white/10 bg-[#0c0c10] px-1.5 py-0.5 font-mono text-[0.88em] text-cyan-300">
                .scopelock-contract.md
              </code>{' '}
              spec before your AI coding agent touches a single file.
            </p>

            {/* Interactive Command Pill */}
            <div className="mx-auto mt-8 max-w-xl rounded-xl border border-white/10 bg-[#0d0d12] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_40px_-16px_rgba(0,0,0,0.85)]">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                {/* Segmented toggle */}
                <div
                  role="group"
                  aria-label="Install command mode"
                  className="inline-flex shrink-0 self-start rounded-lg border border-white/[0.06] bg-[#050507] p-0.5 sm:self-auto"
                >
                  {(['npm', 'npx'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={installMode === mode}
                      onClick={() => setInstallMode(mode)}
                      className={`min-h-8 rounded-md px-3 font-mono text-xs font-medium transition-colors duration-200 ${
                        installMode === mode
                          ? 'bg-white/[0.09] text-cyan-300'
                          : 'text-[#71717a] hover:text-zinc-200'
                      }`}
                    >
                      {INSTALL_COMMANDS[mode].label}
                    </button>
                  ))}
                </div>

                {/* Monospace command */}
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-2 py-1 sm:px-1.5">
                  <code className="truncate font-mono text-xs text-[#f4f4f5] sm:text-[13px]">
                    <span className="mr-2 select-none text-cyan-400">$</span>
                    {activeInstall.cmd}
                  </code>
                  <CopyButton
                    text={activeInstall.cmd}
                    label="Copy"
                    ariaLabel={`Copy command: ${activeInstall.cmd}`}
                  />
                </div>
              </div>
            </div>

            {/* Compatible agents strip */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px]">
              <span className="font-mono text-[#71717a]">Works natively with</span>
              {AGENT_CLIENTS.map((agent) => (
                <span
                  key={agent}
                  className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-zinc-400"
                >
                  {agent}
                </span>
              ))}
            </div>

            {/* Interactive macOS Terminal Window */}
            <HeroTerminal />
          </div>
        </section>

        <div className="section-divider mx-auto max-w-[1120px]" aria-hidden="true" />

        {/* How It Works (Unified 3-Column Architectural Grid) */}
        <section id="how-it-works" className="py-24 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
                WORKFLOW
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Three steps before a single line of code is written.
              </h2>
            </div>

            <div className="relative mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0e]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
              {/* Top gradient hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
              />

              <div className="grid divide-y divide-white/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">
                {WORKFLOW_STEPS.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.num}
                      className="group relative flex flex-col justify-between p-7 transition-colors duration-200 hover:bg-white/[0.02]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-400/15 to-indigo-400/15 text-cyan-300">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-semibold tracking-wider text-[#71717a]">
                            STEP {step.num}
                          </span>
                        </div>

                        <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#f4f4f5]">
                          {step.num} / {step.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa]">
                          {step.description}
                        </p>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[11px] text-[#71717a]">
                        <span>{step.artifact}</span>
                        {index < WORKFLOW_STEPS.length - 1 ? (
                          <ArrowRight className="hidden h-3.5 w-3.5 text-zinc-600 transition-transform duration-200 group-hover:translate-x-0.5 md:block" aria-hidden="true" />
                        ) : (
                          <span className="text-emerald-400/80">LOCKED</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider mx-auto max-w-[1120px]" aria-hidden="true" />

        {/* Comparison Section (Realistic Diff Drift vs Locked Contract) */}
        <section id="comparison" className="py-24 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
                COMPARISON
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Same prompt. Opposite diffs.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#a1a1aa]">
                Unconstrained agents fill missing requirements with silent assumptions. Locking a contract keeps edits surgical and deterministic.
              </p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {/* Without ScopeLock */}
              <div className="obsidian-card flex flex-col rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                  <div className="flex items-center gap-2.5">
                    <XCircle className="h-5 w-5 text-rose-400" aria-hidden="true" />
                    <h3 className="text-base font-semibold text-[#f4f4f5]">Without ScopeLock</h3>
                  </div>
                  <span className="rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-rose-300">
                    Unbounded Drift
                  </span>
                </div>

                <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#050507] px-4 py-3 font-mono text-xs text-zinc-300">
                  <span className="text-[#71717a]">prompt:</span> &quot;add dark mode&quot;
                </div>

                {/* Noisy unexpected diff stat preview */}
                <div className="mt-4 rounded-xl border border-rose-500/15 bg-[#050507] p-4 font-mono text-[11.5px] leading-relaxed">
                  <div className="mb-2 text-[10px] uppercase tracking-wider text-rose-400/80">
                    git diff --stat (unexpected side effects)
                  </div>
                  <div className="space-y-1 text-zinc-400">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate">src/components/MarketingHero.tsx</span>
                      <span className="shrink-0 text-rose-400">+48 -31</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate">src/components/PricingGrid.tsx</span>
                      <span className="shrink-0 text-rose-400">+29 -18</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate">src/styles/globals.css</span>
                      <span className="shrink-0 text-rose-400">+94 -22</span>
                    </div>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-[#a1a1aa]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/80" aria-hidden="true" />
                    <span>Invents off-brand gray hexes instead of matching your tokens.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/80" aria-hidden="true" />
                    <span>Rewrites unrelated hero and pricing components outside task scope.</span>
                  </li>
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between rounded-xl border border-rose-500/20 bg-rose-950/15 px-4 py-2.5 font-mono text-xs text-rose-300">
                    <span>$ git checkout -- .</span>
                    <span className="text-[11px] text-rose-400/80">manual revert</span>
                  </div>
                </div>
              </div>

              {/* With ScopeLock */}
              <div className="obsidian-card relative flex flex-col rounded-2xl border-cyan-400/25 p-6 shadow-[0_0_60px_-22px_rgba(34,211,238,0.2)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
                />

                <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                    <h3 className="text-base font-semibold text-[#f4f4f5]">With ScopeLock</h3>
                  </div>
                  <span className="rounded-full border border-cyan-400/25 bg-gradient-to-r from-cyan-400/15 to-indigo-400/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                    Contract Locked
                  </span>
                </div>

                <div className="mt-5 rounded-xl border border-cyan-400/20 bg-[#050507] px-4 py-3 font-mono text-xs text-zinc-200">
                  <span className="text-cyan-400">$ scopelock --design</span> &quot;add dark mode&quot;
                </div>

                <pre className="mt-4 overflow-x-auto rounded-xl border border-white/[0.06] bg-[#050507] p-4 font-mono text-[11.5px] leading-relaxed text-zinc-300">
                  <code>{`# .scopelock-contract.md
allowed_files:
  - src/app/layout.tsx
  - src/components/ThemeToggle.tsx
  - src/app/globals.css
locked_files:
  - src/components/MarketingHero.tsx
  - src/components/PricingGrid.tsx
tokens: "Slate & Indigo (#050507 / #6366f1)"
persistence: "localStorage('theme') + pre-paint script"`}</code>
                </pre>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-950/15 px-4 py-2.5 font-mono text-xs text-emerald-300">
                    <span>✓ 3 target files edited, 0 drift</span>
                    <span className="text-[11px] text-emerald-400/80">spec verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider mx-auto max-w-[1120px]" aria-hidden="true" />

        {/* Key Features (2x2 Bento Grid with Embedded Visual Artifacts) */}
        <section id="features" className="py-24 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
                CAPABILITIES
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Built for precision developer workflows.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#a1a1aa]">
                Local-first, lightweight, and built to fit directly into your repository and agent runtime.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {/* Feature 1 */}
              <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-300">
                      <ScanSearch className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-[#71717a]">
                      Context-First
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#f4f4f5]">
                    Repository Context Scanning
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    Understands your codebase structure, frameworks, and conventions before planning changes—eliminating blind guesswork.
                  </p>
                </div>

                {/* Mini visual artifact */}
                <div className="mt-6 flex flex-wrap gap-2 rounded-xl border border-white/[0.06] bg-[#050507] p-3 font-mono text-[11px]">
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 text-zinc-300">package.json</span>
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 text-zinc-300">tsconfig.json</span>
                  <span className="rounded bg-cyan-400/10 px-2 py-0.5 text-cyan-300">Next.js 15</span>
                  <span className="rounded bg-indigo-400/10 px-2 py-0.5 text-indigo-300">Tailwind v4</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                      <Palette className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-[#71717a]">
                      --design
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#f4f4f5]">
                    Design Director Mode (<code className="font-mono text-cyan-300">--design</code>)
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    Scans existing design DNA and compiles a concrete craft spec locking palette tokens, typography, and component boundaries.
                  </p>
                </div>

                {/* Mini Design DNA swatch strip */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#050507] px-3.5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border border-white/20 bg-[#050507]" title="#050507" />
                    <span className="h-4 w-4 rounded-full border border-white/20 bg-[#121217]" title="#121217" />
                    <span className="h-4 w-4 rounded-full bg-cyan-400" title="#22d3ee" />
                    <span className="h-4 w-4 rounded-full bg-indigo-500" title="#6366f1" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">
                    Inter • 1px border • 12px radius
                  </span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-300">
                      <TerminalSquare className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-[#71717a]">
                      scopelock init
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#f4f4f5]">
                    IDE-Native Workflow (<code className="font-mono text-indigo-300">scopelock init</code>)
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    Injects project-scoped instructions for Antigravity, Claude Code, Codex, and Agents so every tool reads the locked contract first.
                  </p>
                </div>

                {/* Mini generated rule files artifact */}
                <div className="mt-6 flex flex-wrap gap-2 rounded-xl border border-white/[0.06] bg-[#050507] p-3 font-mono text-[11px]">
                  <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                    ✓ GEMINI.md
                  </span>
                  <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                    ✓ CLAUDE.md
                  </span>
                  <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                    ✓ AGENTS.md
                  </span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                      <PlugZap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-[#71717a]">
                      CLI + stdio MCP
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#f4f4f5]">
                    Works as CLI or MCP Server
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    Run interactively in the terminal or connect directly via Model Context Protocol—zero vendor lock-in or external cloud calls.
                  </p>
                </div>

                {/* Mini MCP tool pipeline */}
                <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.06] bg-[#050507] p-3 font-mono text-[11px] text-zinc-300">
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 text-cyan-300">analyze_intent()</span>
                  <span className="text-zinc-600">→</span>
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 text-indigo-300">compile_intent()</span>
                  <span className="text-zinc-600">→</span>
                  <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-300">LOCKED</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider mx-auto max-w-[1120px]" aria-hidden="true" />

        {/* Quick Start & MCP Setup */}
        <section id="quick-start" className="py-24 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
                QUICK START
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Run as CLI or attach via MCP.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#a1a1aa]">
                Initialize project rules once, or drop <code className="font-mono text-sm text-zinc-200">scopelock-mcp</code> straight into your agent configuration.
              </p>
            </div>

            <div className="mx-auto mt-12 max-w-3xl">
              <QuickStartTabs />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] bg-[#050507]/90 py-12 backdrop-blur-md">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <ScopeLockMark />
                <span className="text-sm font-bold tracking-tight text-[#f4f4f5]">ScopeLock</span>
                <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                  v1.0.0
                </span>
              </div>

              <p className="inline-flex items-center gap-2 font-mono text-xs text-[#a1a1aa]">
                <GitBranch className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                <span>
                  Coming in v2: Auto-MCP configuration during{' '}
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-zinc-200">init</code> &amp; adaptive memory.
                </span>
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div className="flex items-center gap-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0c0c10] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-white/20 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={NPM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0c0c10] px-3 py-1 font-mono text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-white/20 hover:text-white"
                >
                  <Package className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>npm</span>
                </a>
              </div>

              <p className="text-xs text-[#71717a]">
                Built by <span className="text-zinc-300">Mayanglambam Lanchenba Singh</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
