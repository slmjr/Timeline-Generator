import {readFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url),html=await readFile(new URL('index.html',root),'utf8');
const failures=[];
if(/<script[^>]+\bsrc\s*=/i.test(html))failures.push('external script dependency found');
if(/<link[^>]+(?:stylesheet|preconnect)/i.test(html))failures.push('external stylesheet or preconnect found');
const scripts=[...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
if(scripts.length!==1)failures.push(`expected one inline script, found ${scripts.length}`);
for(const [,source] of scripts){try{new Function(source)}catch(error){failures.push(`JavaScript syntax: ${error.message}`)}}
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]),duplicates=ids.filter((x,i)=>ids.indexOf(x)!==i);
if(duplicates.length)failures.push(`duplicate ids: ${[...new Set(duplicates)].join(', ')}`);
for(const marker of ['Review candidate events','Private local extraction','schemaVersion:SCHEMA_VERSION','OpenAI API billing is separate','frequency']){/* optional routing marker placeholder */}
for(const required of ['timelineGenerator.v2','Review candidate events','Private local extraction','Forget API keys','Crypto addresses','Semantic zoom','atlasViewport','class="tool-rail"','class="view-dock"','id="moreMenu"'])if(!html.includes(required))failures.push(`missing feature marker: ${required}`);
if(failures.length){console.error(failures.join('\n'));process.exit(1)}
console.log(`Checks passed: ${ids.length} unique ids, standalone dependencies, and JavaScript syntax.`);
await import('./logic-check.mjs');
