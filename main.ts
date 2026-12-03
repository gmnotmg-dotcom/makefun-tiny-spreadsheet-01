import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[Y,U,H,Q,J,K,C]=['#VALUE!','#NUM!','#N/A','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(e=>({e}));
const IE=v=>v&&typeof v=='object'&&typeof v.e=='string',FN=x=>isFinite(x)?x:U;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>typeof v=='number'?v:v===null?0:IE(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:Y)(NT.exec(v));
const TT=v=>typeof v=='string'?v:v===null?'':IE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const TB=v=>typeof v=='boolean'?v:IE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:Y)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const zb=o=>typeof o=='number'?0:typeof o=='string'?'':false;
const ord=(a,b)=>{a=a===null?zb(b):a;b=b===null?zb(a):b;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const AC=(a,l,h)=>a.length<l||a.length>h;
const WN=a=>{const x=TN(ev(a));return IE(x)?x:Math.trunc(x);};
const cp=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const FV=v=>IE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
let at;
function cv(c,r){const x=at[r*32+c];if(!x)return null;if(!x[2])return x[4];if(x[6])return C;if(x[4]===undefined){const v=ev(x[3]);x[4]=v===null?0:v;}return x[4];}
const RC=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
function CO(q){const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;}
const NB=a=>{const o=[];for(const g of a){const q=RC(g);for(const v of q?CO(q):[TN(ev(g))]){if(IE(v))return v;if(typeof v=='number')o.push(v);}}return o;};
function LK(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||IE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;}
function SD(a,l){if(AC(a,1,2))return Y;const t=TT(ev(a[0]));if(IE(t))return t;const n=a.length===2?WN(a[1]):1;if(IE(n))return n;if(n<0)return Y;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function PT(a,k){if(AC(a,1,1))return Y;let n=TN(ev(a[0]));if(IE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const MM=(a,f)=>{const x=NB(a);if(IE(x))return x;return x.reduce((m,v)=>f(v,m)?v:m,x.length?x[0]:0);};
const FN2={__proto__:null,
SUM:a=>{const x=NB(a);if(IE(x))return x;return FN(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=NB(a);if(IE(x))return x;if(!x.length)return Q;return FN(x.reduce((s,v)=>s+v,0)/x.length);},
MIN:a=>MM(a,(v,m)=>v<m),
MAX:a=>MM(a,(v,m)=>v>m),
COUNT:a=>{let n=0;for(const g of a){const q=RC(g);if(q){n+=CO(q).filter(v=>typeof v=='number').length;continue;}const v=ev(g);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!IE(TN(v)))n++;}return n;},
IF:a=>{if(AC(a,2,3))return Y;const c=TB(ev(a[0]));if(IE(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(AC(a,3,4))return Y;const v=ev(a[0]);if(IE(v))return v;if(v===null)return H;const q=RC(a[1]);if(!q)return Y;const c=WN(a[2]);if(IE(c))return c;const p=a.length===4?TB(ev(a[3])):true;if(IE(p))return p;if(c<1)return Y;if(c>q[3]-q[1]+1)return J;const k=LK(v,CO([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return H;return cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(AC(a,2,3))return Y;const q=RC(a[0]);if(!q)return Y;let r=WN(a[1]);if(IE(r))return r;let c=1;if(a.length===3){c=WN(a[2]);if(IE(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return Y;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return J;return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(AC(a,2,3))return Y;const v=ev(a[0]);if(IE(v))return v;if(v===null)return H;const q=RC(a[1]);if(!q)return Y;let t=1;if(a.length===3){t=WN(a[2]);if(IE(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return H;const k=LK(v,CO(q),t);return k<0?H:k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=RC(g);for(const v of q?CO(q):[ev(g)]){const t=TT(v);if(IE(t))return t;s+=t;}}return s;},
LEFT:a=>SD(a,1),
RIGHT:a=>SD(a,0),
LEN:a=>{if(AC(a,1,1))return Y;const t=TT(ev(a[0]));return IE(t)?t:t.length;},
DATE:a=>{if(AC(a,3,3))return Y;const p=a.map(WN);for(const x of p)if(IE(x))return x;const[y,mo,da]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,mo-1,da)/864e5+25569;if(!isFinite(s)||s<61||s>2958465)return U;return s;},
YEAR:a=>PT(a,0),
MONTH:a=>PT(a,1),
DAY:a=>PT(a,2)};
function BN(op,a,b){
if(op==='&'){const s=TT(a);if(IE(s))return s;const t=TT(b);return IE(t)?t:s+t;}
if('<=>'.includes(op[0])){if(IE(a))return a;if(IE(b))return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const x=TN(a);if(IE(x))return x;
const y=TN(b);if(IE(y))return y;
if(op!=='^'){if(op==='/')return y===0?Q:FN(x/y);return FN({'+':x+y,'-':x-y,'*':x*y}[op]);}
if(x===0&&y===0)return U;
if(x===0&&y<0)return Q;
const p=Math.pow(x,y);
return isNaN(p)?U:FN(p);}
function ev(n){
const k=n[0];
if(k<2)return k?cv(n[1],n[2]):n[1];
if(k===2||k===3)return k===2?Y:K;
if(k===5){const v=ev(n[2]);if(n[1]==='+')return v;const x=TN(v);return IE(x)?x:-x||0;}
if(k===6){const x=TN(ev(n[1]));return IE(x)?x:x/100;}
if(k===4){const f=FN2[n[1]];return f?f(n[2]):K;}
return BN(n[1],ev(n[2]),ev(n[3]));}
const nm=(n,S,G)=>{const k=n[0];if(k===1)S.push(n);else if(k===2)G.push(n);else if(k>3){const c=k===7?[n[2],n[3]]:k===5?[n[2]]:k===6?[n[1]]:n[2];for(const a of c)nm(a,S,G);}};
function tk(s){
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
s=s.trim();
const t=[];
let m;
while(R.lastIndex<s.length){
m=R.exec(s);
if(!m)throw new Error;
if(m[3]!==undefined){const p=m[3].replaceAll('$','').split(':'),A=cp(p[0]),B=p[1]?cp(p[1]):0;t.push(!B?[1,A[0],A[1]]:[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]);}
else t.push(m[2]!==undefined?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[1]!==undefined?[0,+m[1]]:m[4]!==undefined?[3,m[4].toUpperCase()]:[4,m[5]]);}
return t;}
function P(ts){
let i=0;
const is=v=>ts[i]?.[0]===4&&ts[i][1]===v;
const ex=v=>{if(!is(v))throw new Error;i++;};
const bin=(n,o)=>{o=o.split(' ');return()=>{let a=n();while(ts[i]?.[0]===4&&o.includes(ts[i][1])){const p=ts[i++][1];a=[7,p,a,n()];}return a;};};
const prim=()=>{
const q=ts[i++];
if(!q)throw new Error;
if(q[0]===0)return[0,q[1]];
if(q[0]<3)return q;
if(q[0]===3){if(is('(')){i++;const a=[];if(!is(')'))for(;;){a.push(cm());if(!is(','))break;i++;}ex(')');return[4,q[1],a];}if(q[1]==='TRUE'||q[1]==='FALSE')return[0,q[1]==='TRUE'];return[3,q[1]];}
if(q[1]==='('){const e=cm();ex(')');return e;}
throw new Error;};
const un=()=>{if(is('-')||is('+')){const o=ts[i++][1];return[5,o,un()];}return prim();};
const pc=()=>{let a=un();while(is('%')){i++;a=[6,a];}return a;};
const pw=bin(pc,'^'),pr=bin(pw,'* /'),sm=bin(pr,'+ -'),cc=bin(sm,'&'),cm=bin(cc,'= <> < > <= >=');
const e=cm();
if(i<ts.length)throw new Error;
return e;}
function solve(t){
at={};
const fl=[],fs=[];
for(const ln of t.split('\n')){
if(!ln)continue;
const p=ln.split('\t'),f=p[0],a=cp(f),d=p[1],m=d[0]==='=';
const z=[a[0],a[1],m,m&&P(tk(d.slice(1))),m?undefined:d[0]==="'"?d.slice(1):d=='TRUE'?true:d=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(d)?+d:d];
at[a[1]*32+a[0]]=z;
if(m){fl.push(f);fs.push(z);}}
for(const v of fs){
const S=[],G=[];
nm(v[3],S,G);
const o=new Set();
for(const g of fs)if(S.some(s=>s[1]===g[0]&&s[2]===g[1])||G.some(q=>g[0]>=q[1]&&g[0]<=q[3]&&g[1]>=q[2]&&g[1]<=q[4]))o.add(g);
v[5]=[...o];}
for(const v of fs){
const s=new Set(),d=w=>w===v||!s.has(w)&&(s.add(w),w[5].some(d));
if(v[5].some(d))v[6]=1;}
let o='';
for(const f of fl)o+=f+'\t'+FV(cv(...cp(f)))+'\n';
return o;}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',solve(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
