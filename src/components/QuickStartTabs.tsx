import { useRef, useState } from 'react';
import { Terminal, Braces } from 'lucide-react';
import { CopyButton } from './CopyButton';

type TabId = 'cli' | 'mcp';

const CLI_COMMANDS = [
  {
    id: 'install',
    step: '01',
    comment: '# Install ScopeLock globally',
    cmd: 'npm install -g scopelock-mcp',
  },
  {
    id: 'init',
    step: '02',
    comment: '# Inject project-scoped rules for AI coding agents',
    cmd: 'scopelock init --target all',
  },
  {
    id: 'design',
    step: '03',
    comment: '# Lock a UI & architecture contract before editing code',
    cmd: 'scopelock --design "build a billing settings screen"',
  },
];

const MCP_JSON = `{
  "mcpServers": {
    "scopelock": {
      "command": "npx",
      "args": ["-y", "scopelock-mcp"]
    }
  }
}`;

export function QuickStartTabs() {
  const [activeTab, setActiveTab] = useState<TabId>('cli');
  const cliTabRef = useRef<HTMLButtonElement>(null);
  const mcpTabRef = useRef<HTMLButtonElement>(null);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: TabId) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const next: TabId =
        e.key === 'Home'
          ? 'cli'
          : e.key === 'End'
            ? 'mcp'
            : current === 'cli'
              ? 'mcp'
              : 'cli';
      setActiveTab(next);
      (next === 'cli' ? cliTabRef : mcpTabRef).current?.focus();
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0a0e] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)]">
      {/* Specular top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent"
      />

      {/* Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-white/[0.02] px-5 pt-2">
        <div role="tablist" aria-label="ScopeLock setup mode" className="flex items-center gap-1">
          <button
            ref={cliTabRef}
            id="tab-cli"
            type="button"
            role="tab"
            aria-selected={activeTab === 'cli'}
            tabIndex={activeTab === 'cli' ? 0 : -1}
            onClick={() => setActiveTab('cli')}
            onKeyDown={(e) => handleTabKeyDown(e, 'cli')}
            className={`relative inline-flex min-h-10 items-center gap-2 px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
              activeTab === 'cli'
                ? 'text-cyan-300 after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-cyan-400'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CLI</span>
          </button>

          <button
            ref={mcpTabRef}
            id="tab-mcp"
            type="button"
            role="tab"
            aria-selected={activeTab === 'mcp'}
            tabIndex={activeTab === 'mcp' ? 0 : -1}
            onClick={() => setActiveTab('mcp')}
            onKeyDown={(e) => handleTabKeyDown(e, 'mcp')}
            className={`relative inline-flex min-h-10 items-center gap-2 px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
              activeTab === 'mcp'
                ? 'text-cyan-300 after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-cyan-400'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Braces className="h-3.5 w-3.5" aria-hidden="true" />
            <span>MCP Config</span>
          </button>
        </div>

        <span className="pb-2 font-mono text-[11px] text-[#71717a]">
          {activeTab === 'cli' ? 'Terminal workflow' : 'mcp_config.json / .mcp.json'}
        </span>
      </div>

      {/* CLI Panel */}
      <div role="tabpanel" aria-labelledby="tab-cli" hidden={activeTab !== 'cli'}>
        <div className="divide-y divide-white/[0.06] px-5 py-2 sm:px-6">
          {CLI_COMMANDS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="mt-0.5 rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500">
                  {item.step}
                </span>
                <div className="min-w-0 space-y-1 font-mono text-xs sm:text-[13px]">
                  <div className="text-zinc-500">{item.comment}</div>
                  <div className="overflow-x-auto text-zinc-100">
                    <span className="mr-2 select-none text-cyan-400">$</span>
                    <code>{item.cmd}</code>
                  </div>
                </div>
              </div>
              <div className="shrink-0 self-start sm:self-center">
                <CopyButton
                  text={item.cmd}
                  label="Copy"
                  ariaLabel={`Copy command: ${item.cmd}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MCP Config Panel */}
      <div role="tabpanel" aria-labelledby="tab-mcp" hidden={activeTab !== 'mcp'}>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <p className="text-xs text-[#a1a1aa]">
              Add ScopeLock as a stdio MCP server in Antigravity, Claude Code, Codex, or Gemini MCP:
            </p>
            <CopyButton
              text={MCP_JSON}
              label="Copy"
              ariaLabel="Copy MCP JSON configuration"
            />
          </div>

          <pre className="overflow-x-auto rounded-xl border border-white/[0.07] bg-[#050507] p-4 font-mono text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
            <code>{`{
  `}
              <span className="text-cyan-300">&quot;mcpServers&quot;</span>
              {`: {
    `}
              <span className="text-indigo-300">&quot;scopelock&quot;</span>
              {`: {
      `}
              <span className="text-zinc-400">&quot;command&quot;</span>
              {`: `}
              <span className="text-emerald-300">&quot;npx&quot;</span>
              {`,
      `}
              <span className="text-zinc-400">&quot;args&quot;</span>
              {`: [`}
              <span className="text-emerald-300">&quot;-y&quot;</span>
              {`, `}
              <span className="text-emerald-300">&quot;scopelock-mcp&quot;</span>
              {`]
    }
  }
}`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
