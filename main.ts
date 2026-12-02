import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
const E=s=>({e:s}),DV=E('#DIV/0!'),VL=E('#VALUE!'),RF=E('#REF!'),NM=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!'),CI=E('#CIRC!');
const T=v=>typeof v=='string'?v:v?.e?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P=(s,o)=>{let t=[],m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v,bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].split('$').join('').split(':').map(at),g=['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q];o.push(g);return g}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!op(')');a.push(cmp()))i+=op(',');i++;return['f',w,a]}
const y=cmp();return i++,y};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()};
const wb=text=>{const C=new Map(),od=[];
for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=at(ref),x={};
if(s[0]=='='){x.a=P(s.slice(1),x.r=[]);od.push(ref)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x)}
const L=[...C.values()].filter(x=>x.a);
const ps=(f,t)=>{for(const n of f.r){const q=n[1];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const x=C.get(r*32+c);x&&x.a&&t.push(x)}}};
const z=new Set();for(const f of L){const s=new Set([f]),t=[];ps(f,t);while(t.length){const w=t.pop();if(w==f){z.add(f);break}if(!s.has(w))s.add(w),ps(w,t);}}
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(z.has(x))return CI;if(x.v==null)x.v=ev(x.a)??0;return x.v};
const R=/^ *([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/;
const N=(v,m)=>typeof v=='number'?v:v==null?0:v?.e?v:typeof v=='boolean'?+v:((m=R.exec(v))?(m[3]?m[1]/100:+m[1]):VL);
const B=(v,u)=>typeof v=='boolean'?v:v?.e?v:v==null?false:typeof v=='number'?v!=0:((u=v.toUpperCase())=='TRUE'||u=='FALSE'?u=='TRUE':VL);
const fin=x=>isFinite(x)?x:NU;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];
const x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rect=n=>n[0]=='g'?n[1]:null;
const cells=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q)for(const v of cells(q)){if(v?.e)return v;if(typeof v=='number')o.push(v)}else{const v=N(ev(n));if(v?.e)return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x?.e||rk(x)!=rk(v))continue;const o=ord(x,v);if(t){if(t>0?o<=0:o>=0)f=k;else break}else if(!o)return k}return f};
const whole=v=>v?.e?v:Math.trunc(v);
const sm=x=>x.reduce((s,y)=>s+y,0);
const agg=(a,f)=>{const x=nums(a);return x?.e?x:f(x)};
const ct=(a,l,h)=>a.length<l||a.length>h;
const H=(a,i)=>whole(N(ev(a[i])));
const side=(a,l)=>{if(ct(a,1,2))return VL;const t=T(ev(a[0]));if(t?.e)return t;const n=a.length==2?H(a,1):1;if(n?.e)return n;if(n<0)return VL;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(ct(a,1,1))return VL;let n=N(ev(a[0]));if(n?.e)return n;n|=0;if(n<61||n>2958465)return NU;return new Date((n-25569)*864e5).toISOString().split(/[-T]/).map(Number)[k]};
const F={
SUM:a=>agg(a,x=>fin(sm(x))),
AVERAGE:a=>agg(a,x=>x.length?fin(sm(x)/x.length):DV),
MIN:a=>agg(a,x=>x.length?Math.min(...x):0),
MAX:a=>agg(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cells(q))if(typeof v=='number')n++}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'&&!N(v)?.e?1:0}}return n},
IF:a=>{if(ct(a,2,3))return VL;const c=B(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(ct(a,3,4))return VL;const v=ev(a[0]);if(v?.e)return v;if(v==null)return NA;const q=rect(a[1]);if(!q)return VL;const c=H(a,2);if(c?.e)return c;const p=a.length==4?B(ev(a[3])):true;if(p?.e)return p;if(c<1)return VL;if(c>q.c2-q.c1+1)return RF;const k=look(v,cells({...q,c2:q.c1}),p?1:0);return k<0?NA:get(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(ct(a,2,3))return VL;const q=rect(a[0]);if(!q)return VL;let r=H(a,1);if(r?.e)return r;let c=1;if(a.length==3){c=H(a,2);if(c?.e)return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return VL;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return RF;return get(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(ct(a,2,3))return VL;const v=ev(a[0]);if(v?.e)return v;if(v==null)return NA;const q=rect(a[1]);if(!q)return VL;let t=1;if(a.length==3){t=H(a,2);if(t?.e)return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return NA;const k=look(v,cells(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rect(n);for(const v of q?cells(q):[ev(n)]){const t=T(v);if(t?.e)return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(ct(a,1,1))return VL;const t=T(ev(a[0]));return t?.e?t:t.length},
DATE:a=>{if(ct(a,3,3))return VL;const p=a.map((_,i)=>H(a,i)),[y,m,d]=p;for(const x of p)if(x?.e)return x;if(y<1900||y>9999)return NU;const mo=y*12+m-1,yy=mo/12|0,s=new Date(0).setUTCFullYear(yy,mo-yy*12,1)/864e5+25569+d-1;return s<61||s>2958465||s!=s?NU:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const ev=n=>{if(n[0]=='l')return n[1];if(n[0]=='g')return n[2]?get(n[1].c1,n[1].r1):VL;if(n[0]=='m')return NM;
if(n[0]=='n'){if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return x?.e?x:x==0?0:-x}
if(n[0]=='p'){const x=N(ev(n[1]));return x?.e?x:x/100}
if(n[0]=='f'){const f=F[n[1]];return f?f(n[2]):NM}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&'){const s=T(a);if(s?.e)return s;const t=T(b);return t?.e?t:s+t}
if(o[1]||o=='<'||o=='>'||o=='='){if(a?.e)return a;if(b?.e)return b;const d=ord(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=N(a);if(x?.e)return x;const y=N(b);if(y?.e)return y;
if(o!='^')return o=='/'?(y?fin(x/y):DV):fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(x==0)return y==0?NU:y<0?DV:0;const p=x**y;return p!=p?NU:fin(p)};
const fmt=v=>v?.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v||0);
return od.map(r=>r+'\t'+fmt(get(at(r)[0],at(r)[1]))+'\n').join('')};
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
