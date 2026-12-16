# Agent-Bridge CLI

[![Tests](https://github.com/armiaehab2000-ctrl/agent-bridge/actions/workflows/test.yml/badge.svg)](https://github.com/armiaehab2000-ctrl/agent-bridge/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE) [![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-green.svg)](https://nodejs.org/)

**Agent-Bridge** is a zero-dependency Node.js CLI tool that compiles a single master rule file (`AGENT_RULES.md`) and MCP configuration (`agent.mcp.json`) into provider-tailored configurations for **Claude Code**, **OpenAI Codex**, **Google Gemini CLI**, **Cursor**, **Windsurf**, **Cline**, and **Ollama**.

## Key Features

- **Single Source of Truth:** Write project rules once in `AGENT_RULES.md` and sync to `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.windsurfrules`, and `.clinerules`.
- **Universal MCP Sync:** Define MCP servers once in `agent.mcp.json` and generate a clean `.mcp.json`.
- **Provider-Specific Rule Compilation:** Use conditional blocks (`<!-- @only: claude --> ... <!-- @end -->`) so each AI assistant receives only the instructions meant for it.
- **Reverse Rule Import (`import`):** Import existing `CLAUDE.md`, `AGENTS.md`, or `.cursorrules` into `AGENT_RULES.md` in one command.
- **Manual Edit Protection:** Automatically skips manually edited files unless `--force` is passed.
- **Environment Diagnostics (`doctor`):** Verify Node.js, master configs, API key environment variables, and installed AI CLIs (`claude`, `codex`, `gemini`, `ollama`).
- **Zero Dependencies:** Fast, lightweight, and secure—built purely on native Node.js modules.

## Installation

```bash
git clone https://github.com/armiaehab2000-ctrl/agent-bridge.git
cd agent-bridge
npm link
```

## Commands

- `agent-bridge init` — Create `AGENT_RULES.md` and `agent.mcp.json`
- `agent-bridge import` — Import existing `CLAUDE.md` / `AGENTS.md` / `.cursorrules`
- `agent-bridge sync [--force]` — Compile and sync tailored rules across all AI tools
- `agent-bridge doctor` — Diagnose API keys, MCP setup, and installed AI CLIs

## Conditional Compilation Example

```markdown
# Universal Project Rules
- Write clean, modular, and well-tested code.

<!-- @only: claude -->
- Prefer native MCP filesystem tools when inspecting files.
<!-- @end -->

<!-- @only: codex -->
- Run test suites after applying multi-file patches.
<!-- @end -->

<!-- @only: gemini -->
- Outline architectural changes before modifying core modules.
<!-- @end -->
```

## Running Tests

```bash
npm test
```

## License

MIT © [Bigborees](https://github.com/armiaehab2000-ctrl)

## Drift & Rule Guard (`v2.1.0`)

Validate rule alignment across synced files, detect conflicting policy directives, and scan for exposed secrets before AI deployment:

```bash
agent-bridge drift
agent-bridge drift --strict
```

- **Rule drift check:** Compares target rule files against `AGENT_RULES.md` and checks MCP config consistency.
- **Conflict detection:** Flags contradictory directives (such as conflicting dependency or file-edit policies).
- **Secret scanning:** Detects hardcoded keys or high-entropy secret assignments, returning exit code `1` when issues or secrets are found in `--strict` mode.
