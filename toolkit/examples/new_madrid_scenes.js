// ===== THE NIGHT THE MISSISSIPPI RAN BACKWARD (New Madrid 1811–1812) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
const E_=(B,o)=>Object.assign({},B,o);
const TEXC=new Map();function textTex(key,w,h,f){if(!TEXC.has(key))TEXC.set(key,mkCanvas(w,h,f));useTex(key,TEXC.get(key));}
const SUN={sky:[.9,.9,.92],gnd:[.55,.52,.45],sunC:[1,.95,.84],sunD:[-.4,.78,.55],fog:[.84,.88,.93],fogD:.003,skyTop:[.28,.55,.92],clouds:.35,toon:.12};
const DAWN={sky:[.95,.86,.8],gnd:[.55,.48,.42],sunC:[1,.86,.66],sunD:[.7,.45,.5],fog:[.96,.84,.74],fogD:.004,skyTop:[.36,.5,.82],clouds:.45,toon:.12};
const NIGHT={sky:[.52,.58,.8],gnd:[.3,.32,.4],sunC:[.72,.78,1.0],sunD:[.35,.7,.45],fog:[.12,.16,.3],fogD:.006,skyTop:[.03,.05,.14],clouds:.12,cloudC:[.3,.34,.5],toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.84,.8,.74],gnd:[.5,.44,.38],sunC:[.75,.7,.62],sunD:[-.3,.85,.4],fog:[.4,.36,.32],fogD:.008,plC:[1,.9,.72],plR:9,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R,y0){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=.15+r()*1.2;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,(y0||0)+Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,.95],u:1,id:0,noShadow:1,noInk:1});}}
let GK='';function ground(key,hf,c,box,pat,ps,force){if(GK!==key||force){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
const WOOD=[.5,.34,.2],LOG=[.52,.36,.22],STONE=[.66,.58,.5],SAND=[.82,.74,.56],MUD=[.42,.34,.24];
// ---------- people ----------
const SET=[{coat:[.52,.38,.24],shirt:[.88,.82,.7],pants:[.32,.26,.2],hat:'flat',hatc:[.3,.22,.14]},{coat:[.3,.36,.28],shirt:[.92,.88,.8],pants:[.36,.3,.24]},{dress:[.5,.32,.28],hat:'wrap',hatc:[.92,.88,.8]},{coat:[.25,.3,.45],shirt:[.92,.9,.84],pants:[.42,.36,.28],hat:'flat',hatc:[.2,.16,.12]},{dress:[.32,.4,.52],hat:'wrap',hatc:[.95,.92,.86]},{coat:[.55,.25,.2],shirt:[.9,.86,.78],pants:[.3,.28,.25],jacket:false}];
function setl(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({shoes:[.2,.14,.1],hair:HAIRS[i%4],seed:30+i*7},SET[i%6],o));}
// ---------- props ----------
// log cabin: P at floor centre, door faces +z. o.fall 0..1 chimney collapse, o.lit window glow
function cabin(P,o){o=o||{};const w=4.2,d=3.6,n=8,r=.15;
 draw(BOX,{P,p:[0,-.4,0],s:[w+.3,.9,d+.3],c:[.5,.48,.45],pat:6,patS:3});
 for(let i=0;i<n;i++){const y=.12+i*r*1.85;const off=(i%2)*.06;
  for(const sd of[-1,1]){draw(CYL,{P,p:[-w/2-.25,y,sd*d/2],r:[0,0,-Math.PI/2],s:[r,w+.5,r],c:i%2?LOG:mix3(LOG,[0,0,0],.12),pat:2,patS:2});
   draw(CYL,{P,p:[sd*w/2,y+r*.92,-d/2-.25],r:[Math.PI/2,0,0],s:[r,d+.5,r],c:i%2?mix3(LOG,[0,0,0],.08):LOG,pat:2,patS:2});}}
 const h=.12+n*r*1.85;
 for(const sd of[-1,1])draw(BOX,{P,p:[sd*w/4,h+.55,0],r:[0,0,-sd*.5],s:[w/2+.7,.12,d+.8],c:[.42,.3,.2],pat:4,patS:2});
 draw(PRISM,{P,p:[0,h-.02,d/2+.02],s:[w,1.05,.05],c:LOG,pat:2,patS:2});draw(PRISM,{P,p:[0,h-.02,-d/2-.02],s:[w,1.05,.05],c:LOG,pat:2,patS:2});
 // door + window
 draw(BOX,{P,p:[.9,.85,d/2+.16],s:[.9,1.7,.05],c:[.36,.22,.13],pat:2,patS:5});
 draw(BOX,{P,p:[-1.0,1.15,d/2+.16],s:[.8,.7,.05],c:o.lit?[1,.78,.42]:[.2,.24,.3],u:o.lit?1:0,noInk:1});draw(BOX,{P,p:[-1.0,1.15,d/2+.19],s:[.05,.7,.04],c:[.3,.2,.12]});draw(BOX,{P,p:[-1.0,1.15,d/2+.19],s:[.8,.05,.04],c:[.3,.2,.12]});
 // stone chimney on -x side: 9 blocks; fall makes upper blocks topple outward
 const f=o.fall||0;for(let i=0;i<10;i++){const y=.2+i*.42;const rr=rnd(i*13+5);const q=clamp(f*1.6-(9-i)*.08,0,1)*(i>2?1:0);
  const px=-w/2-.45-q*(1.2+i*.35)*(1+rr()*.4),py=Math.max(.18,y-q*q*y),pz=(rr()-.5)*q*2;
  draw(BOX,{P,p:[px,py,pz],r:[q*rr()*3,q*rr()*2,q*(1.4+rr())],s:[.8-(i>6?.12:0),.42,.8-(i>6?.12:0)],c:mix3(STONE,[0,0,0],rr()*.15),pat:6,patS:3});}}
function flatboat(P,o){o=o||{};draw(BOX,{P,p:[0,.25,0],s:[2.6,.6,7],c:[.46,.33,.2],pat:2,patS:2});draw(BOX,{P,p:[0,.57,0],s:[2.4,.05,6.8],c:[.58,.43,.27],pat:2,patS:2});
 draw(BOX,{P,p:[0,1.05,.8],s:[2.2,.95,3.4],c:[.52,.38,.24],pat:2,patS:2.5});draw(BOX,{P,p:[0,1.58,.8],s:[2.5,.1,3.7],c:[.4,.28,.18],pat:2,patS:2});
 lineC(P,[0,1.0,-2.8],[0,.2,-6.3],.06,[.45,.32,.2]);draw(BOX,{P,p:[0,.2,-6.3],s:[.08,.5,.9],c:[.45,.32,.2]});
 for(let i=0;i<3;i++)barrel(cxf(P,xf([-.7+i*.7,.6,-1.8])));}
function arrow3(p,dirYaw,len,c,a,k){k=k||1;const P=xf(p,[0,dirYaw,0]);draw(BOX,{P,p:[0,0,len/2-.4*k],s:[.32*k,.12*k,len-.8*k],c,u:1,a:a,noInk:1,noShadow:1});draw(CONE,{P,p:[0,0,len-.8*k],r:[Math.PI/2,0,0],s:[.75*k,.9*k,.12*k],c,u:1,a:a,noInk:1,noShadow:1});}
function moon(p,k){draw(SPH,{p,s:[k,k,k],c:[1,.98,.88],u:1,noInk:1,noShadow:1});draw(SPH,{p,s:[k*1.6,k*1.6,k*1.6],c:[.7,.75,1],u:1,a:.12,noInk:1,noShadow:1});}
function dust(c0,n,t,spread,col,a,seed){const r=rnd(seed||7);for(let i=0;i<n;i++){const q=(t*.35+r())%1;const ang=r()*6.28,rad=spread*(.3+q);draw(SPHL,{p:[c0[0]+Math.cos(ang)*rad,c0[1]+q*spread*.8+r()*.4,c0[2]+Math.sin(ang)*rad],s:[.35+q*.9,.35+q*.9,.35+q*.9],c:col||[.75,.68,.56],a:(a||.35)*(1-q),u:1,noInk:1,noShadow:1});}}
// ---------- terrain ----------
function hfBank(x,z){const d=Math.abs(x)-14-2*Math.sin(z*.05);return d<0?-1.6:Math.min(1.2,-1.6+ss(0,5,d)*2.4+.3*Math.sin(x*.3)*Math.cos(z*.23));}
function riverSet(sh){ground('bank',hfBank,[.42,.56,.3],[-90,90,-120,60],1,1.1);draw(BOX,{p:[0,-1.0,-30],s:[200,1,260],c:[.16,.3,.3],pat:5,patS:.35,g:.6,noShadow:1});
 const r=rnd(11);for(let i=0;i<26;i++){const sd=i%2?1:-1;const x=sd*(19+r()*22),z=-100+i*6+r()*4;if(sh&&sd>0&&x<36&&z>-22&&z<20)continue;tree(xf([x,groundY(hfBank,x,z,1,1),z]),1.1+r()*.5,null,i%3?'broad':'pine');}}
function hfField(x,z){return .25*Math.sin(x*.15)*Math.cos(z*.12)+.1*Math.sin(x*.5+z*.3);}
function hfRoll(t,amp){return (x,z)=>hfField(x,z)+amp*Math.sin(z*.55+x*.12-t*5.5)*.6+amp*.25*Math.sin(x*.4-t*4);}
function forestRing(seed,R0,R1,n,hf){const r=rnd(seed);for(let i=0;i<n;i++){const a=r()*6.28,rad=R0+r()*(R1-R0);const x=Math.cos(a)*rad,z=Math.sin(a)*rad;tree(xf([x,(hf?hf(x,z):0)-.1,z]),1+r()*.5,null,r()<.4?'pine':'broad');}}
// ---------- maps ----------
const MISS=[[-93.3,45],[-91.2,43.8],[-90.6,41.5],[-91.4,40.4],[-90.2,38.7],[-89.18,37.0],[-89.53,36.59],[-89.9,35.8],[-90.05,35.15],[-91.06,33.4],[-90.9,32.35],[-91.6,31.0],[-91.19,30.45],[-90.07,29.95],[-89.4,29.1]];
const OHIO=[[-80.0,40.44],[-80.7,40.07],[-81.45,39.4],[-82.45,38.42],[-83.0,38.7],[-84.51,39.1],[-85.76,38.25],[-86.5,37.9],[-87.57,37.97],[-88.6,37.08],[-89.18,37.0]];
const MISSO=[[-90.2,38.8],[-92.17,38.57],[-94.58,39.1],[-95.9,41.26],[-97.4,42.8]];
function mkMap(lo0,lo1,la0,la1,w,h,extra){return mkCanvas(w,h,(g,W_,H_)=>{const X=lo=>(lo-lo0)/(lo1-lo0)*W_,Y=la=>(la1-la)/(la1-la0)*H_;g.fillStyle='#bcd3d6';g.fillRect(0,0,W_,H_);
 g.fillStyle='#efe3c8';g.strokeStyle='#6b5a3e';g.lineWidth=3;LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));});g.closePath();g.fill();g.stroke();});
 g.strokeStyle='rgba(80,90,100,.18)';g.lineWidth=2;for(let lo=Math.ceil(lo0/5)*5;lo<=lo1;lo+=5){g.beginPath();g.moveTo(X(lo),0);g.lineTo(X(lo),H_);g.stroke();}for(let la=Math.ceil(la0/5)*5;la<=la1;la+=5){g.beginPath();g.moveTo(0,Y(la));g.lineTo(W_,Y(la));g.stroke();}
 g.strokeStyle='#4f8fb8';g.lineJoin='round';g.lineCap='round';for(const[rv,lw]of[[MISS,9],[OHIO,7],[MISSO,6]]){g.lineWidth=lw;g.beginPath();rv.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.stroke();}
 if(extra)extra(g,X,Y);g.strokeStyle='#8a6a2a';g.lineWidth=14;g.strokeRect(7,7,W_-14,H_-14);});}
