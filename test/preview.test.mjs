import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { preview } from '../src/index.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/example.json',import.meta.url),'utf8'));
test('CLI fixture returns an advisory preview', () => {
  const result=JSON.parse(execFileSync(process.execPath,['cli.mjs','fixtures/example.json'],{encoding:'utf8'}));
  assert.equal(result.ok,true); assert.equal(result.mode,'preview');
});
test('rejects extra, missing and wrong-typed fields', () => {
  const key=Object.keys(fixture)[0];
  const missing={...fixture}; delete missing[key];
  for (const v of [null,[],missing,{...fixture,secret:'not accepted'},{...fixture,[key]:null}]) assert.equal(preview(v).reason,'invalid_input');
});
test('invalid_policy',() => assert.deepEqual(preview({...fixture,lastChecked:111}),{ok:false,mode:'preview',reason:'invalid_policy'}));

test('schema agrees with starter on fixture and rejects trailing newline in an identifier', () => {
  const s=JSON.parse(readFileSync(new URL('../schema/input.schema.json',import.meta.url),'utf8'));
  assert.deepEqual(s.required,Object.keys(fixture));
  const key=s.required[0];
  const bad=fixture[key]+String.fromCharCode(10);
  assert.equal(new RegExp(s.properties[key].pattern).test(bad),false);
  assert.equal(preview({...fixture,[key]:bad}).reason,'invalid_input');
});
