#!/usr/bin/env node
// The specification's own checker, for app developers and for this repository's `check` workflow. It needs
// Node 20 or later and one dependency (@cfworker/json-schema); it does not need the reference app.
//
//   node tools/check/vrmxa-spec.mjs validate <file.vrmxa|file.vrmxw|file.vrmxi|file.vrmxs|doc.json>…   container, schemas, references, item models
//   node tools/check/vrmxa-spec.mjs fixtures [--dir <fixtures>]                  every fixture behaves as fixtures/expected.json says
//                                                                                 (fixtures-vrmxi/ for the game items: --dir fixtures-vrmxi;
//                                                                                 fixtures-vrmxs/ for the scenes)
//   node tools/check/vrmxa-spec.mjs schemas                                      the schemas load, and the published data files pass them
//   node tools/check/vrmxa-spec.mjs kit                                          the conformance kit is well formed: each case's inputs
//                                                                                 exist, its summary is known, its expected results are there
//   node tools/check/vrmxa-spec.mjs conformance <their-output-dir> [--kit <conformance>] [--only id,id]
//                                                                                 compare an app's output with the conformance kit (only those cases)
// Options: --json (one JSON object on stdout). Exit codes: 0 passed, 1 failed, 2 bad usage or unreadable.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createChecker, specBinds } from './lib/check.js';
import { createSchemaChecker, FORMAT_SCHEMAS } from './lib/validate.js';
import { runConformance, SUMMARY_KINDS } from './lib/conformance.js';
import { createGameItemChecker, VRMXI_SCHEMA } from './lib/vrmxi.js';
import { createSceneChecker } from './lib/vrmxs.js';

const here = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(here, '..', '..');
const args = process.argv.slice(2);
const asJson = args.includes('--json');
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && ['--dir', '--kit', '--only'].includes(args[i - 1])));
const [command, ...rest] = positional;

const read = (p) => new Uint8Array(readFileSync(p));
const schemas = Object.fromEntries(readdirSync(join(REPO, 'schemas')).filter((f) => f.endsWith('.schema.json')).map((f) => [f, JSON.parse(readFileSync(join(REPO, 'schemas', f), 'utf8'))]));
const bases = JSON.parse(readFileSync(join(REPO, 'assets/spec/bases.json'), 'utf8')).bases;
const specPath = join(REPO, 'assets/spec/spec.vrm');
const specBytes = existsSync(specPath) ? read(specPath) : null;
const isPointer = specBytes && specBytes.length < 1024 && new TextDecoder().decode(specBytes).startsWith('version https://git-lfs');
const binds = specBytes && !isPointer ? specBinds(specBytes) : null;
const checker = createChecker({ schemas, bases, specBinds: binds });
const gameItems = createGameItemChecker({ schemas, itemChecker: checker });
// A .vrmxi (VRMX-I §13) by its name or its first entry; a .vrmxw through check.js and then its world form (VRMX-W §13);
// anything else goes to the VRMX-A and VRMX-W checker.
// a scene (VRMX-S §12) in its container or as a project's document, by its name or its first entry.
const checkAny = (bytes, name) => {
  if (name.endsWith('.vrmxs') || (!/\.vrmx[awi]$/.test(name) && new TextDecoder().decode(bytes.subarray(30, 40)) === 'vrmxs.json')) return checkScene(bytes, name);
  const first = bytes.length > 38 ? new TextDecoder().decode(bytes.subarray(30, 40)) : '';
  const isGameItem = name.endsWith('.vrmxi') || (!/\.vrmx[aw]$/.test(name) && first === 'vrmxi.json');
  if (isGameItem) return gameItems.checkGameItem(bytes);
  const isWearable = name.endsWith('.vrmxw') || (!/\.vrmxa$/.test(name) && first === 'vrmxw.json');
  return isWearable && first === 'vrmxw.json' ? gameItems.checkWearable(bytes) : checker.checkFile(bytes, { name });
};

const scenes = createSceneChecker({ schemas, checkInside: checkAny });
function checkScene(bytes, name) {
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) return scenes.checkScene(bytes);
  try { return scenes.checkDocument(JSON.parse(new TextDecoder().decode(bytes))); } catch (e) { return [{ severity: 'error', code: 'doc.json', where: name, rule: 'a scene is a container (a ZIP) or a JSON document', section: 'VRMX-S §2', message: e.message }]; }
}