const M1={lo0:-98,lo1:-70,la0:28,la1:44.5};const M1W=16,M1H=M1W*(M1.la1-M1.la0)/((M1.lo1-M1.lo0)*.8);
const MAP1=mkMap(M1.lo0,M1.lo1,M1.la0,M1.la1,2048,Math.round(2048*M1H/M1W),(g,X,Y)=>{g.font='600 40px "DejaVu Serif"';g.fillStyle='rgba(60,50,35,.75)';g.textAlign='center';g.fillText('MISSISSIPPI',X(-91.9),Y(33.2));g.fillText('OHIO',X(-86.3),Y(38.6));g.fillText('ATLANTIC',X(-72.5),Y(32));});
function m1(lon,lat){return[-M1W/2+(lon-M1.lo0)/(M1.lo1-M1.lo0)*M1W,0,-M1H/2+(M1.la1-lat)/(M1.la1-M1.la0)*M1H];}
const M2={lo0:-130,lo1:-60,la0:22,la1:52};const M2W=20,M2H=M2W*(M2.la1-M2.la0)/((M2.lo1-M2.lo0)*.78);
const MAP2=mkMap(M2.lo0,M2.lo1,M2.la0,M2.la1,2048,Math.round(2048*M2H/M2W),null);
function m2(lon,lat){return[-M2W/2+(lon-M2.lo0)/(M2.lo1-M2.lo0)*M2W,0,-M2H/2+(M2.la1-lat)/(M2.la1-M2.la0)*M2H];}
const PLATE=[[-127,51],[-125.5,48],[-125,44.5],[-124.8,41],[-124.3,40.3],[-123.2,38.6],[-122.4,37.4],[-120.8,35.4],[-118.5,34.2],[-116.5,32.8],[-115.2,32],[-114.3,30.6],[-112.5,28.4],[-110,25.6],[-108,23.2]];
function mapTable(tex,key,w,h){draw(BOX,{p:[0,-.2,0],s:[w+1.2,.4,h+1.2],c:WOOD,pat:2,patS:1});useTex(key,tex);draw(QUAD,{p:[0,.003,0],r:[-Math.PI/2,0,0],s:[w,h,1],c:[.95,.93,.9],tex:3,u:1,noInk:1});draw(BOX,{p:[0,-.5,0],s:[70,.2,50],c:[.42,.3,.22],pat:2,patS:1.5});}
function ringAt(p,r,a,c){if(a<=0)return;draw(TUBE,{p:[p[0],.02,p[2]],s:[r,.03,r],c:c||[1,.7,.15],u:1,a,noInk:1,noShadow:1});draw(TUBE,{p:[p[0],.02,p[2]],s:[r*.985,.035,r*.985],c:[1,.85,.45],u:1,a:a*.6,noInk:1,noShadow:1});}
function pinAt(p,h,c,g){draw(CYL,{p:[p[0],0,p[2]],s:[.025,h,.025],c:[.3,.25,.2]});draw(SPH,{p:[p[0],h,p[2]],s:[.1,.1,.1],c:c||[1,.71,.18],gold:g||0});}
// ================= SCENES =================
const NM=[-89.53,36.59];
function sGlobe(t){const k=ease(ss(0,1.4,t));env({...SPACE,eye:[0,0,lerp(6.2,3.4,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),NM[0],NM[1],(1-k)*2.0,ss(.4,1.1,t));stars(90,40);}
// 1. flatboat on the Mississippi (hook)
function sBoatWide(t){const k=ease(ss(0,3.2,t));const bz=-20+t*1.0-ss(1.6,3.1,t)*2.2;const E=[lerp(9,6.5,k),lerp(4.2,2.6,k),bz+lerp(14,11,k)],TG=[0,1.2,bz];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,bz],r:12}}));riverSet();
 const yaw=lerp(0,.5,ss(1.8,3.2,t)),bob=Math.sin(TIME*1.7)*.06;const P=xf([0,-1.05+bob,bz],[0,yaw,Math.sin(TIME*1.3)*.02]);flatboat(P);
 setl(cxf(P,xf([.4,.6,-2.6],[0,Math.PI*.85,0])),0,{armR:[-1.6,0,.3],elbowR:.2,head:[0,-.4,0],mouthO:t>2?1:0,gold:t>2?.5:0});setl(cxf(P,xf([-.6,.6,-.9],[0,Math.PI,0])),3,{armL:[-.3,0,-.2],worry:t>2?1:0,head:[.1,.3,0]});
 if(t>1.8){const a=ss(1.8,2.3,t)*.85;for(let i=0;i<3;i++)arrow3([-6+i*6,-.4,bz-8+((TIME*3+i*3)%6)],Math.PI,5,[1,.72,.2],a,1.1);}}
