const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
const files=process.argv.slice(2);
const out=[];
for(const f of files){
  const src=fs.readFileSync(f,'utf8');
  const ast=acorn.parse(src,{ecmaVersion:2022});
  const take=(node,kind)=>{
    const raw=src.slice(node.start,node.end);
    const text=kind==='T'?raw.slice(1,-1):node.value;
    const plain=kind==='T'?raw.slice(1,-1).replace(/\$\{[^}]*\}/g,''):node.value;
    if(!/[A-Za-z]{2,}/.test(plain)) return;
    if(!(/\s/.test(plain.trim())||/^[A-Z][a-z]+[.!?]?$/.test(plain.trim()))) return;
    out.push({f,kind,start:node.start,end:node.end,raw});
  };
  walk.full(ast,n=>{ if(n.type==='Literal'&&typeof n.value==='string') take(n,'L'); if(n.type==='TemplateLiteral') take(n,'T'); });
}
const uniq=[...new Set(out.map(o=>o.raw))];
console.error('literals',out.length,'unique',uniq.length,'chars',uniq.join('').length);
fs.writeFileSync('/tmp/dump.json',JSON.stringify(out));
