// Compiles the lessons in this folder into ../../review/lessons.json. Every move must be legal and explained.
const fs=require('fs'),{Chess}=require('../node_modules/chess.js');
const out=[],err=[],notes=new Map(),need=[];let o=null;
const key=f=>f.split(' ').slice(0,4).join(' ');
const files=process.argv.slice(2).length?process.argv.slice(2):fs.readdirSync(__dirname).filter(f=>/^\d.*\.txt$/.test(f)).sort();
for(const f of files)for(const [n,raw] of fs.readFileSync(__dirname+'/'+f,'utf8').split('\n').entries()){
  const l=raw.trim();if(!l||l[0]==='#')continue;const at=`${f}:${n+1}`;
  if(l[0]==='='){const[id,side,name,pic,mv,big]=l.slice(1).split('|').map(x=>x.trim());o={id,side,name,pic,mv,big,ideas:[],lines:[]};out.push(o);if(!big)err.push(at+' no big idea');continue}
  const m=l.match(/^@(\w+)\s+(.*)$/);if(!m){err.push(at+' ? '+l.slice(0,50));continue}
  const kind=m[1],p=m[2].split(/\s\|\s/).map(x=>x.trim());
  if(kind==='idea'){const c=new Chess();try{for(const x of p[1].split(' '))c.move(x)}catch(e){err.push(`${at} ${o.id} idea "${p[0]}": ${e.message}`);continue}
    const ar=(p[2]||'').split(' ').filter(Boolean);for(const a of ar)if(!/^[a-h][1-8][a-h][1-8][gorb]?$/.test(a))err.push(at+' arrow '+a);
    if(!p[3])err.push(at+' idea text');o.ideas.push({name:p[0],mv:p[1],ar,text:p[3]});continue}
  if(!['main','side','off','tactic','set','avoid','n'].includes(kind)){err.push(at+' kind '+kind);continue}
  const L={k:kind,name:p[0],m:[],n:[]};let body=kind==='n'?m[2]:p[1]||'',c=new Chess();if(p[2])L.q=p[2];if(p[3]){const r=p[3].match(/^(\S+)\s+(.+)$/);L.right=r&&{m:r[1],n:r[2]}}
  const re=/\|\||\{([^}]*)\}|([^\s{]+)/g;let t;
  while(t=re.exec(body)){
    if(t[0]==='||'){L.ask=L.m.length;continue}
    if(t[1]!==undefined){L.n[L.m.length-1]=t[1].trim();const k=key(c.fen());if(!notes.has(k))notes.set(k,t[1].trim());continue}
    let s=t[2],bad=/\?$/.test(s);s=s.replace(/[?!]+$/,'');
    if(bad){L.bad=L.bad||[];L.bad.push(L.m.length)}
    let mv;try{mv=c.move(s)}catch(e){}if(!mv){err.push(`${at} ${o.id}/${L.name}: illegal ${s} after ${L.m.join(' ')}`);break}
    if(mv.san!==s)err.push(`${at} ${s} is written ${mv.san}`);L.m.push(mv.san);kind!=='n'&&need.push([L,L.m.length-1,key(c.fen()),`${at} ${o.id}/${L.name} ${L.m.join(' ')}`])}
  if(['tactic','set','avoid','off'].includes(kind)&&L.ask==null)err.push(at+' no ||');
  if(kind==='avoid'){if(!L.right)err.push(at+' avoid needs the right move');else{const d=new Chess();for(const x of L.m.slice(0,L.bad?L.bad[0]:0))d.move(x);try{L.right.m=d.move(L.right.m).san}catch(e){err.push(at+' right move illegal '+L.right.m)}}}
  if(kind!=='n')o.lines.push(L)}
for(const[L,i,k,w]of need)if(!L.n[i]){if(notes.has(k))L.n[i]=notes.get(k);else err.push('no note: '+w)}
for(const o of out){const c=k=>o.lines.filter(l=>k.includes(l.k)).length;if(c(['main'])!==1||c(['side'])<2||c(['tactic'])<2||c(['set','avoid'])<2||c(['off'])<1||o.ideas.length<3)err.push(`${o.id}: main ${c(['main'])} side ${c(['side'])} tactic ${c(['tactic'])} trap ${c(['set','avoid'])} off ${c(['off'])} ideas ${o.ideas.length}`)
  const mn=o.lines.find(l=>l.k==='main');if(mn)for(const l of o.lines)if(l.k==='side'&&l.ask==null){let i=0;while(l.m[i]===mn.m[i]&&i<l.m.length)i++;l.from=i}}
if(err.length)console.log(err.join('\n'));
fs.writeFileSync(__dirname+'/../../review/lessons.json',JSON.stringify(out));
console.log(out.length,'openings',out.reduce((s,o)=>s+o.lines.length,0),'lines',err.length,'problems');