function sBoatClose(t){const k=ease(ss(0,2.5,t));const an=lerp(-.35,.25,k);const E=[Math.sin(an)*6.2,lerp(2.4,2.1,k),-3+-Math.cos(an)*6.2],TG=[0,1.3,-3.0];
 env(E_(SUN,{eye:E,tgt:TG,fov:40,far:900,shadow:{c:[0,0,-2],r:6},dof:[6,4]}));riverSet();
 const bob=Math.sin(TIME*1.7)*.06;const P=xf([0,-1.05+bob,0],[0,0,Math.sin(TIME*1.3)*.025]);flatboat(P);
 setl(cxf(P,xf([.6,.6,-3.3],[0,Math.PI+.4,0])),0,{armR:[-1.6,0,.3],elbowR:.2,head:[0,-.3,0],mouthO:1,worry:1,gold:.45});setl(cxf(P,xf([-.7,.6,-3.0],[0,Math.PI-.3,0])),3,{armL:[-2.2,0,-.3],elbowL:.3,worry:1,mouthO:1});
 const a=ss(.3,.8,t)*.9;for(let i=0;i<2;i++)arrow3([-3.5+i*7,-.35,-4+((TIME*3+i*3)%6)],Math.PI,4,[1,.72,.2],a,.9);}
// 2. night cabin, 2 a.m.
function frontier(hf,key,force){ground(key||'fld',hf||hfField,[.38,.5,.3],[-70,70,-70,70],1,1.1,force);}
function sNight(t){const k=ease(ss(0,3.8,t));const E=[lerp(-9.5,-7.5,k),lerp(3.4,2.8,k),lerp(13.5,11,k)],TG=[-.5,1.6,0];
 env(E_(NIGHT,{eye:E,tgt:TG,fov:44,far:900,plP:[-1,1.3,3],plR:5,plC:[1,.75,.4],shadow:{c:[0,0,0],r:9}}));frontier();stars(140,120,0);moon([40,60,-90],5);
 cabin(xf([0,hfField(0,0),0]),{lit:t<2.4});forestRing(5,14,40,34,hfField);fence(xf([3.5,0,4.5],[0,.4,0]),5,{c:[.5,.4,.3]});draw(BOX,{p:[-4,.15,3],s:[1.2,.6,.8],c:[.5,.4,.3],pat:2});
 if(t>2.4){for(let i=0;i<3;i++){const q=((t-2.4)*.5+i*.33)%1;draw(SPHL,{p:[-2.6+q*.3,4.6+q*2.2,-.2],s:[.25+q*.4,.25+q*.4,.25+q*.4],c:[.7,.72,.8],a:.25*(1-q),noInk:1,noShadow:1});}}}
