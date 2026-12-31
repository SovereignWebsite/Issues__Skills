// Run with: node --test skill-hash.test.mjs      (Linux, GNU tools)
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const here = (name) => join(import.meta.dirname, name);
// The shell line, exactly as in the description.
const SHELL = String.raw`find . -type f | sed 's|^\./||' | LC_ALL=C sort | tr '\n' '\0' | xargs -0 sha256sum | sha256sum`;

const node = (...args) => spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 20000 });
const run = (folder) => node(here('skill-hash.mjs'), folder);
const shell = (line, cwd) => spawnSync('sh', ['-c', line], { cwd, encoding: 'utf8', timeout: 20000 }).stdout.slice(0, 64);
const sha = (data) => createHash('sha256').update(data).digest('hex');

// Accepted: exit 0, nothing on stderr, and the last line is the hash of the lines before it.
function accepted(folder) {
  const { status, stdout, stderr } = run(folder);
  assert.deepEqual([status, stderr], [0, '']);
  const cut = stdout.lastIndexOf('skill-hash/1 ');
  const manifest = stdout.slice(0, cut);
  assert.equal(stdout.slice(cut), `skill-hash/1 ${sha(manifest)}\n`);
  return { hash: sha(manifest), paths: manifest.split('\n').slice(0, -1).map((l) => l.slice(66)), manifest };
}
function refused(folder, reason) {
  const { status, stdout, stderr } = run(folder);
  assert.deepEqual([status, stdout], [1, '']);
  assert.match(stderr, reason);
  return stderr;
}

let tmp, base, cases;
before(() => {
  tmp = fs.mkdtempSync(join(tmpdir(), 'skill-hash-test-'));
  base = join(tmp, 'cases');
  const made = node(here('make-cases.mjs'), base);
  assert.equal(made.status, 0, made.stderr);
  cases = JSON.parse(made.stdout);
});
after(() => fs.rmSync(tmp, { recursive: true, force: true }));
const folder = (name, files = {}) => {
  const root = join(tmp, name);
  fs.mkdirSync(root);
  for (const [path, data] of Object.entries(files)) {
    fs.mkdirSync(join(root, path, '..'), { recursive: true });
    fs.writeFileSync(`${root}/${path}`, data);
  }
  return root;
};

describe('cases from make-cases.mjs', () => {
  test('there are at least 24, and a directory that exists is refused', () => {
    assert.ok(cases.length >= 24);
    const again = node(here('make-cases.mjs'), base);
    assert.deepEqual([again.status, again.stdout], [1, '']);
  });
  test('"hash" cases: accepted, and the same hash as the shell line', async (t) => {
    for (const c of cases.filter((c) => c.expected === 'hash')) await t.test(c.name, () => {
      const { hash } = accepted(join(base, c.name));
      assert.equal(shell(SHELL, join(base, c.name)), hash);
    });
  });
  const reasons = {
    'link-': /^refused: link: /, 'empty-folder': /^refused: empty folder: /, 'capitals-': /^refused: names differ only in capitals: /,
    '': /^refused: character not allowed in name: /,
  };
  test('"refuse" cases: refused, each for its own reason', async (t) => {
    for (const c of cases.filter((c) => c.expected === 'refuse')) await t.test(c.name, () => {
      refused(join(base, c.name), reasons[Object.keys(reasons).find((k) => c.name.startsWith(k))]);
    });
  });
  test('"not clear" cases: what we chose', () => {
    const chosen = {
      'empty-skill': (f) => refused(f, /empty folder: the skill folder itself/),
      'named-pipe': (f) => refused(f, /not a file or a folder: "pipe"/),
      'capitals-other-folders': accepted,
      'git-empty-folder': (f) => refused(f, /empty folder: ".git\/refs\/tags"/),
    };
    assert.deepEqual(cases.filter((c) => c.expected === 'not clear').map((c) => c.name), Object.keys(chosen));
    for (const [name, check] of Object.entries(chosen)) check(join(base, name));
  });
});