const line = (p) => `  ${p.severity.padEnd(7)} ${p.code.padEnd(26)} ${p.where}\n          ${p.message}${p.section ? `\n          rule: ${p.rule} (${p.section})` : ''}`;
const out = (obj, text) => { process.stdout.write(asJson ? `${JSON.stringify(obj, null, 2)}\n` : `${text}\n`); };
const fail = (code, msg) => { process.stderr.write(`${msg}\n`); process.exit(code); };

function checkPath(path) {
  const bytes = read(path);
  if (path.endsWith('.json')) {
    let doc;
    try { doc = JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { return [{ severity: 'error', code: 'doc.json', where: path, rule: 'a document is JSON', section: 'VRMXA §2 rule 3', message: e.message }]; }
    if (doc?.format === 'vrmxi') return checker.schemaChecker.check(doc, VRMXI_SCHEMA, { where: basename(path) }).map((p) => (p.code === 'schema' ? { ...p, code: 'schema.vrmxi' } : p));
    if (doc?.format === 'vrmxs') return scenes.checkDocument(doc, { where: basename(path) });
    const file = checker.schemaChecker.schemaForFormat(doc);
    if (!file) return [{ severity: 'error', code: 'doc.format', where: path, rule: 'a document says its format', section: 'VRMXA §2 rule 3', message: `format "${doc?.format}" is not one this checker has a schema for (${Object.keys(FORMAT_SCHEMAS).join(', ')})` }];
    return checker.schemaChecker.check(doc, file, { where: basename(path) });
  }
  return checkAny(bytes, path);
}

if (command === 'validate') {
  if (!rest.length) fail(2, 'validate needs at least one file');
  const results = rest.map((p) => ({ file: p, problems: checkPath(p) }));
  const ok = results.every((r) => !r.problems.some((p) => p.severity === 'error'));
  out({ ok, results, specVrm: !!binds }, results.map((r) => {
    const e = r.problems.filter((p) => p.severity === 'error').length, w = r.problems.filter((p) => p.severity === 'warning').length;
    return `${r.file}: ${e ? 'FAILS' : 'passes'} (${e} error${e === 1 ? '' : 's'}, ${w} warning${w === 1 ? '' : 's'})${r.problems.length ? `\n${r.problems.map(line).join('\n')}` : ''}`;
  }).join('\n') + (binds ? '' : '\n(spec.vrm is not here, so items were not checked against Spec\'s bind matrices)'));
  process.exit(ok ? 0 : 1);
}

if (command === 'fixtures') {
  const dir = opt('--dir') || join(REPO, 'fixtures');
  const expected = JSON.parse(readFileSync(join(dir, 'expected.json'), 'utf8'));
  const rows = [];
  for (const [file, v] of Object.entries(expected.valid)) {
    const P = checkAny(read(join(dir, file)), file);
    const bad = P.filter((p) => p.severity === 'error' || p.severity === 'warning');
    rows.push({ file, kind: 'valid', ok: bad.length === 0, problems: bad, covers: v.covers });
  }
  for (const [file, v] of Object.entries(expected.invalid)) {
    const P = checkAny(read(join(dir, file)), file);
    const got = [...new Set(P.filter((p) => p.severity === 'error').map((p) => p.code))].sort();
    const want = [...new Set(v.spec)].sort();
    const ok = got.length === want.length && got.every((c, i) => c === want[i]);
    rows.push({ file, kind: 'invalid', ok, expected: want, got, rule: v.rule, section: v.section, needs: v.needs || null, problems: P.filter((p) => p.severity === 'error') });
  }
  const ok = rows.every((r) => r.ok);
  if (!binds) rows.push({ note: 'spec.vrm is not here (fetch it with Git LFS): the bind check did not run' });
  out({ ok, rows }, rows.filter((r) => r.file).map((r) => {
    if (r.kind === 'valid') return `${r.ok ? 'ok  ' : 'FAIL'} ${r.file}: passes with nothing to report${r.ok ? '' : `\n${r.problems.map(line).join('\n')}`}`;
    if (r.needs && !r.expected.length) return `${r.ok ? 'ok  ' : 'FAIL'} ${r.file}: ${r.rule} (${r.section}): needs ${r.needs}, which this checker does not open; ${r.ok ? 'nothing else is wrong with it' : `it reports ${r.got.join(', ')}`}`;
    return `${r.ok ? 'ok  ' : 'FAIL'} ${r.file}: fails for "${r.rule}" (${r.section})${r.ok ? ` — ${r.got.join(', ')}` : `\n       expected ${r.expected.join(', ')}, got ${r.got.join(', ') || 'nothing'}\n${r.problems.map(line).join('\n')}`}`;
  }).join('\n') + `\n${rows.filter((r) => r.file && r.ok).length} of ${rows.filter((r) => r.file).length} fixtures behave as expected.json says${binds ? '' : ' (no spec.vrm: the bind check did not run)'}`);
  process.exit(ok ? 0 : 1);
}

if (command === 'schemas') {
  const S = createSchemaChecker(schemas);
  const rows = [];
  for (const f of Object.keys(schemas)) {
    try { S.check({}, f); rows.push({ file: f, ok: true }); } catch (e) { rows.push({ file: f, ok: false, error: e.message }); }
  }
  for (const [file, schema] of [['assets/spec/bases.json', 'vrmxa-bases.schema.json'], ['assets/spec/spec.measurements.json', 'vrm-body-measurements.schema.json'],
    ['assets/spec/figures.json', 'vrmxa-figures.schema.json'], ['assets/spec/spec-f.measurements.json', 'vrm-body-measurements.schema.json'], ['assets/spec/spec-m.measurements.json', 'vrm-body-measurements.schema.json']]) {
    const P = S.check(JSON.parse(readFileSync(join(REPO, file), 'utf8')), schema, { where: file });
    rows.push({ file, ok: !P.length, problems: P });
  }
  const ok = rows.every((r) => r.ok);
  out({ ok, rows }, rows.map((r) => `${r.ok ? 'ok  ' : 'FAIL'} ${r.file}${r.error ? `: ${r.error}` : ''}${r.problems?.length ? `\n${r.problems.map(line).join('\n')}` : ''}`).join('\n'));
  process.exit(ok ? 0 : 1);
}

if (command === 'kit') {
  const kit = opt('--kit') || join(REPO, 'conformance');
  const K = JSON.parse(readFileSync(join(kit, 'cases.json'), 'utf8'));
  const rows = [];
  const ids = new Set();
  for (const c of K.cases) {
    const problems = [];
    if (!c.id || ids.has(c.id)) problems.push('an id of its own');
    ids.add(c.id);
    for (const k of ['title', 'sections', 'operation', 'summary']) if (!c[k]) problems.push(`no ${k}`);
    if (!SUMMARY_KINDS.includes(c.summary)) problems.push(`summary "${c.summary}" is not one of ${SUMMARY_KINDS.join(', ')}`);
    if (!(c.outputs?.length || c.bodies?.length)) problems.push('no outputs');
    for (const v of Object.values(c.inputs || {})) {
      const m = /^((?:fixtures|assets|conformance)\/[^#\s;()]+)/.exec(v);
      if (m && !existsSync(join(REPO, m[1]))) problems.push(`input ${m[1]} is missing`);
    }
    const exp = join(kit, 'expected', `${c.id}.json`);
    if (!existsSync(exp)) problems.push('no expected results');
    else { try { JSON.parse(readFileSync(exp, 'utf8')); } catch (e) { problems.push(`expected results are not JSON (${e.message})`); } }
    rows.push({ id: c.id, ok: !problems.length, problems });
  }
  const ok = rows.every((r) => r.ok);
  out({ ok, rows }, `${rows.map((r) => `${r.ok ? 'ok  ' : 'FAIL'} ${r.id}${r.problems.length ? `: ${r.problems.join('; ')}` : ''}`).join('\n')}\n${rows.filter((r) => r.ok).length} of ${rows.length} cases are well formed`);
  process.exit(ok ? 0 : 1);
}

if (command === 'conformance') {
  if (!rest[0]) fail(2, 'conformance needs the folder holding your app\'s output, one subfolder per case');
  const kit = opt('--kit') || join(REPO, 'conformance');
  let r;
  try { r = await runConformance({ kit, outputDir: rest[0], checker, only: opt('--only') ? opt('--only').split(',') : null }); } catch (e) { fail(2, e.message); }
  out(r, r.text);
  process.exit(r.ok ? 0 : 1);
}

fail(2, `usage: vrmxa-spec validate <file.vrmxa|.vrmxw|.vrmxi|.vrmxs|.json>… | fixtures [--dir <folder>] | schemas | kit | conformance <their-output-dir> [--kit <folder>] [--only id,id]   [--json]`);