// 3. the ground rolls like the sea
function sRoll(t){const amp=ss(0,.6,t)*1.0;const hf=hfRoll(TIME,amp);const k=ease(ss(0,2.7,t));const sh=amp*.12;const E=[lerp(-11,-13,k)+Math.sin(TIME*23)*sh,lerp(4.5,5.5,k)+Math.sin(TIME*31)*sh,lerp(10,12,k)],TG=[0,1.0,-2];
 env(E_(NIGHT,{eye:E,tgt:TG,fov:46,far:900,shadow:{c:[0,0,-2],r:14}}));frontier(hf,'roll',true);stars(140,120,0);moon([40,60,-90],5);
 const y0=hf(0,0),sx=(hf(.5,0)-hf(-.5,0)),sz=(hf(0,.5)-hf(0,-.5));cabin(xf([0,y0,0],[sz*.9,0,-sx*.9]),{});
 const r=rnd(9);for(let i=0;i<14;i++){const x=-18+r()*36,z=-25+r()*18;if(Math.abs(x)<5&&z>-6)continue;const y=hf(x,z),sl=hf(x+.5,z)-hf(x-.5,z);tree(xf([x,y-.1,z],[0,0,-sl*1.4]),1.1+r()*.4,null,'broad');}
 fence(xf([3.5,hf(3.5,4.5),4.5],[0,.4,(hf(4,4.5)-hf(3,4.5))*.8]),5,{c:[.5,.4,.3]});}
// 4. cabins crack, trees snap
function sCrack(t){const k=ease(ss(0,2.8,t));const sh=.05;const E=[lerp(-4.5,-3.5,k)+Math.sin(TIME*29)*sh,lerp(4.2,3.6,k)+Math.sin(TIME*37)*sh,lerp(17.5,16,k)],TG=[-4.4,2.0,-1];
 env(E_(NIGHT,{eye:E,tgt:TG,fov:46,far:900,plP:[-1,2.5,4],plR:7,plC:[.75,.8,1],shadow:{c:[-1,0,0],r:7}}));frontier();stars(140,120,0);moon([40,60,-90],5);
 const wob=Math.sin(TIME*14)*.025;cabin(xf([0,hfField(0,0),0],[wob,0,wob*.6]),{fall:ss(.2,1.6,t)});
 const fx=-7.2,fz=-1;const q=ease(ss(1.4,2.5,t));draw(CYL,{p:[fx,hfField(fx,fz),fz],s:[.32,1.3,.32],c:[.4,.28,.18],pat:2,patS:4});tree(xf([fx,hfField(fx,fz)+1.2,fz],[0,0,q*1.35]),1.0,null,'broad');
 for(let i=0;i<8;i++){const rr=rnd(i+40);const qq=ss(1.4,2.2,t);if(qq>0&&qq<1)draw(SPHL,{p:[fx+rr()*1.2-.6,1.3+qq*rr()*2,fz+rr()-.5],s:[.08,.08,.08],c:[.75,.6,.4],noInk:1});}
 const run=ss(1.0,2.8,t);setl(xf([lerp(.9,2.5,run),hfField(1,2),lerp(2.0,4.8,run)],[0,.5,0]),2,{walk:1,phase:TIME*9,armL:[-1.6,0,-.3],elbowL:.6,mouthO:1,worry:1});}
// 5. sand blows
function sSand(t){const k=ease(ss(0,3.4,t));const E=[lerp(-10,-7.5,k),lerp(2.2,2.8,k),lerp(12,9.5,k)],TG=[-.5,4.2,-6];
 env(E_(DAWN,{eye:E,tgt:TG,fov:46,far:900,shadow:{c:[0,0,-4],r:16}}));frontier((x,z)=>hfField(x,z)*.6,'fld2');forestRing(8,22,50,30,null);
 const F=[[-4,-6,.1],[3.5,-3,.6],[0,-12,1.1],[7,-10,1.6]];
 F.forEach(([x,z,t0],j)=>{const a=ss(t0,t0+.4,t);draw(BOX,{p:[x,.02,z],r:[0,j*.7,0],s:[6,.08,.7*a+.01],c:[.18,.14,.1],noInk:1,noShadow:1});draw(CYL,{p:[x,.01,z],s:[2.4*a+.01,.06,2.4*a+.01],c:SAND,pat:7,noShadow:1});
  if(a<=0)return;const r=rnd(j*31+3);const H=(7+j%2*2)*a;
  for(let i=0;i<320;i++){const ph=((t-t0)*.8+r())%1;const vx=(r()-.5)*1.2,vz=(r()-.5)*1.2;const y=H*(1-(1-ph)*(1-ph))*(ph<.8?1:1-(ph-.8)*2.5);
   draw(SPHL,{p:[x+vx*ph*2.4,y,z+vz*ph*2.4],s:[.075,.075,.075].map(v=>v*(.6+r()*.8)),c:r()<.35?[.82,.88,.94]:mix3(SAND,[0,0,0],r()*.2),noInk:1,noShadow:1});}});
 setl(xf([-5.2,0,-1.2],[0,2.6,0]),1,{armR:[-2.2,0,.3],elbowR:.4,mouthO:1,worry:1});setl(xf([-4.0,0,-.3],[0,2.9,0]),4,{armL:[-1.2,0,-.3],elbowL:.6});}
// 6. New Madrid town by the river (aerial)
function townHouses(destroy,t){const H=[[22,-14,0],[22,-7,.4],[23,1,.15],[22,8,.6],[29,-11,.3],[29.5,-3,.8],[30,5,.25],[29,12,.5]];
 H.forEach(([x,z,d0],i)=>{const q=destroy?ease(ss(.4+d0,1.6+d0,t)):0;const y=groundY(hfBank,x,z,3.4,4);const sh=destroy&&q<1?Math.sin(TIME*17+i)*.03:0;
  house(xf([x+sh,y-q*1.1,z],[q*(i%2?.25:-.2),Math.PI/2+.1*(i%3),q*(i%2?-.3:.28)+sh]),{w:3.4,d:4,floors:1,style:'wood',wall:[[.72,.58,.42],[.6,.48,.36],[.78,.68,.52]][i%3],roof:[.36,.3,.26],trim:[.9,.86,.78]});
  if(destroy&&q>0&&q<1)dust([x,y,z],8,t+i,2.5,[.72,.64,.52],.35,i+3);});
 draw(BOX,{p:[16.8,-.9,-2],s:[3,.25,10],c:[.5,.36,.22],pat:2,patS:2});for(let i=0;i<5;i++)draw(CYL,{p:[15.6+i%2*2.4,-2,-6+i*2.4],s:[.12,1.4,.12],c:[.4,.28,.18]});
 fence(xf([26,.6,-17]),8,{c:[.55,.45,.32]});}
function sTown(t){const k=ease(ss(0,4,t));const E=[lerp(-8,-3,k),lerp(24,17,k),lerp(30,24,k)],TG=[lerp(16,20,k),0,lerp(-4,-1,k)];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[22,0,0],r:22}}));riverSet(1);townHouses(false,t);
 const P=xf([4,-1.05+Math.sin(TIME*1.7)*.05,-4+t*.8],[0,.1,0]);flatboat(P);
 for(let i=0;i<3;i++)setl(xf([24-i*1.4+t*.7*(i%2?1:-1),groundY(hfBank,24,-3+i*2,.5,.5),-3+i*2.2],[0,i%2?Math.PI/2:-Math.PI/2,0]),i+1,{walk:1,phase:TIME*6.5+i});}
