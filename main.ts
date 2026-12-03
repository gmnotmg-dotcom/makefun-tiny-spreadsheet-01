import fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const E=c=>({e:c}),Y=E('#VALUE!'),U=E('#NUM!'),H=E('#N/A'),Q=E('#DIV/0!'),J=E('#REF!'),K=E('#NAME?'),ie=v=>v&&v.e,fl=Math.floor
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function P(s){
 const t=[];let m,i=0;T.lastIndex=0
 while(m=T.exec(s))t.push(m)
 const op=v=>t[i]?.[5]===v
 const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a}
 const prim=()=>{
  const x=t[i++]
  if(x[1])return['l',+x[1]]
  if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')]
  if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q]}
  if(x[4]){
   const w=x[4].toUpperCase(),a=[]
   if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m']
   for(i++;!op(')');op(',')&&i++)a.push(cmp())
   i++
   return['f',w,a]
  }
  const e=cmp();i++;return e
 }
 const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:prim()
 const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a}
 const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>='])
 return cmp()
}
const days=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468}
const civil=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1]}
function wb(text){
 const cells=new Map(),ord=[]
 for(const line of text.split('\n')){
  if(!line)continue
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r}
  if(s[0]==='='){x.a=P(s.slice(1));ord.push([ref,c,r])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
  cells.set(r*32+c,x)
 }
 const Fs=[...cells.values()].filter(x=>x.a)
 const nm=(n,d)=>{const k=n[0];if(k==='g'){const q=n[1];if(n[2]){const g=cells.get(q.r1*32+q.c1);if(g&&g.a)d.add(g)}else for(const g of Fs)if(g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2)d.add(g)}else if(k==='b'){nm(n[2],d);nm(n[3],d)}else if(k==='n')nm(n[2],d);else if(k==='p')nm(n[1],d);else if(k==='f')for(const a of n[2])nm(a,d)}
 const dep=new Map()
 for(const f of Fs){const d=new Set();nm(f.a,d);dep.set(f,[...d])}
 const circ=new Set()
 for(const f of Fs){const seen=new Set(),st=[...dep.get(f)];while(st.length){const w=st.pop();if(w===f){circ.add(f);break}if(seen.has(w))continue;seen.add(w);for(const u of dep.get(w))st.push(u)}}
 let m
 const cv=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v}
 const NT=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/
 const toN=v=>v===+v?v:v===null?0:ie(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[5]?+m[1]/100:+m[1]:Y
 const toT=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15)
 const toB=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:v===+v?v!==0:(m=v.toUpperCase())==='TRUE'?true:m==='FALSE'?false:Y
 const rk=v=>v===+v?0:typeof v=='string'?1:2
 const cm=(a,b)=>{if(a===null)a=b===+b?0:typeof b=='string'?'':false;if(b===null)b=a===+a?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}const p=+a,q=+b;return p<q?-1:p>q?1:0}
 const st=(a,b)=>a!==null&&b!==null&&!ie(a)&&!ie(b)&&rk(a)===rk(b)
 const R=n=>n[0]==='g'?n[1]:null
 const all=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o}
 const nums=a=>{const o=[];for(const n of a){const q=R(n);if(q){for(const v of all(q)){if(ie(v))return v;if(v===+v)o.push(v)}}else{const v=toN(ev(n));if(ie(v))return v;o.push(v)}}return o}
 const fin=x=>isFinite(x)?x:U
 const wh=v=>ie(v)?v:Math.trunc(v)
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=cm(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
 const part=(a,k)=>{if(a.length!==1)return Y;let n=toN(ev(a[0]));if(ie(n))return n;n=fl(n);if(n<61||n>2958465)return U;return civil(n-25569)[k]}
 const side=(a,l)=>{if(a.length<1||a.length>2)return Y;const t=toT(ev(a[0]));if(ie(t))return t;const n=a.length===2?wh(toN(ev(a[1]))):1;if(ie(n))return n;if(n<0)return Y;return l?t.slice(0,n):n===0?'':t.slice(-n)}
 const F={
  SUM:a=>{const x=nums(a);return ie(x)?x:fin(x.reduce((s,y)=>s+y,0))},
  AVERAGE:a=>{const x=nums(a);return ie(x)?x:x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):Q},
  MIN:a=>{const x=nums(a);return ie(x)?x:x.reduce((m,y)=>y<m?y:m,x[0]??0)},
  MAX:a=>{const x=nums(a);return ie(x)?x:x.reduce((m,y)=>y>m?y:m,x[0]??0)},
  COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of all(q))if(v===+v)n++}else{const v=ev(x);if(v===+v)n++;else if(typeof v=='boolean'||typeof v=='string'&&!ie(toN(v)))n++}}return n},
  IF:a=>{if(a.length<2||a.length>3)return Y;const c=toB(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{if(a.length<3||a.length>4)return Y;const v=ev(a[0]);if(ie(v))return v;if(v===null)return H;const q=R(a[1]);if(!q)return Y;const c=wh(toN(ev(a[2])));if(ie(c))return c;const p=a.length===4?toB(ev(a[3])):true;if(ie(p))return p;if(c<1)return Y;if(c>q.c2-q.c1+1)return J;const k=lk(v,all({...q,c2:q.c1}),p?1:0);if(k<0)return H;return cv(q.c1+c-1,q.r1+k)},
  INDEX:a=>{if(a.length<2||a.length>3)return Y;const q=R(a[0]);if(!q)return Y;let r=wh(toN(ev(a[1])));if(ie(r))return r;let c=1;if(a.length===3){c=wh(toN(ev(a[2])));if(ie(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return Y;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return J;return cv(q.c1+c-1,q.r1+r-1)},
  MATCH:a=>{if(a.length<2||a.length>3)return Y;const v=ev(a[0]);if(ie(v))return v;if(v===null)return H;const q=R(a[1]);if(!q)return Y;let t=1;if(a.length===3){t=wh(toN(ev(a[2])));if(ie(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return H;const k=lk(v,all(q),t);return k<0?H:k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?all(q):[ev(x)]){const t=toT(v);if(ie(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),
  RIGHT:a=>side(a,0),
  LEN:a=>{if(a.length!==1)return Y;const t=toT(ev(a[0]));return ie(t)?t:t.length},
  DATE:a=>{if(a.length!==3)return Y;const p=[];for(const x of a){const v=wh(toN(ev(x)));if(ie(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U;const n=y*12+m-1,yy=fl(n/12),s=days(yy,n-yy*12+1,1)+d+25568;return s<61||s>2958465?U:s},
  YEAR:a=>part(a,0),
  MONTH:a=>part(a,1),
  DAY:a=>part(a,2)
 }
 function bi(o,a,b){
  if(o==='&'){const s=toT(a);return ie(s)?s:(m=toT(b),ie(m)?m:s+m)}
  if('<=>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const d=cm(a,b);return[d===0,d!==0,d<0,d>0,d<=0,d>=0][['=','<>','<','>','<=','>='].indexOf(o)]}
  const x=toN(a);if(ie(x))return x;const y=toN(b);if(ie(y))return y
  if(o==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return Q;const p=x**y;return p!==p?U:fin(p)}
  return o==='/'?(y===0?Q:fin(x/y)):fin(o==='+'?x+y:o==='-'?x-y:x*y)
 }
 function ev(n){
  const k=n[0]
  if(k==='l')return n[1]
  if(k==='g')return n[2]?cv(n[1].c1,n[1].r1):Y
  if(k==='m')return K
  if(k==='n'){const v=ev(n[2]);return n[1]==='+'?v:(m=toN(v),ie(m)?m:m===0?0:-m)}
  if(k==='p')return(m=toN(ev(n[1])),ie(m)?m:m/100)
  if(k==='f'){const f=F[n[1]];return f?f(n[2]):K}
  return bi(n[1],ev(n[2]),ev(n[3]))
 }
 const fmt=v=>ie(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v)
 return ord.map(([f,c,r])=>f+'\t'+fmt(cv(c,r))+'\n').join('')
}
for(const id of fs.readdirSync(I).sort()){
 const o=O+'/'+id;fs.mkdirSync(o,{recursive:true})
 fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))
}
