// skill-hash/1: one hash for a whole skill folder.
// Use: node skill-hash.mjs <folder>
// Only built-in modules. Reads files, writes none, uses no network, follows no links.
import { createHash } from 'node:crypto';
import * as fs from 'node:fs';

const SLASH = Buffer.from('/');
const ALLOWED = /^[A-Za-z0-9 ._\-+@=,()]+$/;
const sha256 = (data) => createHash('sha256').update(data).digest('hex');

// A name as safe text for a message: any byte outside printable ASCII, and the backslash, as \xNN.
const show = (bytes) => '"' + bytes.toString('latin1').replace(/[^ -[\]-~]/g,
  (c) => '\\x' + c.charCodeAt(0).toString(16).padStart(2, '0')) + '"';

// Hash one file in parts, so that a large file does not fill the memory.
// O_NOFOLLOW and O_NONBLOCK: a file swapped for a link or a pipe cannot mislead or block us.
function hashFile(path) {
  const { O_RDONLY, O_NOFOLLOW = 0, O_NONBLOCK = 0 } = fs.constants;
  const fd = fs.openSync(path, O_RDONLY | O_NOFOLLOW | O_NONBLOCK);
  try {
    if (!fs.fstatSync(fd).isFile()) throw new Error('changed while it was read');
    const hash = createHash('sha256');
    const part = Buffer.allocUnsafe(1 << 20);
    for (let n; (n = fs.readSync(fd, part, 0, part.length, null)) > 0;) hash.update(part.subarray(0, n));
    return hash.digest('hex');
  } finally { fs.closeSync(fd); }
}

// Walk one folder. Paths are Buffers all the way: a name need not be valid UTF-8.
function walk(root, folder, files, reasons) {
  const at = (path) => Buffer.concat([root, SLASH, path]);
  const label = folder.length ? show(folder) : 'the skill folder itself';
  let names;
  try { names = fs.readdirSync(folder.length ? at(folder) : root, { encoding: 'buffer' }); }
  catch (e) { reasons.push(`cannot be read (${e.code}): ${label}`); return; }
  if (!names.length) { reasons.push(`empty folder: ${label}`); return; }

  const seen = new Map(); // name in small letters -> path, for this folder only
  for (const name of names.sort(Buffer.compare)) {
    const path = folder.length ? Buffer.concat([folder, SLASH, name]) : name;
    const text = name.toString('latin1'); // one character for each byte
    if (!ALLOWED.test(text)) reasons.push(`character not allowed in name: ${show(path)}`);
    // Only A to Z: other letters are refused anyway.
    const small = text.replace(/[A-Z]/g, (c) => c.toLowerCase());
    if (seen.has(small)) reasons.push(`names differ only in capitals: ${show(seen.get(small))} and ${show(path)}`);
    else seen.set(small, path);
    try {
      const stat = fs.lstatSync(at(path));
      if (stat.isSymbolicLink()) reasons.push(`link: ${show(path)}`);
      else if (stat.isDirectory()) walk(root, path, files, reasons);
      else if (stat.isFile()) files.push(path);
      else reasons.push(`not a file or a folder: ${show(path)}`);
    } catch (e) { reasons.push(`cannot be read (${e.code}): ${show(path)}`); }
  }
}

// Returns { manifest, hash }, or { reasons } when the folder is refused.
function skillHash(folder) {
  // Without the last slash, or lstat would follow a link.
  const root = Buffer.from(folder.replace(/(?<=.)\/+$/s, ''));
  const stat = fs.lstatSync(root, { throwIfNoEntry: false });
  if (!stat) return { reasons: ['no such folder'] };
  if (stat.isSymbolicLink()) return { reasons: ['the skill folder itself is a link'] };
  if (!stat.isDirectory()) return { reasons: ['not a folder'] };

  const files = [], reasons = [];
  walk(root, Buffer.alloc(0), files, reasons);
  if (reasons.length) return { reasons };
  let manifest = '';
  for (const path of files.sort(Buffer.compare)) { // whole paths, by bytes
    try { manifest += `${hashFile(Buffer.concat([root, SLASH, path]))}  ${path}\n`; }
    catch (e) { return { reasons: [`cannot be read (${e.code ?? e.message}): ${show(path)}`] }; }
  }
  return { manifest, hash: sha256(manifest) };
}

const args = process.argv.slice(2);
let result;
try { result = args.length === 1 && args[0] ? skillHash(args[0]) : { reasons: ['use: node skill-hash.mjs <folder>'] }; }
catch (e) { result = { reasons: [e.message] }; }
if (result.reasons) {
  process.stderr.write(result.reasons.map((r) => `refused: ${r}\n`).join(''));
  process.exitCode = 1;
} else process.stdout.write(`${result.manifest}skill-hash/1 ${result.hash}\n`);
