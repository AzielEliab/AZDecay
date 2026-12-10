import { readFileSync, statSync } from 'node:fs';
import { preview } from './src/index.mjs';
try {
  const f=process.argv[2];
  if (!f || !statSync(f).isFile() || statSync(f).size > 65536) throw new Error('bad input file');
  const r=preview(JSON.parse(readFileSync(f,'utf8')));
  console.log(JSON.stringify(r));
  if (!r.ok) process.exitCode=2;
} catch { console.error('Expected a small local JSON file'); process.exitCode=2; }
