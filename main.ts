import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const E=v=>v&&v.e;
const f=x=>isFinite(x)?x:U;
const w=v=>E(v)?v:Math.trunc(v);
const dc=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5;
const cd=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number);
const EP=-25569;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(E(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V};
const tt=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:E(v)?v:v==null?!1:typeof v=='number'?v!=0:{TRUE:!0,FALSE:!1}[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const ps=s=>{const t=[],ns=[];let m;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s))){if(m[1])t.push([0,+m[1]]);else if(m[2])t.push([0,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]){const[p,q]=m[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);if(q==null)t.push([1,p[0],p[1]]);else t.push([2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])])}else if(m[4])t.push([3,m[4].toUpperCase()]);else t.push([4,m[5]])}let i=0;const op=v=>t[i]?.[0]==4&&t[i][1]==v,ex=v=>{if(!op(v))throw 0;i++},bi=(n,o)=>()=>{let a=n();while(t[i]?.[0]==4&&o.includes(t[i][1])){const p=t[i++][1];a=[5,p,a,n()]}return a},pr=()=>{const x=t[i++];if(x==null)throw 0;if(x[0]<3){ns.push(x);return x}if(x[0]==3){if(op('(')){i++;const a=[];if(!op(')')){a.push(cm());while(op(',')){i++;a.push(cm())}}ex(')');return[6,x[1],a]}return x[1]=='TRUE'?[0,!0]:x[1]=='FALSE'?[0,!1]:[7,x[1]]}if(x[1]=='('){const a=cm();ex(')');return a}throw 0},un=()=>{let a=op('-')||op('+')?[8,t[i++][1],un()]:pr();for(;op('%');i++)a=[9,a];return a},cm=bi(bi(bi(bi(bi(un,'^'),'*/'),'+-'),'&'),'=<> < > <= >='),y=cm();if(i!=t.length)throw 0;return[y,ns]};
let M,CS;
const gt=(c,r)=>{const x=M[r*32+c];if(x==null)return null;if(!x.f)return x.v;if(CS.has(x))return C;x.v??=ev(x.a)??0;return x.v};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const al=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q!=null){for(const v of al(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(n));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let k=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||v==null||E(x)||E(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return j}else if(t==1?o<=0:o>=0)k=j;else break}return k};
const ct=(a,b,c)=>a.length>=b&&a.length<=c;
const G=n=>w(tn(ev(n)));
const sd=(a,l)=>{if(!ct(a,1,2))return V;const t=tt(ev(a[0]));if(E(t))return t;const n=a.length==2?G(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(!ct(a,1,1))return V;const n=G(a[0]);if(E(n))return n;if(n<61||n>2958465)return U;return cd(n+EP)[k]};
const su=(a,k)=>{const x=nm(a);if(E(x))return x;let s=0;for(const v of x)s+=v;return k?x.length?f(s/x.length):D:f(s)};
const ex=(a,k)=>{const x=nm(a);if(E(x))return x;let m=x.length?x[0]:0;for(const v of x)if(k?v>m:v<m)m=v;return m};
const FN={
SUM:a=>su(a,0),
AVERAGE:a=>su(a,1),
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!=null){for(const v of al(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!E(tn(v))))n++}return n},
IF:a=>{if(!ct(a,2,3))return V;const c=tb(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{if(!ct(a,3,4))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1]);if(q==null)return V;const c=G(a[2]);if(E(c))return c;const p=a.length==4?tb(ev(a[3])):!0;if(E(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,al([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return gt(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!ct(a,2,3))return V;const q=rc(a[0]);if(q==null)return V;let r=G(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=G(a[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return gt(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!ct(a,2,3))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1]);if(q==null)return V;let t=1;if(a.length==3){t=G(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,al(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!=null?al(q):[ev(x)]){const t=tt(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return V;const t=tt(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return V;const p=a.map(G);for(const v of p)if(E(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const n=y*12+(m-1),Y=Math.floor(n/12),s=dc(Y,n-Y*12+1,1)+(d-1)-EP;if(!(s>=61&&s<=2958465))return U;return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){const k=n[0];if(k==0)return n[1];if(k==1)return gt(n[1],n[2]);if(k==2)return V;if(k==7)return N;if(k==8){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return E(x)?x:-x}if(k==9){const x=tn(ev(n[1]));return E(x)?x:x/100}if(k==6){const h=FN[n[1]];return typeof h=='function'?h(n[2]):N}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o=='&'){const s=tt(a),t=E(s)?s:tt(b);return E(t)?t:s+t}if('=<> < > <= >='.includes(o)){if(E(a))return a;if(E(b))return b;a=a??(typeof b=='number'?0:typeof b=='string'?'':!1);b=b??(typeof a=='number'?0:typeof a=='string'?'':!1);const x=od(a,b);return{'=':x==0,'<>':x!=0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}const x=tn(a);if(E(x))return x;const y=tn(b);if(E(y))return y;if(o=='/')return y==0?D:f(x/y);if(o=='^')return x==0?(y==0?U:y<0?D:0):f(Math.pow(x,y));return f({'+':x+y,'-':x-y,'*':x*y}[o])}
const fm=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':String(v);
function wb(t){const m={},o=[];for(const line of t.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),x={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1)};if(s[0]=='='){[x.a,x.n]=ps(s.slice(1));x.f=1;o.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;m[x.r*32+x.c]=x}M=m;const F2=Object.values(m).filter(x=>x.f),dp=new Map();for(const x of F2){const s=new Set();for(const n of x.n){if(n[0]==1){const g=m[n[2]*32+n[1]];if(g!=null&&g.f)s.add(g)}else for(const g of F2)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}dp.set(x,[...s])}CS=new Set();const cy=(x,o,sn)=>{for(const g of dp.get(x)){if(g==o)return 1;if(!sn.has(g)){sn.add(g);if(cy(g,o,sn))return 1}}return 0};for(const x of F2)if(cy(x,x,new Set([x])))CS.add(x);return o.map(x=>x.ref+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