// 7. three giant quakes: stone tablets
function tabTex(i){const D=[['16 DEC','1811','≈ 7.5'],['23 JAN','1812','≈ 7.3'],['7 FEB','1812','≈ 7.5']][i];const key='tab'+i;textTex(key,400,600,(g,w,h)=>{g.fillStyle='#d9d2c4';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.05)';for(let j=0;j<400;j++)g.fillRect((j*97)%w,(j*61)%h,4,4);
 g.fillStyle='#0E1B2C';g.textAlign='center';g.textBaseline='middle';g.font='700 76px Cinzel';g.fillText(D[0],w/2,120);g.font='700 110px Cinzel';g.fillText(D[1],w/2,250);g.fillStyle='#9a6a12';g.fillRect(70,330,w-140,6);
 g.fillStyle='#4a3b2a';g.font='700 42px Montserrat';g.fillText('MAGNITUDE',w/2,410);g.fillStyle='#b37a10';g.font='700 100px Cinzel';g.fillText(D[2],w/2,505);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);});return key;}
function sStones(t){const fx=lerp(lerp(-2.4,0,ease(ss(2.6,3.4,t))),2.4,ease(ss(4.6,5.3,t)));const E=[fx+.3+t*.12,1.7,10.2-t*.15],TG=[fx+.9,.75,0];
 env(E_(DAWN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:9}}));ground('fld3',(x,z)=>hfField(x,z)*.4,[.42,.55,.3],[-70,70,-70,70],1,1.1);forestRing(13,14,40,30,null);
 const up=[ss(0,.8,t),ss(2.9,3.7,t),ss(4.95,5.7,t)];for(let i=0;i<3;i++){const u=ease(up[i]);if(u<=0)continue;const x=-2.6+i*2.6;const sh=up[i]<1?Math.sin(TIME*40)*.04:0;const P=xf([x+sh,-3.5+u*3.5,0],[0,(1-i)*.12,0]);
  draw(BOX,{P,p:[0,1.6,-.15],s:[1.9,3.2,.3],c:[.62,.6,.56],pat:6,patS:2,gold:i===2&&t>5.7?.5:0});const key=tabTex(i);draw(QUAD,{P,p:[0,1.6,.005],s:[1.74,2.6,1],c:[1,1,1],tex:3,noInk:1});
  if(up[i]>0&&up[i]<1){const r=rnd(i*9+4);for(let j=0;j<24;j++){const q=(up[i]*2+r())%1;draw(SPHL,{p:[x+(r()-.5)*2.4,q*1.2*(1-q)*3,.4+r()*.8],s:[.09,.09,.09],c:[.5,.42,.32],noInk:1,noShadow:1});}}}
 camPlaque(E,TG,5.6,.62,.45,.3,Math.round(lerp(0,1,ss(.3,.8,t))+ss(3.0,3.6,t)+ss(5.0,5.6,t)),1,'GIANT QUAKES');}
// 8. biggest quake destroys the town
function sDestroy(t){const k=ease(ss(0,4.6,t));const sh=.08*(1-ss(3.5,4.6,t));const E=[lerp(2,6,k)+Math.sin(TIME*27)*sh,lerp(9,10,k)+Math.sin(TIME*33)*sh,lerp(18,20,k)],TG=[25,1,-1];
 env(E_(DAWN,{eye:E,tgt:TG,fov:46,far:900,shadow:{c:[25,0,0],r:16}}));riverSet(1);townHouses(true,t);
 for(let i=0;i<4;i++){const run=ss(.6,4.6,t);setl(xf([lerp(26,36,run)-i*1.2,groundY(hfBank,30,0,.5,.5),-6+i*3.5],[0,Math.PI/2,0]),i,{walk:1,phase:TIME*9+i,mouthO:1,worry:1});}}
// 9. waves rush upstream
function sWave(t){const k=ease(ss(0,3.3,t));const wz=lerp(10,-22,ss(.2,3.2,t));const E=[lerp(16,13,k),lerp(5,4,k),lerp(16,10,k)],TG=[0,0,lerp(4,-10,k)];
 env(E_(SUN,{eye:E,tgt:TG,fov:46,far:900,shadow:{c:[0,0,-6],r:20}}));riverSet();
 draw(CYL,{p:[0,-1.5,wz],r:[0,0,Math.PI/2],s:[2.2,30,2.2],c:[.3,.42,.38],pat:5,patS:.35,g:.6,noShadow:1});
 draw(CYL,{p:[-15,.45,wz+.7],r:[0,0,-Math.PI/2],s:[.32,30,.32],c:[.95,.97,1],noInk:1,noShadow:1});const r=rnd(5);for(let i=0;i<60;i++){const x=-14.5+i*.48;draw(SPHL,{p:[x,.55+r()*.25+Math.sin(TIME*6+i)*.08,wz+.5+r()*.6],s:[.3,.2,.3],c:[.97,.98,1],noInk:1,noShadow:1});}
 const bz=lerp(-6,-9,ss(1.6,3,t)+ (wz<-4?0:0));const lift=Math.max(0,1-Math.abs(wz-(-6))/3);const P=xf([3,-1.05+lift*1.2,bz],[lift*.25,.3,0]);flatboat(P);
 arrow3([-6,2.2,wz+3],Math.PI,6,[1,.72,.2],.9,1.4);}
// 10. diagram: normal flow vs wave
function sDiagram(t){const k=ease(ss(0,3.2,t));const E=[0,lerp(30,27,k),lerp(10,8,k)],TG=[0,0,-6];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:false,desat:.25}));riverSet();
 const a1=ss(0,.4,t)*(1-ss(1.3,1.6,t)*.55);for(let i=0;i<3;i++)arrow3([-7+i*7,0,-24+((TIME*4+i*4)%12)],0,5,[.55,.8,1],a1,1.3);
 const w=ss(1.2,3.2,t);if(w>0){const wz=lerp(4,-22,w);draw(BOX,{p:[0,-.2,wz],s:[28,.2,.8],c:[.95,.97,1],u:1,a:.9,noInk:1,noShadow:1});for(let i=0;i<3;i++)arrow3([-7+i*7,.3,wz-1],Math.PI,5,[1,.72,.2],.95,1.3);}}
// 11. ground sinks: cutaway diorama
function dioramaBlock(x0,x1,top,bot,z0,z1,grass){const w=x1-x0,d=z1-z0;const lay=[[.55,.42,.28],[.66,.52,.34],[.5,.38,.26],[.6,.46,.3]];const n=4,hh=(top-bot)/n;
 for(let i=0;i<n;i++)draw(BOX,{p:[(x0+x1)/2,top-hh*(i+.5),(z0+z1)/2],s:[w,hh,d],c:lay[i],pat:7,patS:1.2});if(grass)draw(BOX,{p:[(x0+x1)/2,top+.06,(z0+z1)/2],s:[w,.12,d],c:[.42,.6,.3],pat:1,patS:1.2});}
