import{mkdirSync as M,readdirSync as D,readFileSync as K,writeFileSync as W}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),G=v=>v&&typeof v=='object'&&typeof v.e=='string',fl=Math.floor,TR=Math.trunc;let m,u;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v,bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const y=cmp();i++;return y};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
const days=(y,m,d)=>{y-=m<=2?1:0;const a=fl(y/400),o=y-a*400;return a*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
function wb(text){const C=new Map(),od=[];
for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=at(ref),x={};
if(s[0]=='='){x.a=P(s.slice(1));od.push(ref)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x)}
const L=[...C.values()].filter(x=>x.a),dep=new Map();
const walk=(n,add)=>{if(n[0]=='g'){if(n[2]){const x=C.get(n[1].r1*32+n[1].c1);x&&x.a&&add(x)}else for(let r=n[1].r1;r<=n[1].r2;r++)for(let c=n[1].c1;c<=n[1].c2;c++){const x=C.get(r*32+c);x&&x.a&&add(x)}}
else if(n[0]=='b'){walk(n[2],add);walk(n[3],add)}else if(n[0]=='n')walk(n[2],add);else if(n[0]=='p')walk(n[1],add);else if(n[0]=='f')n[2].forEach(y=>walk(y,add))};
for(const f of L){const s=new Set();walk(f.a,x=>s.add(x));dep.set(f,[...s])}
const circ=new Set();
for(const f of L){const seen=new Set([f]),st=[...dep.get(f)];while(st.length){const w=st.pop();if(w==f){circ.add(f);break}if(!seen.has(w)){seen.add(w);st.push(...dep.get(w))}}}
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:G(v)?v:typeof v=='boolean'?+v:((m=R.exec(v))?(m[2]?m[1]/100:+m[1]):E('#VALUE!'));
const T=v=>typeof v=='string'?v:v==null?'':G(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):(v==0?'0':''+Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:G(v)?v:v==null?false:typeof v=='number'?v!=0:((u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:E('#VALUE!'));
const fin=x=>isFinite(x)?x:E('#NUM!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a??=(typeof b=='number'?0:typeof b=='string'?'':false);b??=(typeof a=='number'?0:typeof a=='string'?'':false);
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const rect=n=>n[0]=='g'?n[1]:null;
const cells=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q)for(const v of cells(q)){if(G(v))return v;if(typeof v=='number')o.push(v)}else{const v=N(ev(n));if(G(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||G(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const whole=v=>G(v)?v:TR(v);
const sm=x=>x.reduce((s,y)=>s+y,0);
const agg=(a,f)=>{const x=nums(a);return G(x)?x:f(x)};
const side=(a,l)=>{if(a.length<1||a.length>2)return E('#VALUE!');const t=T(ev(a[0]));if(G(t))return t;const n=a.length==2?whole(N(ev(a[1]))):1;if(G(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(a.length!=1)return E('#VALUE!');let n=N(ev(a[0]));if(G(n))return n;n=fl(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>agg(a,x=>fin(sm(x))),
AVERAGE:a=>agg(a,x=>x.length?fin(sm(x)/x.length):E('#DIV/0!')),
MIN:a=>agg(a,x=>x.length?Math.min(...x):0),
MAX:a=>agg(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cells(q))if(typeof v=='number')n++}else{const v=ev(x);n+=typeof v=='number'?1:typeof v=='boolean'?1:typeof v=='string'&&!G(N(v))?1:0}}return n},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=B(ev(a[0]));if(G(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(G(v))return v;if(v==null)return E('#N/A');const q=rect(a[1]);if(!q)return E('#VALUE!');const c=whole(N(ev(a[2])));if(G(c))return c;const p=a.length==4?B(ev(a[3])):true;if(G(p))return p;if(c<1)return E('#VALUE!');if(c>q.c2-q.c1+1)return E('#REF!');const k=look(v,cells({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?E('#N/A'):get(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=rect(a[0]);if(!q)return E('#VALUE!');let r=whole(N(ev(a[1])));if(G(r))return r;let c=1;if(a.length==3){c=whole(N(ev(a[2])));if(G(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E('#REF!');return get(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(G(v))return v;if(v==null)return E('#N/A');const q=rect(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=whole(N(ev(a[2])));if(G(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return E('#N/A');const k=look(v,cells(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rect(n);for(const v of q?cells(q):[ev(n)]){const t=T(v);if(G(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!=1)return E('#VALUE!');const t=T(ev(a[0]));return G(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E('#VALUE!');const p=a.map(n=>whole(N(ev(n))));for(const x of p)if(G(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const mo=y*12+m-1,yy=fl(mo/12),s=days(yy,mo-yy*12+1,1)+d-1-days(1899,12,30);return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){if(n[0]=='l')return n[1];if(n[0]=='g')return n[2]?get(n[1].c1,n[1].r1):E('#VALUE!');if(n[0]=='m')return E('#NAME?');
if(n[0]=='n'){if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return G(x)?x:x==0?0:-x}
if(n[0]=='p'){const x=N(ev(n[1]));return G(x)?x:x/100}
if(n[0]=='f'){const f=F[n[1]];return f?f(n[2]):E('#NAME?')}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&'){const s=T(a);if(G(s))return s;const t=T(b);return G(t)?t:s+t}
if(o[1]||o=='<'||o=='>'||o=='='){if(G(a))return a;if(G(b))return b;const d=ord(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=N(a);if(G(x))return x;const y=N(b);if(G(y))return y;
if(o!='^')return o=='/'?(y?fin(x/y):E('#DIV/0!')):fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(x==0)return y==0?E('#NUM!'):y<0?E('#DIV/0!'):0;const p=x**y;return p!=p?E('#NUM!'):fin(p)}
const fmt=v=>G(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v||0);
return od.map(r=>r+'\t'+fmt(get(at(r)[0],at(r)[1]))+'\n').join('')}
for(const id of D(I).sort()){M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',wb(K(I+'/'+id+'/workbook.txt','utf8')))}
