const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8');
const list=['core','lighting','occlusion','surfaces','01-environment','02-river','ferry','ecology','roof','actors','pedestrians','market','gate-plaza','rampart','street-glow','quayside','promenade','ridge','landmark','inscription','lettering','03-hongya','04-bridge','lookout','05-city','upper-city','districts','slope-lanes','cliff-park','neighborhood','embankments','riverwalk','backstreets','tests','stroll','gallery-walk','interface','zoom','photo-view','presets','drawer','main'];
const source=list.map(f=>read('src/'+f+'.js')).join('\n').replace('__FACADES__',()=>fs.readFileSync('src/atlas.webp').toString('base64'));
const output=require('esbuild').buildSync({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,target:'es2020',minify:true,write:false});
const code=output.outputFiles[0].text;
fs.writeFileSync(process.env.NIGHT_OUTPUT||'洪崖洞.html',read('src/index.html').replace('/*app*/',()=>code.replaceAll('</script','<\\/script'))+'\n<!--\n'+read('node_modules/three/LICENSE')+'\n-->');