function sinkSet(dropT,water,t){const drop=ease(dropT)*2.4;const sh=dropT>0&&dropT<1?Math.sin(TIME*35)*.05:0;
 dioramaBlock(-9,-3,0,-5,-4,4,1);dioramaBlock(3,9,0,-5,-4,4,1);dioramaBlock(-3+sh,3+sh,-drop,-5,-4,4,1);
 const r=rnd(4);for(let i=0;i<14;i++){const x=-8.5+r()*17,z=-3.5+r()*7;const inMid=Math.abs(x)<2.6;if(Math.abs(Math.abs(x)-3)<.5)continue;const y=inMid?-drop:0;
  if(inMid){draw(CYL,{p:[x+sh,y,z],s:[.16,2.2,.16],c:[.45,.32,.2],pat:2,patS:4});draw(CONE,{p:[x+sh,y,z],s:[.35,.6,.35],c:[.45,.32,.2]});tree(xf([x+sh,y+1.6,z]),.6,[.35,.55,.3],'broad');}
  else tree(xf([x,y,z]),.8+r()*.3,null,r()<.5?'pine':'broad');}
 if(water>0){const h=-drop+.05+water*2.2;draw(BOX,{p:[0,(-drop+h)/2,0],s:[5.96,Math.max(.02,h+drop),7.96],c:[.25,.45,.55],pat:5,patS:.5,g:.6,a:.88,noShadow:1});}}
function sSink(t){const k=ease(ss(0,3.2,t));const E=[lerp(-3,0,k),lerp(7.5,6.5,k),lerp(17,15,k)],TG=[0,-.8,0];
 env(IN({noSky:0,eye:E,tgt:TG,fov:44,far:900,sky:[.9,.9,.92],gnd:[.55,.52,.45],sunC:[1,.95,.84],sunD:[-.4,.78,.55],fog:[.9,.88,.84],fogD:.002,shadow:{c:[0,-1,0],r:12},bg:[.93,.9,.84]}));
 draw(BOX,{p:[0,-5.3,0],s:[40,.4,30],c:[.85,.82,.76]});sinkSet(ss(.3,2.4,t),0,t);if(t>.3&&t<2.6)dust([0,-1,0],14,TIME,3,[.7,.6,.45],.3,9);}
function sLake(t){const k=ease(ss(0,3.3,t));const E=[lerp(0,4,k),lerp(6.5,4.5,k),lerp(15,13,k)],TG=[0,-1.2,0];
 env(IN({noSky:0,eye:E,tgt:TG,fov:44,far:900,sky:[.9,.9,.92],gnd:[.55,.52,.45],sunC:[1,.95,.84],sunD:[-.4,.78,.55],fog:[.9,.88,.84],fogD:.002,shadow:{c:[0,-1,0],r:12},bg:[.93,.9,.84]}));
 draw(BOX,{p:[0,-5.3,0],s:[40,.4,30],c:[.85,.82,.76]});sinkSet(1,ease(ss(0,2.2,t)),t);}
// 12. map: shock rings travel far
function mapEnv(E,TG){env(IN({eye:E,tgt:TG,fov:40,plP:[TG[0],6,TG[2]+3],plR:16,plC:[1,.95,.85],sky:[.9,.86,.8],shadow:{c:TG,r:8}}));}
function rings(t,t0){const p=m1(NM[0],NM[1]);for(let i=0;i<4;i++){const q=((t-t0)*.45+i*.25)%1;if(t<t0+i*.55)continue;ringAt(p,.3+q*9,.8*(1-q));}pinAt(p,.55,null,.6);}
function sMapRings(t){const k=ease(ss(0,1.6,t));const c=m1(NM[0],NM[1]);const E=[c[0]+lerp(.5,1.5,k),lerp(7,11,k),c[2]+lerp(5,8,k)],TG=[c[0]+lerp(0,2,k),0,c[2]+lerp(0,-.5,k)];mapEnv(E,TG);mapTable(MAP1,'map1',M1W,M1H);rings(t,0);}
const CITIES=[['CINCINNATI',-84.51,39.1,0],['WASHINGTON',-77.04,38.9,1],['NEW YORK',-74.0,40.71,1.6]];
function sMapCities(t){const k=ease(ss(0,2.6,t));const c=m1(-80,38.8);const E=[c[0]+lerp(-.6,.6,k),lerp(14,13,k),c[2]+lerp(10,9,k)],TG=[c[0],0,c[2]-.6];mapEnv(E,TG);mapTable(MAP1,'map1',M1W,M1H);rings(t+4,0);
 CITIES.forEach(([n,lo,la,t0],i)=>{const a=ss(t0,t0+.3,t);const p=m1(lo,la);pinAt(p,.55*a+.01,[1,.8,.4],a*.6);if(a>0)ringAt(p,.25+.1*Math.sin(TIME*6),a*.9);});}
// 13. Cincinnati chimney falls
function sChimney(t){const k=ease(ss(0,2.1,t));const sh=.05*(1-ss(1.2,2,t));const E=[lerp(-9,-7.5,k)+Math.sin(TIME*25)*sh,lerp(4,4.6,k),lerp(16,14,k)],TG=[-1,4.4,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:46,far:900,shadow:{c:[0,0,0],r:10}}));ground('city',(x,z)=>0,[.45,.55,.32],[-60,60,-60,60],1,1);draw(BOX,{p:[0,.03,5],s:[60,.06,4],c:[.6,.56,.5],pat:7,noShadow:1});
 house(xf([0,0,0]),{w:5,d:6,floors:2,style:'brick',wall:[.62,.34,.26],roof:[.3,.3,.34]});house(xf([-6.5,0,0]),{w:5,d:6,floors:2,style:'brick',wall:[.55,.32,.24],roof:[.32,.3,.32]});house(xf([6.5,0,0]),{w:5,d:6,floors:2,style:'plaster',wall:[.88,.82,.7],roof:[.3,.3,.33]});
 const q=ss(.3,1.4,t);for(let i=0;i<7;i++){const rr=rnd(i*7+2);const qq=clamp(q*1.5-i*.06,0,1);const y=6.7+i*.32;const px=-1.0-qq*(1+i*.3)*(.8+rr()*.5),py=Math.max(.15,y-qq*qq*y),pz=1+qq*(2.4+rr()*2);
  draw(BOX,{p:[px,py,pz],r:[qq*rr()*4,qq*rr()*3,qq*(1+rr())],s:[.5,.3,.5],c:[.62,.32,.24],pat:3,patS:3});}
  for(let i=0;i<2;i++)setl(xf([3+i*1.2,0,4.5+i*.8],[0,-1.9,0]),i+3,{hat:'bowler',hatc:[.15,.13,.12],armR:[-1.8,0,.3],elbowR:.3,mouthO:1,worry:1});
 camPlaque(E,TG,6.5,0,.55,.42,Math.round(580*ss(.3,1.6,t)),3,'KM AWAY');}
