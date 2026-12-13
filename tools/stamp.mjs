// Run before every release: node tools/stamp.mjs
// Writes the list of app files with their fingerprints into sw.js, and the files needed at startup into index.html
// (so the browser fetches them together instead of one after another). --check only reports whether that was done.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f));
const text = (f) => read(f).toString('utf8').replace(/\r/g, '');
const print = (buf) => crypto.createHash('sha256').update(buf.filter((b) => b !== 13)).digest('hex').slice(0, 12);
const between = (s, a, b, mid) => { const i = s.indexOf(a), j = s.indexOf(b); if (i < 0 || j < i) throw Error(`missing ${a}`); return s.slice(0, i + a.length) + mid + s.slice(j); };
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? walk(`${d}/${x.name}`) : [`${d}/${x.name}`]));

// everything the first page needs, following the static imports
const needed = new Set();
const follow = (f) => {
  if (needed.has(f)) return;
  needed.add(f);
  for (const m of text(f).matchAll(/^import\s(?:[^;]*?from\s+)?'(\.[^']+)'/gm)) follow(path.posix.join(path.posix.dirname(f), m[1]));
};
['js/start.js', 'js/main.js', 'js/views/home.js'].forEach(follow);
const html = between(text('index.html'), '<!--startup-->', '<!--/startup-->', `\n${[...needed].map((f) => `<link rel="modulepreload" href="${f}">`).join('\n')}\n`);

const files = ['index.html', 'manifest.webmanifest', ...walk('css'), ...walk('js'), ...walk('fonts'), ...walk('icons'), 'data/meta.json', 'data/hafs/001.json', 'data/warsh/001.json', 'data/tafsir/001.json', 'data/pairs-hafs.json', 'data/pairs-warsh.json'].sort();
const prints = Object.fromEntries(files.map((f) => [f, print(f === 'index.html' ? Buffer.from(html) : read(f))]));
const version = print(Buffer.from(JSON.stringify(prints)));
const sw = between(text('sw.js'), '/*stamp*/', '/*end*/', `\nconst VERSION = '${version}';\nconst FILES = {\n${files.map((f) => `  '${f}': '${prints[f]}',`).join('\n')}\n};\n`);

if (process.argv.includes('--check')) {
  const ok = sw === text('sw.js') && html === text('index.html');
  console.log(ok ? `up to date: ${version}` : 'out of date: run node tools/stamp.mjs');
  process.exit(ok ? 0 : 1);
}
fs.writeFileSync(path.join(root, 'index.html'), html);
fs.writeFileSync(path.join(root, 'sw.js'), sw);
console.log(`${version}: ${files.length} files, ${needed.size} at startup`);
