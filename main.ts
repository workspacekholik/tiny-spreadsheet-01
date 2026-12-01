import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'node:fs';
const fl=Math.floor,V={e:'#VALUE!'},Q={e:'#DIV/0!'},U={e:'#NUM!'},Y={e:'#N/A'},G={e:'#REF!'},H={e:'#NAME?'},K={e:'#CIRC!'},isE=v=>v&&v.e,fin=x=>isFinite(x)?x:U,isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const co=(v,k)=>{if(isE(v))return v;if(k==1){if(isS(v))return v;if(v===null)return'';if(isB(v))return v?'TRUE':'FALSE';return String(+v.toPrecision(15))}if(k==2){if(isB(v))return v;if(v===null)return false;if(isN(v))return v!==0;let u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V}if(isN(v))return v;if(v===null)return 0;if(isB(v))return v?1:0;let m=NT.exec(v);return m?+m[1]/(m[2]?100:1):V};
const rk=v=>isN(v)?0:isS(v)?1:2;
const bl=v=>isN(v)?0:isS(v)?'':false;
const od=(a,b)=>{a=a===null?bl(b):a;b=b===null?bl(a):b;let x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tk=s=>{s=s.trim();let o=[],m;R.lastIndex=0;while(R.lastIndex<s.length){m=R.exec(s);o.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:m[5])}return o};
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=tk(s),i=0;
const op=v=>t[i]==v;
const bn=(n,o)=>()=>{let a=n();while(typeof t[i]=='string'&&o.includes(t[i])){let p=t[i++];a=[7,p,a,n()]}return a};
const pr=()=>{let x=t[i++];
if(x[0]==0)return x;
if(x[0]==2){let q=x[1].split(':'),a=cl(q[0]);if(!q[1])return[1,a[0],a[1]];let b=cl(q[1]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[0]==3){if(op('(')){i++;let A=[];if(!op(')'))for(;;){A.push(cm());if(!op(','))break;i++}i++;return[4,x[1],A]}return x[1]=='TRUE'||x[1]=='FALSE'?[0,x[1]=='TRUE']:[3]}
let e=cm();i++;return e};
const un=()=>op('-')||op('+')?[5,t[i++],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=[5,'%',a]}return a};
const pw=bn(pc,'^'),pd=bn(pw,'*/'),sm=bn(pd,'+-'),ct=bn(sm,'&'),cm=bn(ct,'=<> < > <= >=');
return cm()}
const dy=(y,m,d)=>{y-=m<=2?1:0;let e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cv=z=>{z+=719468;let e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1]};
function W(s){
let M=[],L=[],Fs=[];
for(let l of s.split('\n')){if(!l)continue;let t=l.indexOf('\t'),r=l.slice(0,t),d=l.slice(t+1),c=r.charCodeAt(0)-64,n=+r.slice(1),x={c,r:n};if(d[0]=='='){x.a=P(d.slice(1));L.push([r,c,n]);Fs.push(x)}else x.v=d[0]=="'"?d.slice(1):d=='TRUE'?true:d=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(d)?+d:d;M[n*32+c]=x}
const wk=(n,o)=>{if(n[0]==1){let g=M[n[2]*32+n[1]];if(g&&g.a)o.add(g)}else if(n[0]==2){for(let g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else for(let c of n)if(c&&typeof c=='object')wk(c,o)};
for(let f of Fs){let o=new Set();wk(f.a,o);f.g=o}
for(let f of Fs){let v=new Set(),q=[...f.g];while(q.length){let w=q.pop();if(w==f){f.z=1;break}if(!v.has(w)){v.add(w);q.push(...w.g)}}}
const get=(c,r)=>{let x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.z)return K;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const al=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>isE(v)?v:Math.trunc(v);
const ck=(a,l,h)=>a.length<l||a.length>h;
function bi(o,a,b){
if(o=='&'){let s=co(a,1);if(isE(s))return s;let t=co(b,1);return isE(t)?t:s+t}
if(o[1]||o=='='||o=='<'||o=='>'){if(isE(a))return a;if(isE(b))return b;let d=od(a,b);return o=='='?d==0:o=='<>'?d!=0:o[0]=='<'?d<=(o[1]?0:-1):d>=(o[1]?0:1)}
let x=co(a,0);if(isE(x))return x;let y=co(b,0);if(isE(y))return y;
if(o=='/')return y?fin(x/y):Q;
if(o=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return Q;return fin(x**y)}
return fin(o=='+'?x+y:o=='-'?x-y:x*y)}
function ev(n){
if(n[0]==0)return n[1];
if(n[0]==1)return get(n[1],n[2]);
if(n[0]==2)return V;
if(n[0]==3)return H;
if(n[0]==5){let v=ev(n[2]);if(n[1]=='+')return v;let x=co(v,0);if(isE(x))return x;return n[1]=='%'?x/100:x==0?0:-x}
if(n[0]==4){let f=F[n[1]];return f?f(n[2]):H}
return bi(n[1],ev(n[2]),ev(n[3]))}
function sd(a,l){if(ck(a,1,2))return V;let t=co(ev(a[0]),1);if(isE(t))return t;let n=a.length==2?wh(co(ev(a[1]),0)):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(ck(a,1,1))return V;let n=co(ev(a[0]),0);if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return U;return cv(n-25569)[k]}
const ag=(a,k)=>{let x=[];for(let n of a){let q=rc(n);if(q){for(let v of al(q)){if(isE(v))return v;if(isN(v))x.push(v)}}else{let v=co(ev(n),0);if(isE(v))return v;x.push(v)}}let s=0;for(let v of x)s+=v;return k==0?fin(s):k==1?x.length?fin(s/x.length):Q:x.length?Math[k==2?'min':'max'](...x):0};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of al(q))if(isN(v))n++}else{let v=ev(x);if(isN(v))n++;else if(isB(v)||isS(v)&&!isE(co(v,0)))n++}}return n},
IF:a=>{if(ck(a,2,3))return V;let c=co(ev(a[0]),2);if(isE(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return V;let v=ev(a[0]);if(isE(v))return v;if(v===null)return Y;let q=rc(a[1]);if(!q)return V;let c=wh(co(ev(a[2]),0));if(isE(c))return c;let p=a.length==4?co(ev(a[3]),2):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return G;let k=lk(v,al([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?Y:get(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return V;let q=rc(a[0]);if(!q)return V;let r=wh(co(ev(a[1]),0));if(isE(r))return r;let c=1;if(a.length==3){c=wh(co(ev(a[2]),0));if(isE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return G;return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))return V;let v=ev(a[0]);if(isE(v))return v;if(v===null)return Y;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wh(co(ev(a[2]),0));if(isE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return Y;let k=lk(v,al(q),t);return k<0?Y:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?al(q):[ev(x)]){let t=co(v,1);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;let t=co(ev(a[0]),1);return isE(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return V;let p=[];for(let x of a){let v=wh(co(ev(x),0));if(isE(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return U;let m=p[0]*12+p[1]-1,y=fl(m/12),s=dy(y,m-y*12+1,1)+p[2]-1+25569;return s<61||s>2958465?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const fm=v=>isE(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):''+v;
return L.map(x=>x[0]+'\t'+fm(get(x[1],x[2]))+'\n').join('')}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(let d of B(I)){A(O+'/'+d,{recursive:true});D(O+'/'+d+'/values.txt',W(C(I+'/'+d+'/workbook.txt','utf8')))}