// 14. why here? far from the plate edge
function sPlates(t){const k=ease(ss(0,4.2,t));const nm=m2(NM[0],NM[1]);const c=m2(-112,38);const E=[nm[0]+lerp(7.5,6.5,k),lerp(8,7,k),nm[2]+lerp(1.2,.6,k)],TG=[c[0]+1.5,0,c[2]];
 env(IN({eye:E,tgt:TG,fov:40,plP:[c[0],7,c[2]+3],plR:20,plC:[1,.95,.85],sky:[.9,.86,.8],shadow:{c:TG,r:10}}));mapTable(MAP2,'map2',M2W,M2H);
 const a=ss(.6,2.6,t);const n=Math.floor(a*(PLATE.length-1)*10);for(let i=0;i<n;i++){const s=i/10,j=Math.floor(s),f=s-j;const p0=PLATE[j],p1=PLATE[Math.min(j+1,PLATE.length-1)];const p=m2(lerp(p0[0],p1[0],f),lerp(p0[1],p1[1],f));draw(SPHL,{p:[p[0],.05,p[2]],s:[.16,.1,.16],c:[1,.6,.15],u:1,noInk:1,noShadow:1});}
 const pn=m2(NM[0],NM[1]);pinAt(pn,.7,null,.6);ringAt(pn,.4+.08*Math.sin(TIME*5),.9);
 const b=ss(2.6,3.6,t);if(b>0){const pe=m2(-121,36);const L=Math.hypot(pn[0]-pe[0],pn[2]-pe[2]);const yaw=Math.atan2(pn[0]-pe[0],pn[2]-pe[2]);const P=xf([pe[0],.15,pe[2]],[0,yaw,0]);
  draw(BOX,{P,p:[0,0,L*b/2],s:[.08,.04,L*b],c:[1,.85,.5],u:1,noInk:1,noShadow:1});}}
// 15. the buried rift (geology cutaway)
function sRift(t){const k=ease(ss(0,6.2,t));const E=[lerp(-3,3,k),lerp(4,-2.5,k),lerp(25,23,k)],TG=[0,lerp(-2.5,-4.2,k),0];const slip=ease(ss(3.4,4.2,t))*.4;const glow=ss(.6,1.6,t);
 env(IN({noSky:1,eye:E,tgt:TG,fov:44,far:900,sky:[.9,.9,.92],gnd:[.55,.52,.45],sunC:[1,.95,.84],sunD:[-.3,.8,.6],fog:[.9,.88,.84],fogD:.002,bg:[.93,.9,.84],shadow:{c:[0,-3,0],r:14}}));
 const D=6,BR=[.48,.47,.52];
 draw(BOX,{p:[-9.3,-8,0],s:[10,8,D],c:BR,pat:6,patS:2});draw(BOX,{p:[9.3,-8,0],s:[10,8,D],c:BR,pat:6,patS:2});
 draw(BOX,{p:[0,-9.4-slip,0],s:[8.4,8,D],c:mix3(BR,[0,0,0],.1),pat:6,patS:2});
 draw(BOX,{p:[0,-4.7-slip*.5,0],s:[8.4,1.4+slip,D],c:[.56,.44,.3],pat:7,patS:1.3});
 for(const sd of[-1,1])draw(BOX,{p:[sd*4.25,-8.2-slip*.5,D/2+.03],r:[0,0,sd*.06],s:[.18,8,.05],c:[1,.72,.2],u:1,noInk:1,noShadow:1,a:.3+.65*glow*(.75+.25*Math.sin(TIME*5))});
 const lay=[[.72,.6,.42],[.64,.5,.34],[.78,.66,.46],[.6,.48,.32]];for(let i=0;i<4;i++)draw(BOX,{p:[0,-.5-i,0],s:[28.6,1.0,D],c:lay[i],pat:7,patS:1.3});
 draw(BOX,{p:[-7.5,.05,0],s:[13.6,.1,D],c:[.42,.6,.3],pat:1});draw(BOX,{p:[9.3,.05,0],s:[10,.1,D],c:[.42,.6,.3],pat:1});draw(BOX,{p:[2.15,.02,0],s:[4.3,.1,D],c:[.22,.4,.5],pat:5,patS:.5,g:.6});
 tree(xf([-9,.1,-1]),.8,null,'broad');tree(xf([-5,.1,1.5]),.7,null,'pine');tree(xf([9,.1,-1.5]),.8,null,'broad');cabin(xf([6.5,.1,-1],[0,-.3,0],.35),{});
 if(slip>0&&slip<.39)dust([0,-6,D/2],10,TIME,2,[.7,.62,.5],.35,3);}
// 16. back then few people
function sFew(t){const k=ease(ss(0,2.6,t));const E=[lerp(-30,-26,k),lerp(16,12,k),lerp(30,26,k)],TG=[0,1,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:14}}));frontier();forestRing(21,10,60,70,hfField);cabin(xf([0,hfField(0,0),0],[0,.6,0]),{});
 for(let i=0;i<3;i++){const q=(t*.4+i*.33)%1;draw(SPHL,{p:[-2.6+q*.5,4.6+q*3,-.2],s:[.3+q*.6,.3+q*.6,.3+q*.6],c:[.92,.92,.94],a:.35*(1-q),noInk:1,noShadow:1});}
 setl(xf([2.2,hfField(2.2,3),3],[0,.4,0]),0,{gold:.5,armR:[-.4,0,.2],elbowR:.6});}
