const fs=require('fs'),{listFiles,literals}=require('./collect.js');
const en=JSON.parse(fs.readFileSync('i18n/en.json','utf8')); const idx=new Map(en.map((r,i)=>[r,i]));
const done=new Set(); for(const f of fs.readdirSync('i18n/si')) for(const l of fs.readFileSync('i18n/si/'+f,'utf8').split('\n')){const m=l.match(/^(\d+)\|/); if(m) done.add(+m[1]);}
const re=new RegExp(process.argv[2]); const seen=new Set(); let o='';
for(const f of listFiles('src').filter(f=>re.test(f))){ const src=fs.readFileSync(f,'utf8');
  for(const n of literals(src).sort((a,b)=>a.start-b.start)){ const raw=src.slice(n.start,n.end), id=idx.get(raw); if(done.has(id)||seen.has(id)) continue; seen.add(id); o+=id+'|'+raw.replace(/\n\s*/g,' ')+'\n'; } }
fs.writeFileSync(process.argv[3],o); console.log(seen.size,'strings',o.length,'chars');
