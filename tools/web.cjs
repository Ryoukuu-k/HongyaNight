// Rebuild the public static entry point using the same source as the offline viewer.
const fs = require('node:fs');
fs.mkdirSync('docs',{recursive:true});
process.env.NIGHT_OUTPUT = 'docs/index.html';
require('../build.cjs');
const raw = fs.readFileSync(process.env.NIGHT_OUTPUT, 'utf8');
const refs = raw.match(/\.\.\/[^"'<>\s]{1,110}\.mp4/g);
if (!refs || refs.length!==1) throw Error('Unexpected trailer path');
const ref = refs[0];
const page = raw.replace(ref, './film.mp4').replace('</head>', [
 '<meta name="description" content="实时漫游重庆洪崖洞、嘉陵江和千厮门大桥的三维夜景。">',
 '<meta name="theme-color" content="#080e17">',
 '<meta property="og:title" content="洪崖洞 · A City of Light">',
 '<meta property="og:image" content="https://ryoukuu-k.github.io/HongyaNight/preview.jpg">',
 '</head>'
].join('\n'));
fs.writeFileSync(process.env.NIGHT_OUTPUT,page);