// 17. today: a modern city on top of the faults
const WINC=mkCanvas(128,256,(g,w,h)=>{g.fillStyle='#38445a';g.fillRect(0,0,w,h);for(let y=8;y<h;y+=18)for(let x=8;x<w;x+=22){g.fillStyle=((x*7+y*3)%5<3)?'#ffd27a':'#22293a';g.fillRect(x,y,13,10);}});
function tower(x,z,w,d,h,c){draw(BOX,{p:[x,h/2,z],s:[w,h,d],c:c||[.35,.4,.5]});useTex('win',WINC);for(const[ox,oz,ry,ww]of[[0,d/2+.01,0,w],[w/2+.01,0,Math.PI/2,d],[0,-d/2-.01,Math.PI,w],[-w/2-.01,0,-Math.PI/2,d]])draw(QUAD,{p:[x+ox,h/2,z+oz],r:[0,ry,0],s:[ww*.92,h*.96,1],c:[1,1,1],tex:3,u:1,noInk:1});}
function sToday(t){const k=ease(ss(0,3.6,t));const E=[lerp(-50,-40,k),lerp(14,34,k),lerp(80,70,k)],TG=[0,lerp(6,0,k),0];
 env({sky:[.7,.6,.7],gnd:[.35,.3,.35],sunC:[1,.7,.5],sunD:[.8,.25,-.4],fog:[.95,.6,.45],fogD:.004,skyTop:[.18,.2,.45],clouds:.4,cloudC:[1,.7,.6],toon:.12,eye:E,tgt:TG,fov:44,far:900,bloom:.45,shadow:{c:[0,0,0],r:30}});
 ground('city2',(x,z)=>0,[.32,.38,.3],[-120,120,-120,120],1,1.4);draw(BOX,{p:[-32,-.6,0],s:[22,1,300],c:[.3,.38,.42],pat:5,patS:.35,g:.6,noShadow:1});
 const r=rnd(77);for(let i=0;i<30;i++){const x=-12+r()*44,z=-40+r()*60;if(Math.abs(x-6)<2)continue;const h=4+r()*r()*26;tower(x,z,3+r()*3,3+r()*3,h,mix3([.32,.38,.5],[.5,.48,.46],r()));}
 for(let i=0;i<9;i++)draw(BOX,{p:[-32,2.2,-30+i*2.6],s:[24,.4,.6],c:[.7,.72,.75]});draw(BOX,{p:[-32,2.6,-20],s:[24,.18,22],c:[.55,.56,.58]});
 const a=ss(.8,2.0,t);const Z=[[-70,10],[-45,22],[-22,30],[0,38],[18,44],[40,50],[60,58]];for(let i=0;i<Z.length-1;i++){const p0=Z[i],p1=Z[i+1];const dx=p1[0]-p0[0],dz=p1[1]-p0[1];const L=Math.hypot(dx,dz);
  draw(BOX,{p:[(p0[0]+p1[0])/2,.12,(p0[1]+p1[1])/2],r:[0,Math.atan2(dx,dz),0],s:[1.4,.15,L],c:[1,.7,.2],u:1,a:a*(.7+.3*Math.sin(TIME*4+i)),noInk:1,noShadow:1});}}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 cabin(cxf(xf([.1,.93,1.25],[0,.5+t*.15,0],.12),xf([0,.4,0])),{});}
// ---------- timeline ----------
const S=[[0,1.48,sGlobe],[1.48,4.6,sBoatWide],[4.6,7.15,sBoatClose],[7.15,10.95,sNight],[10.95,13.6,sRoll],[13.6,16.45,sCrack],[16.45,19.85,sSand],[19.85,23.85,sTown],
 [23.85,28.8,sStones],[28.8,34.0,sDestroy],[34.0,37.2,sWave],[37.2,40.45,sDiagram],[40.45,43.6,sSink],[43.6,46.85,sLake],[46.85,48.35,sMapRings],[48.35,50.45,sChimney],[50.45,53.0,sMapCities],
 [53.0,57.2,sPlates],[57.2,63.4,sRift],[63.4,65.9,sFew],[65.9,69.7,sToday],[69.7,76.4,sArchive]];
const END=76.4;
const YP=y=>(y-1790)/(2030-1790);
const RIB=[[1.48,YP(1812),'1812'],[7.15,YP(1811),'16 DEC 1811'],[26.8,YP(1812),'23 JAN 1812'],[28.8,YP(1812),'7 FEB 1812'],[63.4,YP(1812),'1812'],[65.9,YP(2026),'TODAY']];
function overlays(T,fn,lt){const al=ss(1.48,1.9,T)*(1-ss(69.4,69.7,T));
 let pl='NEW MADRID',yr='MISSOURI · 1811';if(T>=46.85&&T<57.2){pl='EASTERN U.S.';yr='1811–1812';}if(T>=65.9){pl='NEW MADRID ZONE';yr='TODAY';}
 badge(pl,yr,NM[0],NM[1],T,al);ribbon(T,RIB,['1800','TODAY'],al*(T>=57.2&&T<63.4?.0:1));
 seal(1,'THE NIGHT',7.17,T);seal(2,'THE RIVER',34.02,T);seal(3,'THE REASON',53.02,T);
 if(fn===sBoatWide)tag('THE MISSISSIPPI RIVER',W/2,420,1.9,4.5,T,{size:38});
 if(fn===sNight)tag('2:15 A.M.',W/2,420,9.5,10.9,T,{size:44});
 if(fn===sSand)tag('SAND BLOWS',W/2,420,16.9,19.7,T,{size:44});
 if(fn===sTown)tag('NEW MADRID, MISSOURI',W/2,420,20.1,23.7,T,{size:38});
 if(fn===sWave)tag('WAVES RUSH UPSTREAM',W/2,420,34.9,37.1,T,{size:38});
 if(fn===sDiagram){tag('NORMAL FLOW',W/2,420,37.3,38.6,T,{size:40});tag('WAVE: THE WRONG WAY',W/2,420,38.7,40.4,T,{size:38});}
 if(fn===sSink)tag('THE GROUND DROPS',W/2,420,40.7,43.5,T,{size:40});
 if(fn===sLake)museum('REELFOOT LAKE','made by the 1812 quake','TENNESSEE',90,1000,44.4,46.8,T,'l');
 if(fn===sMapRings)tag('SHAKING FELT FAR AWAY',W/2,420,47.0,48.3,T,{size:36});
 if(fn===sChimney)tag('CINCINNATI',W/2,420,48.5,50.4,T,{size:44});
 if(fn===sMapCities)tag('WASHINGTON · NEW YORK',W/2,420,51.2,52.95,T,{size:38});
 if(fn===sPlates){tag('PLATE EDGE',W/2,420,54.0,55.6,T,{size:42});tag('SO WHY HERE?',W/2,420,55.7,57.1,T,{size:42});}
 if(fn===sRift)museum('REELFOOT RIFT','an ancient crack, buried deep','STILL SLIPS TODAY',90,980,58.0,63.2,T,'l');
 if(fn===sFew)tag('VERY FEW SETTLERS',W/2,420,63.6,65.8,T,{size:40});
 if(fn===sToday)tag('TODAY: MILLIONS LIVE HERE',W/2,420,66.6,69.6,T,{size:34});
 if(fn===sArchive){archiveCard([['THE AFTERSHOCKS'],'The ground kept shaking for months.','In Louisville, 300 km away,','people felt 1,874 separate tremors.'],70.0,T);{const a=ss(74.1,74.7,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(74.1,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
