const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const testDir = path.join(__dirname, 'temp_workspace');
if (fs.existsSync(testDir)) fs.rmSync(testDir, { recursive: true, force: true });
fs.mkdirSync(testDir);

const cliPath = path.resolve(__dirname, '../bin/cli.js');

console.log('Running Agent-Bridge v2.0 Tests...');

// 1. Test init
execSync(`node "${cliPath}" init`, { cwd: testDir });
assert(fs.existsSync(path.join(testDir, 'AGENT_RULES.md')), 'AGENT_RULES.md missing');
console.log('[PASS] Test 1: init');

// 2. Test conditional compilation per AI provider
execSync(`node "${cliPath}" sync`, { cwd: testDir });
const claudeContent = fs.readFileSync(path.join(testDir, 'CLAUDE.md'), 'utf8');
const codexContent = fs.readFileSync(path.join(testDir, 'AGENTS.md'), 'utf8');

assert(claudeContent.includes('native MCP filesystem tools'), 'Claude should get Claude-only block');
assert(!claudeContent.includes('multi-file patches'), 'Claude should NOT get Codex-only block');
assert(codexContent.includes('multi-file patches'), 'Codex should get Codex-only block');
assert(!codexContent.includes('native MCP filesystem tools'), 'Codex should NOT get Claude-only block');
console.log('[PASS] Test 2: Smart provider-specific rule compilation');

// 3. Test manual edit protection
fs.writeFileSync(path.join(testDir, 'CLAUDE.md'), 'Manual custom rule', 'utf8');
execSync(`node "${cliPath}" sync`, { cwd: testDir });
assert.strictEqual(fs.readFileSync(path.join(testDir, 'CLAUDE.md'), 'utf8'), 'Manual custom rule', 'Should protect manual edits without --force');
execSync(`node "${cliPath}" sync --force`, { cwd: testDir });
assert(fs.readFileSync(path.join(testDir, 'CLAUDE.md'), 'utf8').includes('AUTO-GENERATED'), 'Should overwrite with --force');
console.log('[PASS] Test 3: Manual edit protection & --force');

// 4. Test import
fs.unlinkSync(path.join(testDir, 'AGENT_RULES.md'));
execSync(`node "${cliPath}" import`, { cwd: testDir });
assert(fs.existsSync(path.join(testDir, 'AGENT_RULES.md')), 'import should recreate AGENT_RULES.md');
console.log('[PASS] Test 4: Reverse import');

// 5. Test doctor command
const docOut = execSync(`node "${cliPath}" doctor`, { cwd: testDir }).toString();
assert(docOut.includes('Agent-Bridge Environment & AI Diagnostics'), 'doctor should run cleanly');
console.log('[PASS] Test 5: Environment doctor');

fs.rmSync(testDir, { recursive: true, force: true });
console.log('\nAll 5 v2.0 tests passed successfully!');