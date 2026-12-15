const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(__dirname);
const compiled=JSON.parse(fs.readFileSync('assets/design.js','utf8').trim().replace(/^const design=/,'').replace(/;$/,''));
const fonts=JSON.parse(fs.readFileSync('font-source/manifest.json','utf8'));
const type=compiled.choices.typography||{};
if(compiled.assignments.some(a=>a.dimension==='typography'))throw Error('存在局部字体设置，需先在安卓逐屏绑定后打包。');
let css='';
for(const [alias,name] of [['Journal Latin',type.latinFont],['Journal Chinese',type.cjkFont],['Journal Code','Roboto Mono']]){
 const font=fonts.find(f=>f.name===name||f.family===name);
 if(!font)throw Error('缺少可随 APP 分发的已选字体及授权：'+(name||'未指定')+'。已停止打包。');
 const bytes=fs.readFileSync('font-source/'+font.file+'.ttf');
 assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),font.sha256);
 assert.match(fs.readFileSync('assets/fonts/'+font.file+'-OFL.txt','utf8'),/SIL OPEN FONT LICENSE/);
 css+="@font-face{font-family:'"+alias+"';font-weight:"+font.weight+";src:url(data:font/ttf;base64,"+bytes.toString('base64')+") format('truetype')}\n";
}
css+="body,.eyebrow,.letter,.cal-sheet #app>svg text{font-family:'Journal Latin','Journal Chinese',sans-serif}pre,code{font-family:'Journal Code','Journal Chinese',monospace}\n";
fs.writeFileSync('assets/fonts/journal-fonts.css',css);
