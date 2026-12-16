# Agent-Bridge CLI (`@bigborees/agent-bridge-cli`)

**Agent-Bridge** is a lightweight command-line tool designed to unify AI coding assistant instructions and Model Context Protocol (MCP) configurations across multi-agent development workflows. It keeps a single source of truth (`AGENT_RULES.md` and `agent.mcp.json`) synchronized across providers while protecting local manual edits and guarding against configuration drift, policy conflicts, and leaked secrets.

## What's New in `v2.1.1`
- **Automated `drift` & `--strict` Guard Coverage:** Added end-to-end automated tests (`Test 6`) in `test/run-test.js` verifying drift detection, dependency policy conflict checks, secret scanning, and strict-mode exit code `1` on violations.
- **Verified Cross-Command Lifecycle:** Validated `init`, `sync`, `doctor`, `import`, and `drift --strict` across isolated Windows/PowerShell and `npx` environments without regressions.

## Core Capabilities
- **Centralized Rules & Provider Compilation (`init`, `sync`, `import`):** Maintains `AGENT_RULES.md` and compiles tailored instruction files (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.windsurfrules`, `.clinerules`) alongside `.mcp.json`.
- **Manual Edit Protection:** Safeguards hand-edited target files by default during `sync`, requiring explicit `--force` to overwrite.
- **Environment Diagnostics (`doctor`):** Checks Node.js runtime, master configuration files, detected API key environment variables, and installed AI CLIs.
- **Drift, Conflict & Secret Guard (`drift` / `drift --strict`):** Detects drifted target files, conflicting rules, duplicate/invalid MCP entries, and potential secrets, exiting with status code `1` in `--strict` mode when issues are found.

## Quick Start

```bash
npx @bigborees/agent-bridge-cli init
npx @bigborees/agent-bridge-cli sync
npx @bigborees/agent-bridge-cli doctor
npx @bigborees/agent-bridge-cli drift --strict
```

## Testing

```bash
npm test
```
