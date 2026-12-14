import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const [template,styles,app,landscape]=await Promise.all([
  readFile(new URL('src/index.template.html',root),'utf8'),
  readFile(new URL('src/styles.css',root),'utf8'),
  readFile(new URL('src/app.js',root),'utf8'),
  readFile(new URL('src/landscape.svg',root),'utf8')
]);
if(!template.includes('<!--__LANDSCAPE__-->')||!template.includes('/*__STYLES__*/')||!template.includes('/*__APP__*/'))throw new Error('Build markers are missing.');
// Use replacement callbacks so `$&`, `$$`, and similar JavaScript source text
// are inserted literally instead of being interpreted as String.replace tokens.
const html=template.replace('<!--__LANDSCAPE__-->',()=>landscape).replace('/*__STYLES__*/',()=>styles).replace('/*__APP__*/',()=>app);
await writeFile(new URL('index.html',root),html,'utf8');
console.log(`Built index.html (${Buffer.byteLength(html).toLocaleString()} bytes)`);
