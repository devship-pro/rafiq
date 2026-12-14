import { cpSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
rmSync('www', { force: true, recursive: true });
mkdirSync('www');
for (const dir of ['css','js','data','icons','fonts','manifest.webmanifest'])
  cpSync('../' + dir, 'www/' + dir, { recursive: true });
const html = readFileSync('../index.html','utf8');
writeFileSync('www/index.html', html.replace('</head>', '<script src="apple.js"></script></head>'));
await build({ entryPoints:['bridge.js'], bundle:true, outfile:'www/apple.js', target:'safari15', format:'iife' });