describe('details', () => {
  test('the manifest, byte for byte', () => {
    // SHA-256 of "abc" and of nothing: well-known values.
    const { manifest } = accepted(folder('known', { 'b/x y': 'abc', a: '' }));
    assert.equal(manifest, 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855  a\n'
      + 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad  b/x y\n');
  });
  test('sort order', () => {
    assert.deepEqual(accepted(join(base, 'sort-capitals')).paths, ['0', 'B2', 'Z', '_', 'a', 'b']);
    assert.deepEqual(accepted(join(base, 'sort-separator')).paths, ['a b', 'a-b', 'a.b', 'a/b', 'a0b']);
    assert.deepEqual(accepted(join(base, 'sort-prefix')).paths, ['ab', 'ab.c', 'ab10', 'ab9', 'abc']);
  });
  test('every byte that a name can have: only the listed ones pass', () => {
    const good = folder('bytes-good'), bad = folder('bytes-bad'), expected = [];
    for (let b = 1; b < 256; b++) {
      if (b === 0x2f) continue; // the slash cannot be in a name
      const hex = b.toString(16).padStart(2, '0');
      const ok = /[A-Za-z0-9 ._\-+@=,()]/.test(String.fromCharCode(b));
      fs.writeFileSync(Buffer.concat([Buffer.from(`${ok ? good : bad}/${hex}-`), Buffer.from([b])]), '');
      if (!ok) expected.push(hex);
    }
    assert.equal(accepted(good).paths.length, 72);
    const lines = refused(bad, /./).trimEnd().split('\n');
    assert.deepEqual(lines.map((l) => l.match(/^refused: character not allowed in name: "(..)-/)[1]), expected);
  });
  test('the skill folder itself: last slash, dates, its name, link, file, missing', () => {
    const root = folder('Caf\u00e9: x', { a: '1' });
    const { hash } = accepted(root);
    assert.equal(accepted(`${root}//`).hash, hash);
    fs.chmodSync(join(root, 'a'), 0o755);
    fs.utimesSync(join(root, 'a'), 1, 1);
    assert.equal(accepted(root).hash, hash);
    fs.symlinkSync(root, join(tmp, 'link'));
    refused(join(tmp, 'link'), /itself is a link/);
    refused(join(tmp, 'link/'), /itself is a link/);
    refused(join(root, 'a'), /not a folder/);
    refused(join(tmp, 'missing'), /no such folder/);
    assert.equal(node(here('skill-hash.mjs')).status, 1);
  });
  test('all reasons are given, and a name cannot write control codes', () => {
    const root = folder('many', { 'x\x1b[31m': '', A: '', a: '' });
    fs.symlinkSync('/', join(root, 'up'));
    assert.equal(refused(root, /\\x1b\[31m/).split('\n').length, 4);
  });
  test('a file larger than one read, and a run writes nothing', () => {
    const root = folder('large', { big: Buffer.alloc(3_000_001, 'skill') });
    assert.equal(accepted(root).hash, shell(SHELL, root));
    assert.deepEqual(fs.readdirSync(root), ['big']);
  });
  test('60 random folders: the same hash as the shell line', () => {
    let seed = 7;
    const pick = (n) => (seed = (seed * 48271) % 2147483647) % n;
    const letters = 'abXY09 ._-+@=,()';
    const name = () => 'abcdefgh'[pick(8)] + Array.from({ length: pick(4) }, () => letters[pick(16)]).join('');
    for (let i = 0; i < 60; i++) {
      const files = {}, used = new Map(); // small letters -> path, so that no two differ only in capitals
      for (let j = 0; j < 25; j++) {
        const parts = Array.from({ length: 1 + pick(3) }, name);
        const all = parts.map((_, k) => parts.slice(0, k + 1).join('/'));
        const free = all.every((p, k) => {
          const old = used.get(p.toLowerCase());
          return !old || (k < all.length - 1 && old === `${p}/`);
        });
        if (!free) continue;
        all.forEach((p, k) => used.set(p.toLowerCase(), k < all.length - 1 ? `${p}/` : p));
        files[all.at(-1)] = String(pick(1000));
      }
      const root = folder(`random-${i}`, files);
      const { hash, paths } = accepted(root);
      assert.equal(paths.length, Object.keys(files).length);
      assert.equal(shell(SHELL, root), hash);
    }
  });
});
