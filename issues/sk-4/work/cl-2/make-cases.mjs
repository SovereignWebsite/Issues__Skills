// Makes made-up skill folders, one for each case, and prints cases.json on stdout.
// Use: node make-cases.mjs <new directory> > cases.json      (Linux; needs mkfifo)
import { execFileSync } from 'node:child_process';
import * as fs from 'node:fs';

// The sentences of the description that the cases rest on.
const TAKE = 'Take every file in the folder of the skill, hidden ones too.';
const REFUSED = 'Refused are links, empty folders, two names that differ only in capitals, and names with other characters than these: A to Z, a to z, 0 to 9, space, and `. _ - + @ = , ( )`, with `/` between folders.';
const SORT = 'Sort the paths by their bytes.';
const LINE = 'Write one line for each file: its SHA-256 in small letters, two spaces, the path, a line feed.';
const CLONE = 'A Mac may have added a `.DS_Store`, or a clone has its `.git` folder: every file counts.';

const link = (target) => ({ linkTo: target });
const DIR = { dir: true }, PIPE = { pipe: true };
const MD = ['SKILL.md', '# Made-up skill\n'];

// name, expected, sentence, entries [path, content], note
const cases = [
  ['plain', 'hash', LINE, [MD]],
  ['hidden-file', 'hash', TAKE, [MD, ['.hidden', 'h\n']]],
  ['hidden-folder', 'hash', TAKE, [MD, ['.config/.deep/x.txt', 'h\n']]],
  ['spaces', 'hash', REFUSED, [MD, ['my file.txt', 'a\n'], ['my folder/two  spaces.txt', 'b\n']]],
  ['spaces-at-ends', 'hash', REFUSED, [MD, [' lead', 'a\n'], ['trail ', 'b\n'], ['d/ ', 'only a space\n'], [' f /x', 'c\n']]],
  ['sort-capitals', 'hash', SORT, [['a', '1'], ['Z', '2'], ['b', '3'], ['B2', '4'], ['_', '5'], ['0', '6']]],
  ['sort-separator', 'hash', SORT, [['a/b', '1'], ['a-b', '2'], ['a.b', '3'], ['a b', '4'], ['a0b', '5'], ['a', DIR]]],
  ['sort-prefix', 'hash', SORT, [['ab', '1'], ['ab.c', '2'], ['abc', '3'], ['ab10', '4'], ['ab9', '5']]],
  ['empty-file', 'hash', TAKE, [MD, ['empty.txt', '']]],
  ['binary-file', 'hash', LINE, [MD, ['all.bin', Buffer.from(Array.from({ length: 256 }, (_, i) => i))]]],
  ['crlf', 'hash', LINE, [['SKILL.md', 'one\r\ntwo\r\n']]],
  ['no-last-line-feed', 'hash', LINE, [['SKILL.md', 'no line feed at the end']]],
  ['deep-folders', 'hash', TAKE, [MD, [Array.from({ length: 30 }, (_, i) => `d${i}`).join('/') + '/x', 'deep\n']]],
  ['punctuation', 'hash', REFUSED, [...'._-+@=,()'].flatMap((c) => [[`a${c}b`, c], [`marks/${c === '.' ? '...' : c}`, c]])],
  ['same-content', 'hash', LINE, [['a.txt', 'same\n'], ['b.txt', 'same\n']]],
  ['hyphen-in-folder', 'hash', REFUSED, [MD, ['d/-b', 'x\n']]],
  ['link-to-file', 'refuse', REFUSED, [MD, ['also.md', link('SKILL.md')]]],
  ['link-to-folder', 'refuse', REFUSED, [MD, ['d/x', 'x\n'], ['e', link('d')]]],
  ['link-broken', 'refuse', REFUSED, [MD, ['gone', link('no-such-file')]]],
  ['empty-folder-top', 'refuse', REFUSED, [MD, ['empty', DIR]]],
  ['empty-folder-nested', 'refuse', REFUSED, [MD, ['d/x', 'x\n'], ['d/e/empty', DIR]]],
  ['capitals-files', 'refuse', REFUSED, [['Readme.md', '1'], ['README.md', '2']]],
  ['capitals-folders', 'refuse', REFUSED, [['Docs/a', '1'], ['docs/b', '2']]],
  ['capitals-file-and-folder', 'refuse', REFUSED, [['Docs', '1'], ['docs/b', '2']]],
  ['accent', 'refuse', REFUSED, [MD, ['caf\u00e9.txt', 'x\n']]],
  ['accent-folder', 'refuse', REFUSED, [MD, ['caf\u00e9/x.txt', 'x\n']]],
  ['line-feed', 'refuse', REFUSED, [MD, ['two\nlines', 'x\n']]],
  ['backslash', 'refuse', REFUSED, [MD, ['back\\slash', 'x\n']]],
  ['colon', 'refuse', REFUSED, [MD, ['a:b', 'x\n']]],
  ['not-utf8', 'refuse', REFUSED, [MD, [Buffer.from([0x62, 0xff, 0xfe, 0x64]), 'x\n']]],
  ['empty-skill', 'not clear', REFUSED, [], 'It does not say whether the skill folder itself is one of the "empty folders".'],
  ['named-pipe', 'not clear', TAKE, [MD, ['pipe', PIPE]], 'A pipe is not in the refused list. It does not say whether it counts as a file.'],
  ['capitals-other-folders', 'not clear', REFUSED, [['a/README', '1'], ['b/readme', '2']], 'It does not say that the two names must be in the same folder.'],
  ['git-empty-folder', 'not clear', CLONE, [MD, ['.git/HEAD', 'x\n'], ['.git/refs/tags', DIR]], 'This sentence says that a clone gives another hash. Step 1 refuses it, as a new .git has empty folders.'],
];

const base = process.argv[2];
if (process.argv.length !== 3 || !base) {
  console.error('use: node make-cases.mjs <new directory>');
  process.exit(1);
}
try { fs.mkdirSync(base); } // fails when it exists already
catch (e) {
  console.error(e.code === 'EEXIST' ? `refused: exists already: ${base}` : e.message);
  process.exit(1);
}

for (const [name, , , entries] of cases) {
  const root = `${base}/${name}`;
  fs.mkdirSync(root);
  for (const [path, what] of entries) {
    const full = Buffer.concat([Buffer.from(`${root}/`), Buffer.from(path)]);
    const parent = what.dir ? full : full.subarray(0, full.lastIndexOf('/'));
    fs.mkdirSync(parent, { recursive: true });
    if (what.linkTo) fs.symlinkSync(what.linkTo, full);
    else if (what.pipe) execFileSync('mkfifo', ['--', full.toString()]);
    else if (!what.dir) fs.writeFileSync(full, what);
  }
}
console.log(JSON.stringify(cases.map(([name, expected, sentence, , note]) => ({ name, expected, sentence, note })), null, 1));
