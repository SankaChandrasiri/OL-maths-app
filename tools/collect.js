// Collect every translatable English literal from src/ into i18n/en.json (append-only list).
const fs=require('fs'),path=require('path'),acorn=require('acorn'),walk=require('acorn-walk');
const listFiles=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?listFiles(path.join(d,e.name)):e.name.endsWith('.js')?[path.join(d,e.name)]:[]);
const want=(plain)=>/[A-Za-z]{2,}/.test(plain)&&(/\s/.test(plain.trim())||/^[A-Z][a-z]+[.!?]?$/.test(plain.trim()));
function literals(src){
  const ast=acorn.parse(src,{ecmaVersion:2022}); const out=[];
  walk.full(ast,n=>{
    if(n.type==='Literal'&&typeof n.value==='string'&&want(n.value)) out.push(n);
    if(n.type==='TemplateLiteral'){const raw=src.slice(n.start+1,n.end-1); if(want(raw.replace(/\$\{[^}]*\}/g,''))) out.push(n);}
  });
  // drop literals nested inside another selected template literal
  return out.filter(a=>!out.some(b=>b!==a&&b.start<a.start&&b.end>a.end));
}
module.exports={listFiles,literals};
if(require.main===module){
  const file='i18n/en.json'; const en=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):[];
  const idx=new Map(en.map((r,i)=>[r,i]));
  const report={};
  for(const f of listFiles('src').filter(f=>!/(^|\/)(app|core)\.js$|(^|\/)g11\//.test(f))){ const src=fs.readFileSync(f,'utf8');
    for(const n of literals(src)){ const raw=src.slice(n.start,n.end); if(!idx.has(raw)){idx.set(raw,en.length);en.push(raw);} (report[f]=report[f]||new Set()).add(idx.get(raw)); } }
  fs.writeFileSync(file,JSON.stringify(en,null,0));
  for(const f in report) console.log(f, report[f].size, 'ids', Math.min(...report[f]), '-', Math.max(...report[f]));
  console.log('total', en.length);
}
