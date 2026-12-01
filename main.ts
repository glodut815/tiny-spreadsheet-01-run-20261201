import*as fs from'node:fs';
const[,,I='/input',O='/output']=process.argv;
const[D,V,R,M,W,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const X=Date.UTC(1899,11,30);
const a=s=>[s.charCodeAt()-64,+s.slice(1)];
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const P={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),:]))/y;
const K=s=>{s=s.trim();const T=[];let m;RX.lastIndex=0;while(RX.lastIndex<s.length){if(!(m=RX.exec(s)))throw 0;T.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);}return T;};
const ps=s=>{const T=K(s);let i=0;const is=v=>T[i]?.[0]==4&&T[i][1]==v;
const pr=()=>{const t=T[i++];if(!t)throw 0;if(t[0]<2)return[0,t[1]];
if(t[0]==2){const p=a(t[1]);if(is(':')){i++;const u=T[i++];if(u?.[0]!=2)throw 0;const q=a(u[1]);return[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];}return[1,p[0],p[1]];}
if(t[0]==3){if(is('(')){i++;const A=[];while(!is(')')){A.push(ex(1));if(!is(','))break;i++;}if(!is(')'))throw 0;i++;return[3,t[1],A];}return[0,{TRUE:!0,FALSE:!1}[t[1]]??M];}
const e=ex(1);if(!is(')'))throw 0;i++;return e;};
const un=()=>{if(is('-')|is('+'))return[5,T[i++][1],un()];let a=pr();while(is('%'))(i++,a=[5,'%',a]);return a;};
const ex=m=>{let a=un();while(P[T[i]?.[1]]>=m)a=[4,T[i][1],a,ex(P[T[i++][1]]+1)];return a;};
const t=ex(1);if(T[i])throw 0;return t;};
const wb=text=>{const S=[],F=[];
for(const l of text.split`\n`)if(l){const[f,s]=l.split`\t`,[c,r]=a(f),x={c,r,f};s[0]=='='?(x.a=ps(s.slice(1)),F.push(x)):x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+\.?\d*$/.test(s)?+s:s;S[r*32+c]=x;}
const w=(n,o)=>{const k=n[0];if(k==1){const g=S[n[2]*32+n[1]];g?.a&&o.push(g);}else if(k==2){for(const g of F)g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4]&&o.push(g);}else if(k!=0){for(const q of k==3?n[2]:k==4?[n[2],n[3]]:[n[2]])w(q,o);}};
const Y=new Set();
for(const f of F){const s=new Set(),t=[];w(f.a,t);while(t.length){const v=t.pop();if(v==f){Y.add(f);break;}s.has(v)||(s.add(v),w(v.a,t));}}
const N=v=>v===''+v?(m=>m?+m[1]*(m[3]?.01:1):V)(NT.exec(v)):v===+v?v:v==null?0:v?.e?v:+v;
const T=v=>v===''+v?v:v==null?'':v?.e?v:v===!!v?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>v!==''+v?v===!!v?v:v?.e?v:v==null?!1:!!v:{TRUE:!0,FALSE:!1}[(v=v.toUpperCase())]??V;
const K=v=>v===+v?0:v===''+v?1:2;
const z=v=>v===+v?0:v===''+v?'':!1;
const O=(a,b)=>{a??=z(b);b??=z(a);const x=K(a),y=K(b);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const G=x=>isFinite(x)?x:U;
const J=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const H=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(g(c,r));return o;};
const ns=A=>{const o=[];for(const a of A){const q=J(a);for(const v of q?H(q):[N(e(a))]){if(v?.e)return v;if(!q|v===+v)o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null|x?.e|K(x)!=K(v))continue;const o=O(x,v);if(t==0?o==0:t*o<=0){f=k;if(!t)return k;}else if(t)break;}return f;};
const Z=a=>{const v=N(e(a));return v?.e?v:Math.trunc(v);};
const A=(f,l,h)=>a=>a.length>=l&a.length<=h?f(a):V;
const Q=(A,g)=>{const x=ns(A);return x?.e?x:x.reduce((m,v)=>g?v>m?v:m:v<m?v:m,x[0]||0);};
const j=(A,l)=>{const t=T(e(A[0]));if(t?.e)return t;if(l==9)return t.length;const n=A.length==2?Z(A[1]):1;if(n?.e)return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):'';};
const p=(A,k)=>{const n=Z(A[0]);if(n?.e)return n;if(n<61|n>2958465)return U;const q=new Date(X+n*864e5);return q['getUTC'+['FullYear','Month','Date'][k]]()+(k==1);};
const FN={
SUM:A=>{const x=ns(A);return x?.e?x:G(x.reduce((a,b)=>a+b,0));},
AVERAGE:A=>{const x=ns(A);return x?.e?x:x.length?G(x.reduce((a,b)=>a+b,0)/x.length):D;},
MIN:A=>Q(A,0),MAX:A=>Q(A,1),
COUNT:A=>{let n=0;for(const a of A){const q=J(a);if(q){for(const v of H(q))n+=v===+v;continue;}const v=e(a);n+=v!=null&&!v?.e&&(v!==''+v|!N(v)?.e);}return n;},
IF:A(A=>{const c=B(e(A[0]));if(c?.e)return c;return c?e(A[1]):A.length==3?e(A[2]):!1;},2,3),
VLOOKUP:A(A=>{const v=e(A[0]);if(v?.e)return v;if(v==null)return W;const q=J(A[1]);if(!q)return V;const c=Z(A[2]);if(c?.e)return c;const p=A.length==4?B(e(A[3])):!0;if(p?.e)return p;if(c<1)return V;if(c+q[1]>q[3]+1)return R;q[3]=q[1];const k=L(v,H(q),p?1:0);return k<0?W:g(q[1]+c-1,q[2]+k);},3,4),
INDEX:A(A=>{const q=J(A[0]);if(!q)return V;let r=Z(A[1]),c=1;if(r?.e)return r;if(A.length==3){c=Z(A[2]);if(c?.e)return c;}else if(q[2]==q[4]&q[3]>q[1]){c=r;r=1;}const b=r<1|c<1;if(b|r+q[2]>q[4]+1|c+q[1]>q[3]+1)return b?V:R;return g(q[1]+c-1,q[2]+r-1);},2,3),
MATCH:A(A=>{const v=e(A[0]);if(v?.e)return v;if(v==null)return W;const q=J(A[1]);if(!q)return V;let t=1;if(A.length==3){t=Z(A[2]);if(t?.e)return t;t=Math.sign(t);}if(q[2]!=q[4]&q[1]!=q[3])return W;const k=L(v,H(q),t);return k<0?W:k+1;},2,3),
CONCAT:A=>{let s='';for(const a of A){const q=J(a);for(const v of q?H(q):[e(a)]){const t=T(v);if(t?.e)return t;s+=t;}}return s;},
LEFT:A(A=>j(A,1),1,2),RIGHT:A(A=>j(A,0),1,2),LEN:A(A=>j(A,9),1,1),
DATE:A(A=>{const[y,m,d]=A.map(Z),x=[y,m,d].find(e=>e?.e);if(x)return x;if(y<1900|y>9999)return U;const s=(Date.UTC(y,m-1,d)-X)/864e5;return s<61|s>2958465?U:s;},3,3),
YEAR:A(A=>p(A,0),1,1),MONTH:A(A=>p(A,1),1,1),DAY:A(A=>p(A,2),1,1),};
const g=(c,r)=>{const x=S[r*32+c];return x?x.a?Y.has(x)?C:x.v??(x.v=e(x.a)??0):x.v:null;};
const e=n=>{const k=n[0];if(k<2)return k?g(n[1],n[2]):n[1];if(k==2)return V;
if(k==5){const v=e(n[2]),x=N(v);if(n[1]=='+')return v;if(x?.e)return x;return n[1]=='%'?x/100:x?-x:0;}
if(k==3)return(FN[n[1]]||(_=>M))(n[2]);
const a=e(n[2]),b=e(n[3]),o=n[1];
if(o=='&'){const s=T(a),t=T(b);return s?.e?s:t?.e?t:s+t;}
if(P[o]==1){if(a?.e)return a;if(b?.e)return b;const c=O(a,b);return o=='='?c==0:o=='<>'?c!=0:eval(`c${o}0`);}
const x=N(a),y=N(b);if(x?.e)return x;if(y?.e)return y;
if(o=='/')return y==0?D:G(x/y);
return o=='+'?G(x+y):o=='-'?G(x-y):o=='*'?G(x*y):x==0&y==0?U:x==0&y<0?D:x**y!=x**y?U:G(x**y);};
const m=v=>v?.e?v.e:v===''+v?JSON.stringify(v):v===!!v?v?'TRUE':'FALSE':''+v;
return F.map(x=>x.f+'\t'+m(g(x.c,x.r))+'\n').join('');};
for(const id of fs.readdirSync(I)){const p=O+'/'+id;fs.mkdirSync(p,{recursive:!0});fs.writeFileSync(p+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt')+''));}
