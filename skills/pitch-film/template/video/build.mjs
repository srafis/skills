// Concatenate the engine into one module. Validate before replacing the last working build.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(root, 'src');
const parts = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
const source = parts.map(f => `// ===== ${f} =====\n${fs.readFileSync(path.join(dir, f), 'utf8')}`).join('\n');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'pitch-build-'));
try {
  const file = path.join(temp, 'main.mjs');
  fs.writeFileSync(file, source);
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr || 'Syntax check failed');
  fs.writeFileSync(path.join(root, 'main.js'), source);
  console.log('Built and syntax-checked:', parts.join(' '));
} finally { fs.rmSync(temp, { recursive: true, force: true }); }
