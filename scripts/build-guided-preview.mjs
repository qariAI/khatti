import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const source=await readFile(resolve(root,'prototype/guided-tracing.html'),'utf8');
const engine=await readFile(resolve(root,'src/engine.js'),'utf8');
const lessons=JSON.parse(await readFile(resolve(root,'data/lessons.json'),'utf8'));
const ids=new Set(['alif','ba','nun','lam']);
const catalog={lessons:lessons.lessons.filter(l=>ids.has(l.id))};
if(catalog.lessons.length!==ids.size)throw new Error('A guided letter is missing');
const moduleSource=source.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
if(!moduleSource)throw new Error('Guided preview module missing');
const standalone=moduleSource
 .replace("import {strokeMetric,evaluate} from '../src/engine.js';",engine.replace(/export \{[^}]+\};?\s*$/,'').trim())
 .replace("const catalog=await fetch('../data/lessons.json').then(r=>{if(!r.ok)throw Error('Could not load guides');return r.json()});",'const catalog='+JSON.stringify(catalog).replace(/</g,'\\u003c')+';');
if(standalone===moduleSource||standalone.includes("fetch('../data/lessons.json')"))throw new Error('Could not bundle guide data');
const html=source.replace('<a class="brand" href="../index.html">','<span class="brand">').replace('</small></span></a><a class="back" href="../index.html">← Back to studio</a>','</small></span></span><a class="back" href="https://qariai.app/khatti/">← Back to studio</a>').replace(moduleSource,standalone);
const output=resolve(root,'dist/Khatti-Guided-Tracing-Preview.html');
await mkdir(resolve(root,'dist'),{recursive:true});
await writeFile(output,html);
console.log(output);
