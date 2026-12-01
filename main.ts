import fs from'fs';
const K=v=>v&&v.e,V={e:'#VALUE!'},D={e:'#DIV/0!'},F={e:'#REF!'},A={e:'#N/A'},U={e:'#NUM!'},Q={e:'#NAME?'},G={e:'#CIRC!'};
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,Z=x=>isFinite(x)?x:U,W=v=>K(v)?v:Math.trunc(v);
const N=v=>v===+v?v:v==null?0:K(v)?v:typeof v=='boolean'?+v:(m=>m?m[4]?+m[1]/100:+m[1]:V)(NR.exec(v));
const T=v=>typeof v=='string'?v:v==null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:K(v)?v:v==null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??V;
const rk=v=>({number:0,string:1,boolean:2})[typeof v],z=v=>({number:0,string:''})[typeof v]??false;
function C(a,b){a??=z(b);b??=z(a);const x=rk(a),y=rk(b);if(x!==y)return 1-(x<y)*2;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);}
const RX=/\s*(\d+(\.\d+)?|"([^"]|"")*"|(\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),])/y;
const tk=s=>{const T=[];let m;for(RX.lastIndex=0;m=RX.exec(s);){const w=m[1];
if(+w===+w)T.push([0,+w]);
else if(w[0]==='"')T.push([0,w.slice(1,-1).replaceAll('""','"')]);
else if(m[4]!==undefined){const p=m[4].replaceAll('$','').split(':'),a=p[0],b=p[1]||a,c1=a.charCodeAt(0)-64,r1=+a.slice(1),c2=b.charCodeAt(0)-64,r2=+b.slice(1);T.push(p[1]?[2,Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)]:[1,c1,r1]);}
else if(w[0]!=='^'&&w[0]>='A')T.push(['w',w.toUpperCase()]);
else T.push(['o',w]);}
return T;}
const ps=T=>{let i=0;
const io=v=>T[i]?.[0]==='o'&&T[i][1]===v;
const bn=(n,o)=>()=>{let a=n();for(;T[i]&&o.includes(T[i][1]);)a=[7,T[i++][1],a,n()];return a;};
function pr(){const t=T[i++];if(!t)throw 0;
if(t[0]<3)return t;
if(t[0]==='w'){if(io('(')){i++;const a=[];if(!io(')'))do{a.push(cp());}while(io(',')&&i++);if(!io(')'))throw 0;i++;return[6,t[1],a];}return t[1]==='TRUE'||t[1]==='FALSE'?[0,t[1]==='TRUE']:[3,t[1]];}
if(t[1]==='('){const e=cp();if(!io(')'))throw 0;i++;return e;}
throw 0;}
const un=()=>{let a=io('-')||io('+')?[4,T[i++][1],un()]:pr();for(;io('%');i++)a=[5,a];return a;};
const cp=bn(bn(bn(bn(bn(un,'^'),'*/'),'+-'),'&'),'<=>=<>=');
const e=cp();if(i<T.length)throw 0;return e;}
const wb=txt=>{
const M={},Fs=[];
txt.split('\n').forEach(line=>{if(!line)return;const[ref,ct]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),f=ct[0]==='=';
const cc={c,r,f,d:[]};
if(f){cc.y=tk(ct.slice(1));cc.a=ps(cc.y);Fs.push(cc);}else cc.v=ct[0]==="'"?ct.slice(1):/^-?\d+(\.\d+)?$/.test(ct)?+ct:({TRUE:true,FALSE:false})[ct]??ct;
M[r*32+c]=cc;});
Fs.forEach(cc=>{const dp=(c,r)=>{const x=M[r*32+c];if(x&&x.f)cc.d.push(x);};cc.y.forEach(t=>{if(t[0]===1)dp(t[1],t[2]);else if(t[0]===2)for(let r=t[2],k;r<=t[4];r++)for(k=t[1];k<=t[3];k++)dp(k,r);});});
const cyc=(x,cc,s)=>x===cc||!s.has(x)&&s.add(x)&&x.d.some(y=>cyc(y,cc,s));
for(const cc of Fs){const s=new Set();if(cc.d.some(y=>cyc(y,cc,s)))cc.q=1;}
const get=(c,r)=>{const x=M[r*32+c];return!x?null:!x.f?x.v:x.q?G:x.v??=ev(x.a)??0;};
const R=n=>n[0]===2?n.slice(1):n[0]===1&&[n[1],n[2],n[1],n[2]];
const L=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
const ns=a=>{const o=[];for(const n of a){const q=R(n);if(q)for(const v of L(q)){if(K(v))return v;if(v===+v)o.push(v);}else{const v=N(ev(n));if(K(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){if(l[k]==null||v==null||K(l[k])||K(v)||rk(l[k])!==rk(v))continue;const o=C(l[k],v);if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
function fn(f,a){
const wn=i=>W(N(ev(a[i]))),ar=(l,h)=>a.length<l||a.length>h;
if(['SUM','AVERAGE','MIN','MAX'].includes(f)){const x=ns(a);if(K(x))return x;let s=0;x.forEach(v=>s+=v);return f==='SUM'?Z(s):f==='AVERAGE'?x.length?Z(s/x.length):D:x.length?Math[f==='MIN'?'min':'max'](...x):0;}
if(f==='COUNT'){let n=0;for(const x of a){const q=R(x);if(q){for(const v of L(q))if(v===+v)n++;}else{const v=ev(x);if(v!=null&&typeof N(v)=='number')n++;}}return n;}
if(f==='IF'){if(ar(2,3))return V;const c=B(ev(a[0]));if(K(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false;}
if(f==='VLOOKUP'||f==='MATCH'){const isV=f==='VLOOKUP';if(ar(2+isV,3+isV))return V;const v=ev(a[0]);if(K(v))return v;if(v==null)return A;const q=R(a[1]);if(!q)return V;const w=a.length>2||isV?wn(2):1;if(K(w))return w;if(isV){const ap=a.length>3?B(ev(a[3])):true;if(K(ap))return ap;if(w<1||w>q[2]-q[0]+1)return w<1?V:F;const k=lk(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?A:get(q[0]+w-1,q[1]+k);}const t=Math.sign(w);if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,L(q),t);return k<0?A:k+1;}
if(f==='INDEX'){if(ar(2,3))return V;const q=R(a[0]);if(!q)return V;let row=wn(1),col=1;if(K(row))return row;if(a.length>2){col=wn(2);if(K(col))return col;}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return F;return get(q[0]+col-1,q[1]+row-1);}
if(f==='CONCAT'){let s='';for(const x of a){const q=R(x);for(const v of q?L(q):[ev(x)]){const t=T(v);if(K(t))return t;s+=t;}}return s;}
if(f==='LEFT'||f==='RIGHT'){if(ar(1,2))return V;const t=T(ev(a[0]));if(K(t))return t;const n=a.length>1?wn(1):1;if(K(n))return n;if(n<0)return V;return f==='LEFT'?t.slice(0,n):n===0?'':t.slice(-n);}
if(f==='LEN'){if(ar(1,1))return V;const t=T(ev(a[0]));return K(t)?t:t.length;}
if(f==='DATE'){if(ar(3,3))return V;const p=[wn(0),wn(1),wn(2)],e=p.find(K);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5;return s>=61&&s<=2958465?s:U;}
if(f==='YEAR'||f==='MONTH'||f==='DAY'){if(ar(1,1))return V;let n=N(ev(a[0]));if(K(n))return n;if((n=Math.floor(n))<61||n>2958465)return U;const d=new Date(n*864e5-2209161600000);return f==='YEAR'?d.getUTCFullYear():f==='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
return Q;}
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return get(n[1],n[2]);
case 2:return V;
case 3:return Q;
case 4:{const v=ev(n[2]),x=N(v);return n[1]==='+'?v:K(x)?x:-x||0;}
case 5:return(x=>K(x)?x:x/100)(N(ev(n[1])));
case 6:return fn(n[1],n[2]);
case 7:{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=T(a),t=T(b);if(K(s))return s;if(K(t))return t;return s+t;}
if('<=>'.includes(op[0])){if(K(a))return a;if(K(b))return b;const o=C(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a),y=N(b);if(K(x))return x;if(K(y))return y;
if(op==='/')return y===0?D:Z(x/y);
if(op==='^'){if(!x&&!y)return U;if(!x&&y<0)return D;const p=Math.pow(x,y);return p!==p?U:Z(p);}
return Z(op==='+'?x+y:op==='-'?x-y:x*y);}}}
return Fs.map(c=>(v=>String.fromCharCode(64+c.c)+c.r+'\t'+(K(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':''+(v||0))+'\n')(get(c.c,c.r))).join('');}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
fs.readdirSync(I).forEach(id=>{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));});
