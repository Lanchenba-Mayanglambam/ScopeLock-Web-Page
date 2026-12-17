<!-- scopelock:start -->
## ScopeLock Workflow

MANDATORY: Always run analyze_intent → compile_intent on the scopelock MCP server before writing or editing any code.
1. Call `analyze_intent` on the `scopelock` MCP server with `rawPrompt` and `repoPath`.
2. Resolve any returned clarifying questions with the user (or use smart defaults when instructed).
3. Call `compile_intent` on the `scopelock` MCP server to generate an IntentContract (`.scopelock-contract.md`) before coding.
4. Stay strictly within the contract's `Allowed Files`, `Locked Files`, `Decisions`, and `Acceptance Criteria`.
<!-- scopelock:end -->
