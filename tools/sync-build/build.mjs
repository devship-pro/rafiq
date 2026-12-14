import {build} from 'esbuild';
process.chdir(import.meta.dirname);
await build({absWorkingDir:import.meta.dirname,entryPoints:['live.js','access.js','scanner.js'],outdir:'../../js/vendor',
  bundle:true, minify:true, format:'esm', splitting:true, target:'es2021', legalComments:'inline',
  chunkNames:'sync-[hash]'});

