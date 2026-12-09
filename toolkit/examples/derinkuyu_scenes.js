// ===== DERINKUYU: THE CITY UNDER THE HOUSE (Cappadocia) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
const E_=(B,o)=>Object.assign({},B,o);
const SUN={sky:[.9,.9,.92],gnd:[.6,.52,.42],sunC:[1,.95,.84],sunD:[-.4,.78,.55],fog:[.86,.88,.92],fogD:.003,skyTop:[.28,.55,.92],clouds:.35,toon:.12};
const DUSK={sky:[.95,.8,.66],gnd:[.5,.4,.32],sunC:[1,.78,.55],sunD:[-.8,.32,.4],fog:[.92,.74,.6],fogD:.005,skyTop:[.36,.42,.72],clouds:.5,cloudC:[1,.78,.62],toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.8,.72,.62],gnd:[.5,.42,.34],sunC:[.6,.55,.48],sunD:[-.3,.85,.4],fog:[.12,.09,.07],fogD:.02,plC:[1,.82,.55],plR:9,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
let GK='';function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
const TUFF=[.9,.76,.6],TUFFD=[.7,.55,.42],TUFFC=[.82,.66,.5],FLAME=[1,.78,.35];
// ---------- people ----------
const FINDER={coat:[.3,.27,.22],shirt:[.88,.84,.74],pants:[.25,.24,.28],shoes:[.15,.1,.07],hair:[.15,.1,.07],hat:'flat',hatc:[.28,.26,.24],moustache:1,seed:7,jacket:false};
function finder(P,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({},FINDER,o));}
const VIL=[{coat:[.55,.32,.22],shirt:[.85,.78,.62],jacket:false,hair:HAIRS[0]},{dress:[.32,.42,.6],hat:'wrap',hatc:[.9,.86,.78]},{coat:[.36,.44,.3],shirt:[.8,.74,.6],jacket:false,hair:HAIRS[1]},{dress:[.62,.3,.25],hat:'wrap',hatc:[.86,.74,.5]},{coat:[.5,.42,.3],shirt:[.78,.7,.55],jacket:false,hair:HAIRS[2],beard:1},{dress:[.4,.52,.38],hat:'wrap',hatc:[.72,.58,.4]}];
function vil(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({pants:[.4,.34,.28],shoes:[.3,.2,.12],seed:30+i*3,longcoat:i%2?0:1},VIL[i%6],o));}
// cheap distant figure (for crowds inside the cutaway)
function mini(P,i,o){o=o||{};const g=o.gold||0;const v=VIL[i%6];const c=v.dress||v.coat;const sk=SKINS[i%SKINS.length];const w=o.walk?Math.sin(TIME*7+i):0;
 for(const sd of[-1,1])draw(CYL,{P,p:[sd*.09,0,w*sd*.08],r:[w*sd*.25,0,0],s:[.07,.8,.07],c:[.3,.24,.2],gold:g,noInk:1});
 draw(CONE,{P,p:[0,.75,0],s:[.26,.75,.2],c,gold:g});draw(SPH,{P,p:[0,1.45,0],s:[.18,.24,.15],c,gold:g});
 draw(SPH,{P,p:[0,1.75,0],s:[.12,.13,.12],c:sk,gold:g});draw(SPH,{P,p:[0,1.8,-.02],s:[.125,.1,.125],c:v.hatc||HAIRS[i%4],gold:g,noInk:1});}
// ---------- animals ----------
function horseSDF(){return(x,y,z)=>{let d=SD.ell(x,y,z,[0,1.25,0],[.3,.34,.78]);d=SD.smin(d,SD.rc(x,y,z,[0,1.4,.6],[0,1.85,1.0],.2,.12),.12);
 d=SD.smin(d,SD.rc(x,y,z,[0,1.9,1.0],[0,1.72,1.35],.12,.075),.06);for(const sd of[-1,1])for(const zz of[.5,-.5])d=SD.smin(d,SD.rc(x,y,z,[sd*.16,1.05,zz],[sd*.16,.04,zz],.1,.05),.06);
 d=SD.smin(d,SD.rc(x,y,z,[0,1.4,-.75],[0,.75,-1.0],.07,.03),.05);return Math.max(d,-y);};}
function horse(P,c){const m=propMesh('horse',horseSDF(),[-.45,-.02,-1.15],[.45,2.15,1.55],.035);draw(m,{P,c:c||[.42,.28,.18],pat:6,patS:4});draw(SPH,{P,p:[0,1.98,.98],r:[.5,0,0],s:[.04,.2,.06],c:[.15,.1,.08],noInk:1});}
function goat(P,c){cow(cxf(P,xf([0,0,0],[0,0,0],.55)),c||[.92,.9,.86]);}
// ---------- fairy chimneys / volcano ----------
function chimSDF(h){return(x,y,z)=>{let d=SD.rc(x,y,z,[0,-.2,0],[0,h,0],1.25,.42);d+=.05*vnoise3(x*3,y*3,z*3);return Math.max(d,-y-.3);};}
function chimney(P,h,k){const m=propMesh('chim'+h,chimSDF(h),[-1.5,-.4,-1.5],[1.5,h+.6,1.5],.06);draw(m,{P,s:[k,k,k],c:[.93,.82,.66],pat:6,patS:2});
 draw(SPH,{P,p:[0,(h+.35)*k,0],s:[.75*k,.42*k,.75*k],c:[.6,.48,.38],pat:6,patS:2});}
// ---------- carved interiors ----------
// tunnel along -z from z=0 to z=-len, floor at y=0. width w, wall height h, arched roof
function tunnel(P,len,w,h,c){c=c||TUFF;const n=8;draw(BOX,{P,p:[0,-.1,-len/2],s:[w+.4,.2,len],c:mix3(c,[0,0,0],.12),pat:7,patS:2});
 for(const sd of[-1,1])draw(BOX,{P,p:[sd*(w/2+.1),h/2,-len/2],s:[.2,h,len],c,pat:6,patS:1.6});
 for(let i=0;i<n;i++){const a0=i/n*Math.PI,a1=(i+1)/n*Math.PI,am=(a0+a1)/2;const R=w/2+.1;const cx_=Math.cos(am)*R,cy=h+Math.sin(am)*R*.8;
  draw(BOX,{P,p:[cx_,cy,-len/2],r:[0,0,am+Math.PI/2],s:[R*(a1-a0)*1.05,.22,len],c,pat:6,patS:1.6});}}
function lamp(P,on){draw(CYL,{P,p:[0,0,0],s:[.07,.05,.07],c:[.55,.4,.25]});draw(SPH,{P,p:[0,.06,0],s:[.09,.06,.07],c:[.62,.42,.25]});if(on!==0)draw(SPH,{P,p:[.07,.12,0],s:[.03,.06,.03].map(v=>v*(1+.15*Math.sin(TIME*17))),c:FLAME,u:1,noInk:1,noShadow:1});}
function lantern(P){draw(BOX,{P,p:[0,0,0],s:[.16,.04,.16],c:[.2,.2,.22],g:.5});draw(BOX,{P,p:[0,.13,0],s:[.13,.22,.13],c:[1,.85,.5],u:1,noInk:1,noShadow:1});draw(CONE,{P,p:[0,.24,0],s:[.1,.09,.1],c:[.2,.2,.22],g:.5});draw(TUBE,{P,p:[0,.34,0],r:[Math.PI/2,0,0],s:[.05,.01,.05],c:[.2,.2,.22]});}
// ---------- the cutaway "ant farm" of the city ----------
// rooms: [x0,x1,ytop,ybot,kind,era] era 0 = oldest (first level), 1+ = later
const ROOMS=[[-11,-9,0,-3,'shaft',0],[-12,-4,-3,-6,'living',0],[-4,-2,-4,-6,'cor',0],[-2,6,-3,-6,'store',0],[6,8,-4,-6,'cor',0],[8,14,-3,-6,'stable',0],
 [-6,-4,-6,-9,'shaft',1],[-15,-8,-9,-12,'press',1],[-8,-6,-10,-12,'cor',1],[-6,0,-9,-12,'living',1],[0,3,-10,-12,'cor',2],[3,12,-9,-12,'store',2],
 [-16,-15,-10,-12,'cor',2],[-17,-16,0,-35,'well',2],[4,6,-12,-15,'shaft',2],
 [-11,-2,-15,-18,'school',3],[-2,1,-16,-18,'cor',3],[1,9,-15,-18,'living',3],[9,11,-16,-18,'cor',3],[11,15,-15,-18,'living',3],[15,16,0,-21,'air',3],
 [-10,-8,-18,-21,'shaft',4],[-14,-6,-21,-24,'living',4],[-6,-3,-22,-24,'cor',4],[-3,5,-21,-24,'store',4],[5,7,-22,-24,'cor',4],[7,16,-21,-24,'living',4],
 [0,2,-24,-27,'shaft',5],[-8,6,-27,-31,'chapel',5],[6,9,-29,-31,'cor',5],[9,14,-28,-31,'living',5]];
const SLABZ=3;const CUTM=new Map();
function cutMesh(n){let m=CUTM.get(n);if(m)return m;const R=ROOMS.slice(0,n);const L=[];
 for(let r=0;r<36;r++){const yt=-r,yb=-r-1;let run=null;for(let x=-18;x<=18;x++){let solid=x<18;if(solid)for(const q of R){if(x>=q[0]&&x+1<=q[1]&&yt<=q[2]&&yb>=q[3]){solid=false;break;}}
   if(solid){if(run===null)run=x;}else if(run!==null){L.push({p:[(run+x)/2,(yt+yb)/2,-SLABZ/2],s:[x-run,1,SLABZ]});run=null;}}}
 L.push({p:[-39,-45,-SLABZ/2],s:[42,90,SLABZ]});L.push({p:[39,-45,-SLABZ/2],s:[42,90,SLABZ]});L.push({p:[0,-63,-SLABZ/2],s:[36,54,SLABZ]});
 m=merge(L);CUTM.set(n,m);return m;}
function roomsUpTo(era){let n=0;ROOMS.forEach((q,i)=>{if(q[5]<=era)n=i+1;});return n;}
// o: {n, lamps(0..1), people(0..1), gold rooms kind, desat}
function cutaway(o){o=o||{};const n=o.n===undefined?ROOMS.length:o.n;
 draw(cutMesh(n),{c:TUFF,pat:6,patS:.8});
 draw(BOX,{p:[0,-45,-SLABZ-20],s:[120,90,40],c:TUFFD,pat:6,patS:.8});
 draw(BOX,{p:[0,-.12,-1.5],s:[120,.26,3.02],c:[.62,.6,.36],pat:1,noInk:1});
 ground('surf',(x,z)=>.12*Math.sin(x*.3)*Math.cos(z*.25),[.72,.66,.42],[-70,70,-80,-3],1,1.2);
 // surface village
 const HS=[[-10,-6.5,4,5,0.0],[-3,-8,4.5,4.5,.1],[4,-7,4,5,-.1],[11,-8,5,4.5,.05],[-16,-9,4,4,0],[17,-10,4,4,0],[-24,-8,5,4,0],[24,-9,4,5,0]];
 HS.forEach(([x,z,w,d,r],i)=>house(xf([x,0,z],[0,r,0]),{w,d,floors:1,wall:[[.92,.84,.7],[.88,.78,.62],[.95,.88,.76]][i%3],roof:[.62,.4,.3],trim:[.95,.92,.85],style:'plaster',door:i!==0||!o.oneDoor}));
 for(let i=0;i<6;i++){const r=rnd(i+40);tree(xf([-30+i*12+r()*4,0,-14-r()*6]),.9+r()*.3,null,'broad');}
 // well head on the surface
 draw(CYL,{p:[-16.5,0,-.9],s:[.7,.6,.7],c:[.8,.76,.7],pat:6,patS:3});
 ROOMS.slice(0,n).forEach((q,i)=>{const[x0,x1,yt,yb,k]=q;const cx_=(x0+x1)/2;const g=(o.gold&&o.gold.indexOf(k)>=0)?.6:0;
  if(k==='well'){draw(BOX,{p:[cx_,-34.2,-1.5],s:[1,1.6,SLABZ-.1],c:[.2,.5,.85],g:.8,pat:5,gold:g,noInk:1});return;}
  if(k==='cor'||k==='shaft'||k==='air'){if(k==='shaft')for(let y=yb;y<yt;y+=.5)draw(BOX,{p:[x0+.15,y+.25,-1.5],s:[.1,.06,1.6],c:[.5,.36,.22],noInk:1});
   if(k==='air'&&o.air){for(let j=0;j<10;j++){const q2=(TIME*.5+j/10)%1;draw(SPH,{p:[cx_,lerp(yt-.2,yb+.3,q2),-1.5],s:[.18,.5,.18],c:[.85,.95,1],u:1,a:.55*Math.sin(q2*Math.PI),noInk:1,noShadow:1});}}return;}
  const L=o.lamps===undefined?1:clamp(o.lamps*ROOMS.length-i*.8,0,1);
  if(L>0){draw(SPH,{p:[x0+.6,yb+1.6,-2.7],s:[.09,.12,.09],c:FLAME,u:1,a:L,noInk:1,noShadow:1});draw(SPH,{p:[x0+.6,yb+1.6,-2.7],s:[.5,.5,.3],c:[1,.7,.3],u:1,a:.22*L,add:1,noInk:1,noShadow:1});}
  if(g)draw(BOX,{p:[cx_,(yt+yb)/2,-2.98],s:[x1-x0-.1,yt-yb-.1,.02],c:[1,.75,.3],u:1,a:.18+.08*PULSE,add:1,noInk:1,noShadow:1});
  const pp=o.people===undefined?0:o.people;const cnt=Math.floor((x1-x0)/2.2);
  if(k==='living'||k==='school'||k==='chapel'){for(let j=0;j<cnt;j++){if(j/cnt>=pp)continue;mini(xf([x0+1+j*2.1+(j%2)*.4,yb,-1.4-(j%2)*.5],[0,(j%3-1)*.6,0],.9),i+j,{gold:g});}}
  if(k==='stable'){cow(xf([x0+1.6,yb,-1.6],[0,1.4,0],.75),[.55,.38,.24]);goat(xf([x0+3.6,yb,-1.4],[0,-1.2,0]));goat(xf([x0+4.6,yb,-2],[0,2.2,0]),[.45,.35,.25]);}
  if(k==='store'){for(let j=0;j<cnt+1;j++)barrel(xf([x0+.8+j*1.4,yb,-2.2],[0,j,0],.9));for(let j=0;j<2;j++)crate(xf([x1-1.2-j*.8,yb,-1.2],[0,j*.4,0]));}
  if(k==='press'){draw(BOX,{p:[cx_,yb+.35,-1.6],s:[2.4,.7,1.6],c:mix3(TUFF,[0,0,0],.15),pat:6});draw(BOX,{p:[cx_,yb+.71,-1.6],s:[2.0,.04,1.2],c:[.45,.12,.3],noInk:1});}
  if(k==='chapel'){for(let j=0;j<4;j++){const xx=x0+2+j*(x1-x0-4)/3;draw(CYL,{p:[xx,yb,-2.6],s:[.25,yt-yb,.25],c:mix3(TUFF,[1,1,1],.2),pat:6});}
   draw(BOX,{p:[cx_,yb+2.6,-2.95],s:[.18,1.1,.05],c:[.55,.35,.2],noInk:1});draw(BOX,{p:[cx_,yb+2.85,-2.95],s:[.65,.18,.05],c:[.55,.35,.2],noInk:1});}
  if(k==='school'){for(let j=0;j<3;j++)draw(BOX,{p:[x0+2+j*2.4,yb+.45,-1.9],s:[1.6,.08,.5],c:[.5,.35,.2]});}});
}
function cutEnv(E,TG,ex){env(E_(SUN,Object.assign({eye:E,tgt:TG,fov:40,far:900,shadow:{c:[0,-15,-1],r:40}},ex||{})));}
// ---------- basement (1963) ----------
const CAL1963=mkCanvas(200,260,(g,w,h)=>{g.fillStyle='#f2ead6';g.fillRect(0,0,w,h);g.fillStyle='#8a2a1e';g.fillRect(0,0,w,50);g.fillStyle='#fff';g.font='700 34px Montserrat';g.textAlign='center';g.fillText('1963',w/2,38);
 g.fillStyle='#3a332a';for(let r=0;r<5;r++)for(let c=0;c<7;c++)g.fillRect(14+c*25,70+r*36,16,16);});
function basement(o){o=o||{};const tb=o.tb===undefined?99:o.tb,tt=o.t||0;
 draw(BOX,{p:[0,-.1,0],s:[7,.2,8],c:[.52,.46,.4],pat:6,patS:2});draw(BOX,{p:[0,2.85,0],s:[7,.2,8],c:[.62,.55,.45],pat:2,patS:2});
 for(let i=0;i<4;i++)draw(BOX,{p:[0,2.65,-3+i*2],s:[7,.22,.22],c:[.45,.3,.18],pat:2});
 for(const sd of[-1,1])draw(BOX,{p:[sd*3.1,1.4,0],s:[.2,2.8,8],c:[.84,.78,.66],pat:6,patS:1.5});draw(BOX,{p:[0,1.4,3.5],s:[7,2.8,.2],c:[.84,.78,.66],pat:6,patS:1.5});
 // the back wall: big stone blocks; centre blocks are knocked out after tb
 const wz=-2.5;const r=rnd(5);
 for(let j=0;j<6;j++)for(let i=-6;i<6;i++){const x=(i+.5)*.5+(j%2)*.25,y=j*.47+.235;const cA=.8+r()*.12;const inHole=Math.abs(x)<.62&&y>.45&&y<1.85;
  let p=[x,y,wz],rr=[0,0,0],show=1;if(inHole&&tt>tb){const d=tt-tb;const rr2=rnd(i*13+j);const fl=o.fly||1;p=[x+(rr2()-.5)*d*1.4*fl,y+d*.8*fl-d*d*4.2,wz-(d*2.5+rr2()*d)*fl];rr=[d*4*rr2(),d*3,d*2];if(p[1]<.1)p[1]=.1;if(d>.9)show=0;}
  if(show)draw(BOX,{p,r:rr,s:[.48,.45,.3],c:[cA,cA*.92,cA*.8],pat:6,patS:3,gold:inHole&&o.wallGold?o.wallGold:0});}
 // cracks before the break
 if(tt>tb-2.4&&tt<=tb){const k=tt>tb-1.2?2:1;for(let c=0;c<4*k;c++){const rr2=rnd(c+3);draw(BOX,{p:[(rr2()-.5)*.9,1.15+(rr2()-.5)*.9,wz+.16],r:[0,0,rr2()*3],s:[.35+rr2()*.3,.025,.01],c:[.15,.1,.08],noInk:1});}}
 // behind the wall: dark tunnel
 tunnel(xf([0,0,wz-.15]),14,1.4,1.4,TUFF);
 // props
 for(let s=0;s<3;s++){draw(BOX,{p:[-2.8,.7+s*.6,1],s:[.5,.05,1.8],c:[.45,.3,.18],pat:2});for(let q=0;q<3;q++)draw(CYL,{p:[-2.8,.73+s*.6,.4+q*.6],s:[.12,.3,.12],c:[[.7,.4,.25],[.55,.5,.3],[.75,.6,.4]][(s+q)%3]});}
 crate(xf([2.4,0,-1.6],[0,.3,0]));crate(xf([2.4,.6,-1.6],[0,.1,0]));barrel(xf([2.5,0,.4]));
 draw(CYL,{p:[0,2.3,.2],s:[.006,.45,.006],c:[.1,.1,.1]});draw(SPH,{p:[0,2.25,.2],s:[.08,.11,.08],c:[1,.92,.7],u:1,noInk:1,noShadow:1});
 useTex('cal63',CAL1963);draw(QUAD,{p:[3.0,1.6,1.2],r:[0,-Math.PI/2,0],s:[.4,.52,1],c:[1,1,1],tex:3,noInk:1});}
// hammer swing angle (arm) with hits at given times
function swingA(t,hits){let a=-1.5;for(const h of hits){const u=t-h;if(u>-.95&&u<=0){a=u>-.15?lerp(-2.85,-1.45,ease((u+.15)/.15)):lerp(-1.5,-2.85,ease((u+.95)/.8));}else if(u>0&&u<.35)a=-1.45-.18*Math.sin(u/.35*Math.PI);}return a;}
function sledge(P,a){const dv=[0,-Math.cos(a),-Math.sin(a)];const hand=[0,1.4+dv[1]*.6,dv[2]*.6],tip=[0,1.4+dv[1]*1.5,dv[2]*1.5];lineC(P,hand,tip,.028,[.55,.38,.22]);draw(BOX,{P,p:tip,r:[a,0,0],s:[.26,.16,.16],c:[.25,.25,.28],g:.6});}
function road(x0,z0,x1,z1,w,hfn,c){const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),n=Math.ceil(L/.7);for(let i=0;i<n;i++){const t=(i+.5)/n;const x=x0+dx*t,z=z0+dz*t;draw(BOX,{p:[x,(hfn?hfn(x,z):0)-.02,z],r:[0,Math.atan2(dx,dz),0],s:[w,.14,L/n+.25],c:c||[.62,.54,.42],pat:7,patS:1.2,noShadow:1,noInk:1});}}
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,1.4,t));env({...SPACE,eye:[0,0,lerp(6.2,3.5,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),34.73,38.37,(1-k)*2.0,ss(.5,1.1,t));stars(90,40);}
// 1. 1963: a man hammers at his basement wall
function sHammer(t){const k=ease(ss(0,4,t));const E=[lerp(2.4,1.9,k),lerp(1.75,1.6,k),lerp(2.6,2.0,k)],TG=[-.2,1.15,-2.0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.2,.2],plR:9,plC:[1,.88,.66],sky:[.88,.82,.72],shadow:{c:[0,0,-1],r:4}}));
 basement({tb:3.3,t});const a=swingA(t,[.9,2.1,3.3]);const P=G(xf([-.05,0,-1.02],[0,Math.PI,0]),.55);
 finder(P,{armR:[a,0,.08],elbowR:.1,armL:[a,0,-.08],elbowL:.1,lean:.1,head:[.1,0,0]});sledge(P,a);
 if(t>3.3&&t<4.1){const q=(t-3.3)/.8;for(let i=0;i<24;i++){const r=rnd(i+2);draw(SPH,{p:[(r()-.5)*q*1.8,1.15+(r()-.2)*q*.9-q*q*1.2,-2.25+q*.9*r()],s:[.035,.03,.03],c:[.9,.84,.72],noInk:1,noShadow:1});}}}
// 2. behind it: a dark tunnel (camera pushes through the hole)
function sHole(t){const k=ease(ss(0,2.2,t));const z=lerp(-.6,-5.2,k);const E=[lerp(.2,0,k),lerp(1.3,1.1,k),z],TG=[0,lerp(1.15,.9,k),z-4];
 env(IN({eye:E,tgt:TG,fov:46,plP:[.3,1.5,z-.8],plR:7,plC:[1,.86,.6],sky:[.7,.62,.52],fog:[.05,.04,.03],fogD:.09,shadow:false}));basement({tb:-5,t:9});
 for(let i=0;i<12;i++){const r=rnd(i+20);const q=(TIME*.15+r())%1;draw(SPH,{p:[(r()-.5)*1.2,.3+r()*1.2+q*.3,z-1-r()*4],s:[.012,.012,.012],c:[1,.95,.8],u:1,a:.6,noInk:1,noShadow:1});}
 draw(BOX,{p:[0,-.02,-14.5],s:[1.4,.1,2],c:[.03,.02,.02],u:1,noInk:1});}
// 3. it kept going down: carved steps, the man with a lantern
function sStairs(t){const k=ease(ss(0,1.57,t));const w=ss(0,1.57,t);const N=18;
 const mz=lerp(-.6,-2.4,w),my=-(-mz)*.72+.0;const E=[lerp(.35,.25,k),lerp(2.6,2.1,k),lerp(1.4,.9,k)],TG=[0,lerp(.2,-.8,k),lerp(-2.0,-3.4,k)];
 const lp=[.25,my+1.15,mz+.35];env(IN({eye:E,tgt:TG,fov:46,plP:lp,plR:6,plC:[1,.84,.55],sky:[.68,.6,.5],fog:[.05,.04,.03],fogD:.12,shadow:false}));
 for(let i=0;i<N;i++){const z=-i*.42,y=-i*.3;draw(BOX,{p:[0,y-.6,z-.21],s:[1.3,1.2,.44],c:mix3(TUFF,[0,0,0],.08+(i%2)*.04),pat:6,patS:2});}
 for(const sd of[-1,1])draw(BOX,{p:[sd*.75,-1.5,-3.5],r:[-Math.atan(.3/.42),0,0],s:[.2,5.5,9.5],c:TUFF,pat:6,patS:1.4});
 draw(BOX,{p:[0,1.9,-3.2],r:[-Math.atan(.3/.42),0,0],s:[1.7,.25,9.5],c:TUFF,pat:6,patS:1.4});
 const P=G(xf([0,my,mz],[0,Math.PI,0]),.55);finder(P,{walk:.8,phase:TIME*5.5,armR:[-1.2,0,.25],elbowR:.6,lean:.12});
 lantern(cxf(P,xf([-.22,.95,.45])));}
// 4. it led to a whole city: pull back from the man to the full cross-section
function sReveal(t){const k=ease(ss(0,5.0,t));const D=lerp(5,82,Math.pow(k,1.25));const TG=[lerp(-9.2,-1,k),lerp(-4.9,-16,k),-1.5];const E=[TG[0]+lerp(.5,0,k),TG[1]+lerp(.3,6,k),D];
 cutEnv(E,TG);cutaway({people:D<22?0:.35,lamps:1});
 if(D<30)finder(G(xf([-9.4,-6,-1.2],[0,.5,0]),.6),{armR:[-1.3,0,.2],elbowR:.4,head:[-.1,0,0]}),lantern(xf([-9.2,-4.9,-.9]));}
// 5. depth: camera glides down the section, odometer counts metres
function depthRuler(a){if(a<=0)return;draw(BOX,{p:[-19.2,-17.5,.25],s:[.22,35,.1],c:[1,.75,.3],u:1,a,noInk:1,noShadow:1});for(let i=0;i<=7;i++)draw(BOX,{p:[-19.2,-i*5,.25],s:[1.1,.12,.1],c:[1,.75,.3],u:1,a,noInk:1,noShadow:1});}
function sDepth(t){const k=ease(ss(0,4.1,t));const TG=[-6,lerp(-2,-28,k),-1.5];const E=[-6+lerp(3,-2,k),TG[1]+lerp(3,-1,k),30];
 cutEnv(E,TG);cutaway({people:.6});depthRuler(1);
 camPlaque(E,TG,9,0,1.1,.85,Math.round(85*ss(.2,3.6,t)),2,'METRES DEEP');}
// 6. deeper than a 25-storey building is tall
function sTower(t){const k=ease(ss(0,3,t));const TG=[lerp(1,4,k),-18,-1.5];const E=[TG[0]+lerp(-3,2,k),-14,lerp(98,92,k)];
 cutEnv(E,TG);cutaway({people:.6});depthRuler(1);const up=ss(.2,1.6,t);const H=35*up;
 draw(BOX,{p:[21.5,-35+H/2,.8],s:[5,H,4],c:[1,.75,.3],u:1,a:.42,add:1,noInk:1,noShadow:1});
 for(let i=0;i<25;i++){const y=-35+i*1.4;if(y>-35+H)break;draw(BOX,{p:[21.5,y,2.85],s:[5,.08,.05],c:[1,.92,.7],u:1,a:.8,noInk:1,noShadow:1});for(let c=0;c<4;c++)draw(BOX,{p:[19.7+c*1.2,y+.7,2.86],s:[.6,.6,.04],c:[1,.85,.5],u:1,a:.5,noInk:1,noShadow:1});}}
// 7. so who dug it, and why? a lone lamp in the deepest room
function sQuestion(t){const k=ease(ss(0,2.2,t));const E=[lerp(.8,.3,k),lerp(1.3,1.2,k),lerp(3.8,2.6,k)],TG=[0,.7,-1.6];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,.9,-1],plR:5,plC:[1,.78,.48],sky:[.55,.48,.4],fog:[.06,.05,.04],fogD:.05,shadow:{c:[0,0,-1],r:3}}));
 room(4,5,2.4);
 lamp(xf([0,0,-1.2],[0,0,0],1.4));pick(xf([.5,.05,-1.0],[0,.4,Math.PI/2-.08]));}
// 8. soft volcanic tuff: Cappadocia's landscape + the volcano that made it
function hfC(x,z){return 1.2*Math.sin(x*.05)*Math.cos(z*.04)+.5*Math.sin(x*.13+z*.07);}
function sTuff(t){const k=ease(ss(0,2.6,t));const E=[lerp(-16,-10,k),lerp(5,7,k),lerp(34,30,k)],TG=[lerp(0,3,k),4,-30];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1200,shadow:{c:[0,0,-10],r:30}}));ground('cap',hfC,[.7,.56,.4],[-160,160,-220,100],6,1.2);
 const CH=[[-6,-6,5,1.4],[-2,-10,6,1.6],[3,-5,4,1.2],[7,-12,7,1.7],[-10,-14,6,1.5],[12,-7,5,1.3],[0,-18,7,1.8],[-15,-6,4,1.1],[16,-16,6,1.5],[5,-24,8,1.9]];
 CH.forEach(([x,z,h,s],i)=>chimney(xf([x,groundY(hfC,x,z,2,2)-.2,z],[0,i,0]),h,s));
 draw(CONE,{p:[30,-2,-160],s:[70,46,70],c:[.6,.52,.48],pat:6,patS:.3});draw(CONE,{p:[30,30.5,-160],s:[22.5,13.5,22.5],c:[.97,.97,.98],pat:6,patS:.5,noInk:1});
 for(let i=0;i<4;i++)bush(xf([-4+i*3,groundY(hfC,-4+i*3,2,1,1),2]),.8,[.55,.6,.4]);}
// 9. easy to carve with simple tools
function pick(P){draw(CYL,{P,p:[0,0,0],s:[.025,.95,.025],c:[.55,.38,.22]});draw(CONE,{P,p:[0,.95,0],r:[0,0,Math.PI/2],s:[.035,.35,.035],c:[.3,.3,.32],g:.6});draw(CONE,{P,p:[0,.95,0],r:[0,0,-Math.PI/2],s:[.035,.35,.035],c:[.3,.3,.32],g:.6});}
function rockFace(depth){draw(BOX,{p:[0,1.5,-1.6-depth],s:[4.2,3,.4],c:TUFF,pat:6,patS:2});for(const sd of[-1,1])draw(BOX,{p:[sd*2.4,1.5,-1],s:[1.0,3.2,3+depth*2],c:TUFF,pat:6,patS:2});
 draw(BOX,{p:[0,3.1,-1],s:[6,.3,3+depth*2],c:TUFF,pat:6,patS:2});draw(BOX,{p:[0,-.1,0],s:[6,.2,8],c:mix3(TUFF,[0,0,0],.12),pat:7});}
function sCarve(t){const k=ease(ss(0,2.2,t));const E=[lerp(1.8,1.4,k),lerp(1.8,1.7,k),lerp(3.4,2.9,k)],TG=[-.3,1.15,-1.2];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.6,2.2,.4],plR:8,plC:[1,.86,.62],sky:[.86,.78,.66],shadow:{c:[0,0,-1],r:3.5}}));rockFace(t*.15);
 const ph=(TIME*1.6)%1;const up=ph<.6?ease(ph/.6):1-ss(.6,.75,ph);const a=lerp(-1.3,-2.8,up);
 const P=G(xf([-.15,0,-.1],[0,Math.PI+.15,0]),.5);vil(P,0,{armR:[a,0,.08],elbowR:.15,armL:[a,0,-.08],elbowL:.15,lean:.15-up*.15});
 const dv=[0,-Math.cos(a),-Math.sin(a)];pick(cxf(P,xf([0,1.4+dv[1]*.55,dv[2]*.55],[a+Math.PI,0,0])));
 const dt=ph-.75;if(dt>0&&dt<.25){const q=dt/.25;for(let i=0;i<12;i++){const r=rnd(i+Math.floor(TIME*1.6)*7);draw(SPH,{p:[-.1+(r()-.5)*q*1.4,1.3+q*(.3+r()*.5)-q*q*1.4,-1.35+q*r()*.8],s:[.04,.03,.03],c:TUFF,noInk:1,noShadow:1});}
  draw(SPH,{p:[-.1,1.3,-1.3],s:[.25+q*.5,.2+q*.4,.25+q*.5],c:[.95,.88,.76],a:.5*(1-q),noInk:1,noShadow:1});}}
// 10. nearly 3,000 years ago: the first small chamber
function sAncient(t){const k=ease(ss(0,3.3,t));const a=lerp(.4,-.25,k);const E=[Math.sin(a)*5.4,lerp(1.9,2.1,k),Math.cos(a)*5.4],TG=[0,1.0,-1.0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.2,1.4,.6],plR:6.5,plC:[1,.78,.45],sky:[.7,.6,.5],shadow:{c:[0,0,-.5],r:3.5}}));
 draw(BOX,{p:[0,-.1,0],s:[8,.2,8],c:mix3(TUFF,[0,0,0],.15),pat:7});for(const[x,z,w,d]of[[0,-2.1,5,.4],[-2.3,0,.4,5],[2.3,0,.4,5]])draw(BOX,{p:[x,1.3,z],s:[w,2.6,d],c:TUFF,pat:6,patS:1.6});
 draw(BOX,{p:[0,2.55,-.2],s:[5,.3,5],c:TUFF,pat:6,patS:1.6});
 lamp(xf([.2,.9,-1.85],[0,0,0],1.6));
 for(const[i,x,z,r]of[[2,-.8,-1.2,Math.PI*.9],[4,.9,-1.1,-Math.PI*.9]]){const ph=(TIME*1.3+i*.37)%1;const up=ph<.6?ease(ph/.6):1-ss(.6,.75,ph);const aa=lerp(-1.25,-2.7,up);
  const P=G(xf([x,0,z],[0,r,0]),.5);vil(P,i,{armR:[aa,0,.1],elbowR:.2,armL:[aa,0,-.1],elbowL:.2,lean:.1,longcoat:1});const dv=[0,-Math.cos(aa),-Math.sin(aa)];pick(cxf(P,xf([0,1.4+dv[1]*.55,dv[2]*.55],[aa+Math.PI,0,0])));}
 for(let i=0;i<10;i++){const r=rnd(i+60);const q=(TIME*.2+r())%1;draw(SPH,{p:[(r()-.5)*3,.3+q*2,-1.5+r()*2],s:[.015,.015,.015],c:[1,.92,.75],u:1,a:.5,noInk:1,noShadow:1});}}
// 11. Byzantine times: new levels are carved, one after another
function sExpand(t){const k=ease(ss(0,2.4,t));const TG=[0,-16,-1.5];const E=[lerp(-4,2,k),-12,lerp(78,74,k)];
 cutEnv(E,TG);const n=Math.floor(lerp(roomsUpTo(0),ROOMS.length,ss(.1,2.1,t)));cutaway({n,people:.4});
 const q=ROOMS[Math.max(0,n-1)];draw(BOX,{p:[(q[0]+q[1])/2,(q[2]+q[3])/2,.1],s:[q[1]-q[0]+.4,q[2]-q[3]+.4,.05],c:[1,.75,.3],u:1,a:.28,add:1,noInk:1,noShadow:1});}
// 12. to hide from raiders: riders on the ridge, dust behind
function sRaiders(t){const k=ease(ss(0,1.75,t));const E=[lerp(-1,1,k),lerp(2.4,2.8,k),lerp(11,9.5,k)],TG=[4,2.2,-14];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:1200,desat:.15,shadow:{c:[2,0,-14],r:20}}));ground('cap',hfC,[.7,.56,.4],[-160,160,-220,100],7,1.2);
 chimney(xf([-6,groundY(hfC,-6,-4,2,2)-.2,-4]),5,1.3);chimney(xf([9,groundY(hfC,9,-8,2,2)-.2,-8]),6,1.4);
 for(let i=0;i<6;i++){const x=-4+i*2.4+lerp(0,3.5,t/1.75),z=-15-(i%2)*1.6;const y=hfC(x,z);const b=Math.abs(Math.sin(TIME*9+i))*.12;
  const HP=xf([x,y+b,z],[0,Math.PI/2+.25,0]);horse(HP,[[.32,.22,.15],[.45,.3,.2],[.2,.17,.15]][i%3]);
  person(cxf(HP,xf([0,.78,-.1])),{coat:[.32,.28,.26],shirt:[.5,.45,.4],pants:[.3,.26,.22],hat:'wrap',hatc:[.42,.38,.34],ride:1,seed:80+i,jacket:false,armR:[-1.0,0,.2],elbowR:.6,armL:[-1.0,0,-.2],elbowL:.6});
  lineC(HP,[.25,2.2,.3],[.25,4.0,.6],.025,[.45,.35,.25]);}
 for(let i=0;i<40;i++){const r=rnd(i+9);const q=(TIME*.8+r())%1;draw(SPH,{p:[-6+r()*14+lerp(0,3.5,t/1.75)-q*2,hfC(0,-15)+.05+q*.5,-14.5-r()*2.5],s:[.06,.06,.06],c:[.8,.68,.5],noInk:1,noShadow:1});}}
// 13. families hurry underground with animals and food
function cliff(){draw(BOX,{p:[0,3,-6],s:[30,6,6],c:TUFF,pat:6,patS:1.3});draw(BOX,{p:[0,6.2,-6],s:[30,.4,6],c:[.66,.62,.4],pat:1});
 draw(BOX,{p:[0,1.1,-2.98],s:[1.6,2.2,.1],c:[.08,.05,.04],noInk:1});for(let i=0;i<7;i++){const a=i/6*Math.PI;draw(BOX,{p:[Math.cos(a)*.95,2.2+Math.sin(a)*.5,-2.95],r:[0,0,a+Math.PI/2],s:[.42,.18,.12],c:mix3(TUFF,[1,1,1],.15)});}
 house(xf([-7,0,-11]),{w:4,d:4,wall:[.92,.84,.7],roof:[.62,.4,.3]});house(xf([7,0,-12]),{w:4.5,d:4,wall:[.88,.78,.62],roof:[.62,.4,.3]});}
function sFlee(t){const k=ease(ss(0,4.6,t));const E=[lerp(6.5,4.5,k),lerp(3.0,3.4,k),lerp(9,8,k)],TG=[lerp(1,-.4,k),1.2,-2];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,0],r:12}}));ground('fl',(x,z)=>0,[.78,.7,.52],[-60,60,-3,40],7,1.2);cliff();
 for(let i=0;i<7;i++){const st=i*.55;const w=clamp((t-st)/3.2,0,1);if(w>=1)continue;const x=lerp(3+i*1.1,0,w),z=lerp(5+(i%3)*1.4,-2.8,w);
  const yaw=Math.atan2(0-x,-2.8-z);const P=xf([x,0,z],[0,yaw,0]);const sc=z<-2.4?clamp((z+2.8)/.4,0,1):1;if(sc<=0)continue;
  vil(P,i,{walk:1,phase:TIME*6.6+i,armR:i%2?[-.5,0,.1]:undefined,elbowR:i%2?1.6:undefined});if(i%2)crate(cxf(P,xf([.2,.95,.25],[0,0,0],.45)),[.75,.62,.4]);}
 {const w=clamp((t-1.2)/3.6,0,1);const x=lerp(6.5,.3,w),z=lerp(6,-2.2,w);cow(xf([x,0,z],[0,Math.atan2(-x,-2.2-z),0],.8),[.55,.38,.24]);goat(xf([x+1,0,z+1.2],[0,Math.atan2(-x,-2.2-z),0]));goat(xf([x-.6,0,z+1.8],[0,Math.atan2(-x,-2.2-z),0]),[.45,.35,.25]);}
 for(let i=0;i<3;i++)barrel(xf([-3+i*.7,0,-1.8],[0,i,0]));
 camPlaque(E,TG,7,0,1.15,.72,Math.round(20000*ss(.4,4,t)),5,'PEOPLE');}
// 14. the whole city fills up
function sFill(t){const k=ease(ss(0,1.9,t));const TG=[0,-15,-1.5];const E=[lerp(3,0,k),-12,lerp(60,74,k)];cutEnv(E,TG);cutaway({people:ss(0,1.6,t)*1,gold:['living','school','chapel']});}
// 15. air shafts
function sAir(t){const k=ease(ss(0,2.34,t));const TG=[9,lerp(-8,-12,k),-1.5];const E=[TG[0]-2,TG[1]+3,lerp(42,38,k)];cutEnv(E,TG);cutaway({people:1,air:1,gold:['air']});
 for(let j=0;j<3;j++){const q=(TIME*.7+j/3)%1;draw(BOX,{p:[13,-16.6+q*.4,-1.4],s:[3.5,.08,.08],c:[.85,.95,1],u:1,a:.5*Math.sin(q*Math.PI),noInk:1,noShadow:1});}}
// 16. deep wells reached water
function sWell(t){const k=ease(ss(0,1.84,t));const TG=[-12,-18,-1.5];const E=[lerp(-9,-10,k),-16,lerp(56,52,k)];cutEnv(E,TG);cutaway({people:1,gold:['well']});
 const by=lerp(-27,-33.2,ss(0,1.4,t));lineC(null,[-16.5,0,-1.5],[-16.5,by+.4,-1.5],.02,[.6,.5,.35]);barrel(xf([-16.5,by,-1.5],[0,0,0],.45));
 if(t>1.35){const q=ss(1.35,1.84,t);for(let i=0;i<8;i++){const a=i/8*6.28;draw(SPH,{p:[-16.5+Math.cos(a)*.3*q,-33.3+Math.sin(q*3)*.3,-1.5+Math.sin(a)*.3*q],s:[.05,.05,.05],c:[.8,.92,1],noInk:1,noShadow:1});}}}
// room close-up sets (carved rooms)
function room(w,d,h,c){c=c||TUFF;const H2=h+w*.25;draw(BOX,{p:[0,-.1,0],s:[w,.2,d],c:mix3(c,[0,0,0],.14),pat:7,patS:1.5});draw(BOX,{p:[0,H2/2,-d/2],s:[w,H2,.3],c,pat:6,patS:1.5});
 for(const sd of[-1,1])draw(BOX,{p:[sd*w/2,h/2,0],s:[.3,h,d],c,pat:6,patS:1.5});for(let i=0;i<6;i++){const a0=i/6*Math.PI,a1=(i+1)/6*Math.PI,am=(a0+a1)/2,R=w/2;draw(BOX,{p:[Math.cos(am)*R,h+Math.sin(am)*R*.45,0],r:[0,0,am+Math.PI/2],s:[R*(a1-a0)*1.08,.25,d],c,pat:6,patS:1.5});}}
function sStable(t){const k=ease(ss(0,1.7,t));const E=[lerp(2.9,2.4,k),1.9,lerp(4.4,3.8,k)],TG=[-.2,.8,-1];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.4,1],plR:9,plC:[1,.85,.6],sky:[.85,.76,.64],shadow:{c:[0,0,-.5],r:4}}));room(6,5,2.4);
 for(let i=0;i<3;i++){draw(BOX,{p:[-1.8+i*1.8,.55,-2.15],s:[1.3,.5,.5],c:mix3(TUFF,[0,0,0],.2),pat:6});draw(SPH,{p:[-1.8+i*1.8,.82,-2.15],s:[.5,.12,.18],c:[.85,.72,.35],noInk:1});}
 cow(G(xf([-1.2,0,-.9],[0,Math.PI+.2,0],.85),.3),[.55,.38,.24]);goat(G(xf([.7,0,-.6],[0,Math.PI-.4,0]),.3));goat(G(xf([1.6,0,.2],[0,-2,0]),.3),[.45,.35,.25]);
 for(let i=0;i<5;i++)draw(SPH,{p:[2+i*.15,.15,-1.6+i*.3],s:[.45,.18,.3],c:[.88,.76,.38],noInk:1});lamp(xf([2.6,1.5,-2.2]));}
function sPress(t){const k=ease(ss(0,1.1,t));const E=[lerp(2.8,2.5,k),lerp(2.3,2.2,k),lerp(3.4,3.0,k)],TG=[0,.9,-.8];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.3,.8],plR:8,plC:[1,.85,.6],sky:[.85,.76,.64],shadow:{c:[0,0,-.5],r:3.5}}));room(5,4.5,2.4);
 draw(BOX,{p:[0,.3,-.8],s:[2.2,.6,1.6],c:mix3(TUFF,[0,0,0],.1),pat:6});draw(BOX,{p:[0,.61,-.8],s:[1.9,.03,1.3],c:[.42,.1,.28],noInk:1});
 for(let i=0;i<30;i++){const r=rnd(i+5);draw(SPH,{p:[-.8+r()*1.6,.66,-1.4+r()*1.2],s:[.05,.05,.05],c:[.42,.15,.38],noInk:1});}
 draw(BOX,{p:[0,.25,.2],s:[.15,.06,.5],c:[.42,.1,.28],noInk:1});draw(CYL,{p:[0,0,.6],s:[.25,.35,.25],c:[.7,.45,.3]});
 vil(G(xf([0,.62,-.8],[0,.3,0]),.45),0,{walk:.7,phase:TIME*5,shortSleeve:1});for(let i=0;i<3;i++)barrel(xf([-2+i*.6,0,-1.9]));lamp(xf([2.2,1.4,-2.1]));}
function sChapel(t){const k=ease(ss(0,1.2,t));const E=[0,lerp(1.5,1.7,k),lerp(4.2,3.4,k)],TG=[0,1.6,-2];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.2,.5],plR:9,plC:[1,.85,.6],sky:[.85,.76,.64],shadow:{c:[0,0,-1],r:4}}));room(5,6,2.6);
 for(const sd of[-1,1])for(let j=0;j<3;j++){draw(CYL,{p:[sd*1.6,0,-2+j*1.5],s:[.18,2.6,.18],c:mix3(TUFF,[1,1,1],.2),pat:6});}
 draw(BOX,{p:[0,.5,-2.5],s:[1.2,1,.6],c:mix3(TUFF,[1,1,1],.15),pat:6});draw(BOX,{p:[0,1.95,-2.84],s:[.1,.8,.04],c:[.55,.32,.18],noInk:1,gold:.4});draw(BOX,{p:[0,2.12,-2.84],s:[.46,.1,.04],c:[.55,.32,.18],noInk:1,gold:.4});
 for(const sd of[-1,1]){draw(BOX,{p:[sd*1.05,1.85,-2.84],s:[.7,.95,.03],c:[.35,.45,.6],noInk:1});draw(SPH,{p:[sd*1.05,2.05,-2.82],s:[.12,.14,.02],c:[.95,.8,.55],noInk:1});}
 for(let i=0;i<5;i++){const x=-.5+i*.25;draw(CYL,{p:[x,1.0,-2.3],s:[.025,.18,.025],c:[.95,.92,.85]});draw(SPH,{p:[x,1.22,-2.3],s:[.02,.04,.02],c:FLAME,u:1,noInk:1,noShadow:1});}}
function sSchool(t){const k=ease(ss(0,1.45,t));const E=[lerp(2.9,2.5,k),1.9,lerp(4.2,3.7,k)],TG=[-.3,1.0,-1];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.3,.8],plR:9,plC:[1,.85,.6],sky:[.85,.76,.64],shadow:{c:[0,0,-.5],r:4}}));room(6,5,2.6);
 draw(BOX,{p:[-.2,.21,.12],s:[2.8,.42,.4],c:mix3(TUFF,[1,1,1],.1),pat:6});draw(BOX,{p:[-.2,.36,-.55],s:[2.8,.72,.45],c:mix3(TUFF,[1,1,1],.05),pat:6});
 vil(G(xf([-1.5,0,-1.9],[0,.4,0]),.4),4,{armR:[-1.6,0,.3],elbowR:.3,head:[0,.3,0]});
 for(let i=0;i<3;i++)vil(xf([-1.1+i*.9,0,.1],[0,Math.PI,0],.92),i+1,{sit:1,head:[-.05,0,0]});
 draw(BOX,{p:[-.3,1.6,-2.34],s:[1.4,.8,.03],c:[.3,.25,.2],noInk:1});lamp(xf([2.5,1.4,-2.1]));}
// 17. rolling stone doors
function stoneDoor(P,g){draw(CYL,{P,r:[Math.PI/2,0,0],p:[0,0,-.25],s:[.95,.5,.95],c:[.82,.72,.6],pat:6,patS:2,gold:g});draw(CYL,{P,r:[Math.PI/2,0,0],p:[0,0,-.27],s:[.18,.54,.18],c:[.55,.45,.36],noInk:1,gold:g});}
function passage(){draw(BOX,{p:[0,-.1,-3],s:[6,.2,12],c:mix3(TUFF,[0,0,0],.14),pat:7});for(const sd of[-1,1])draw(BOX,{p:[sd*1.2,1.1,-3],s:[1,2.6,12],c:TUFF,pat:6,patS:1.5});draw(BOX,{p:[0,2.35,-3],s:[3.4,.3,12],c:TUFF,pat:6,patS:1.5});
 draw(BOX,{p:[1.0,1,-2.1],s:[1.2,2.1,.6],c:[.04,.03,.02],noInk:1});}
function sStoneA(t){const k=ease(ss(0,3.3,t));const E=[lerp(-.3,-.1,k),1.6,lerp(3.6,3.1,k)],TG=[.3,1.0,-2.6];const roll=ease(ss(1.2,2.9,t));
 env(IN({eye:E,tgt:TG,fov:46,plP:[.4,1.8,.4],plR:7,plC:[1,.85,.6],sky:[.75,.66,.55],shadow:{c:[0,0,-2],r:4}}));passage();
 draw(BOX,{p:[0,1.0,-9],s:[1.4,2,.1],c:[1,.95,.85],u:1,a:1-roll*.9,noInk:1});
 stoneDoor(xf([lerp(1.3,0,roll),.95,-2.1],[0,0,-roll*Math.PI*1.4]),.55);
 vil(G(xf([lerp(-.05,-.5,roll),0,lerp(-1.75,-1.6,roll)],[0,Math.PI/2+.35,0]),.35),2,{armR:[-1.35,0,-.05],elbowR:.4,armL:[-1.35,0,.15],elbowL:.4,lean:-.1,walk:roll>0&&roll<1?.5:0,phase:TIME*4});
 lamp(xf([-.55,1.45,-.4]));}
function sStoneB(t){const k=ease(ss(0,1.84,t));const E=[lerp(-1,.8,k),1.4,lerp(-7.8,-7.0,k)],TG=[0,1.0,-2.1];
 env(IN({eye:E,tgt:TG,fov:46,plP:[0,2,-4.5],plR:6,plC:[.9,.8,.7],sky:[.6,.56,.52],shadow:{c:[0,0,-2.5],r:4},desat:.15}));passage();stoneDoor(xf([0,.95,-2.1],[0,0,1.4*Math.PI]),.55);
 draw(BOX,{p:[0,1.0,-1.6],s:[1.4,2,.1],c:[.04,.03,.02],noInk:1});}
// 18. 1923: families leave for Greece
function sLeave(t){const k=ease(ss(0,2.9,t));const E=[lerp(-4,-2,k),lerp(2.0,3.0,k),lerp(8,9.5,k)],TG=[1,1.1,-3];
 env(E_(DUSK,{eye:E,tgt:TG,fov:44,far:900,desat:.3,shadow:{c:[0,0,-4],r:14}}));ground('cap',hfC,[.82,.72,.56],[-160,160,-220,100],7,1.2);
 house(xf([-5,groundY(hfC,-5,-7,4,4),-7],[0,.2,0]),{w:4,d:4,wall:[.92,.84,.7],roof:[.62,.4,.3]});house(xf([4,groundY(hfC,4,-9,4,4),-9],[0,-.15,0]),{w:4.5,d:4,wall:[.88,.78,.62],roof:[.62,.4,.3]});chimney(xf([10,groundY(hfC,10,-14,2,2)-.2,-14]),6,1.5);
 road(-20,2,20,-2,2.4,hfC);
 for(let i=0;i<5;i++){const x=-3+i*1.5+t*1.2,z=lerp(1.6,-1.4,(x+20)/40)+(i%2)*.4;vil(xf([x,hfC(x,z),z],[0,Math.PI/2-.1,0]),i,{walk:1,phase:TIME*6+i*.8,armR:i%2?[-.5,0,.1]:undefined,elbowR:i%2?1.5:undefined});if(i%2)crate(xf([x+.1,hfC(x,z)+1.1,z+.3],[0,0,0],.4),[.75,.62,.4]);}
 {const x=-6.5+t*1.2,z=lerp(1.6,-1.4,(x+20)/40);cart(xf([x,hfC(x,z),z],[0,Math.PI/2-.1,0]),[.55,.4,.25]);cow(xf([x+2.4,hfC(x+2.4,z),z],[0,Math.PI/2-.1,0],.85),[.4,.3,.22]);for(let i=0;i<3;i++)crate(xf([x,hfC(x,z)+.82,z-.5+i*.5],[0,i,0],.6),[.7,.55,.36]);}}
function sRoad(t){const k=ease(ss(0,2.8,t));const E=[lerp(17,18,k),lerp(1.8,4.2,k),lerp(4,6.5,k)],TG=[lerp(6.5,9.5,k),1.0,-1.5];
 env(E_(DUSK,{eye:E,tgt:TG,fov:44,far:900,desat:.35,shadow:{c:[6,0,0],r:16}}));ground('cap',hfC,[.82,.72,.56],[-160,160,-220,100],7,1.2);road(-20,2,40,-4,2.4,hfC);
 for(let i=0;i<4;i++){const x=4+i*1.6+t*1.2,z=lerp(2,-4,(x+20)/60)+(i%2)*.4;vil(xf([x,hfC(x,z),z],[0,Math.PI/2-.1,0]),i+2,{walk:1,phase:TIME*6+i});}
 signpost(xf([18,hfC(18,-3.5),-3.5]));chimney(xf([-4,groundY(hfC,-4,-10,2,2)-.2,-10]),6,1.4);for(let i=0;i<5;i++){const r=rnd(i+70);tree(xf([-10+i*9,0,-18-r()*6]),1+r()*.3,null,'pine');}}
// 19. the tunnels fall silent; lamps go out one by one
function sSilent(t){const k=ease(ss(0,2.9,t));const TG=[0,-16,-1.5];const E=[lerp(-2,2,k),lerp(-10,-14,k),lerp(70,58,k)];
 cutEnv(E,TG,{desat:.45,fog:[.6,.6,.64]});cutaway({people:0,lamps:1-ss(0,2.2,t)});
 for(let i=0;i<20;i++){const r=rnd(i+90);const q=(TIME*.1+r())%1;draw(SPH,{p:[-16+r()*32,-30+r()*28-q,-.5],s:[.08,.08,.08],c:[1,.95,.85],u:1,a:.35,noInk:1,noShadow:1});}}
// 20. ...until one man knocked down a wall: seen from inside the dark tunnel, light bursts in
function sWallEnd(t){const k=ease(ss(0,2.7,t));const E=[lerp(.4,.15,k),lerp(1.1,1.15,k),lerp(-8.6,-7.6,k)],TG=[0,1.1,-2.4];const br=t>1.2?ss(1.2,1.9,t):0;
 env(IN({eye:E,tgt:TG,fov:46,plP:[0,1.4,-1.8],plR:lerp(2,8,br),plC:[1,.88,.66],sky:lerp(.35,.7,br)*1>0?[lerp(.3,.75,br),lerp(.26,.68,br),lerp(.22,.6,br)]:[.3,.26,.22],fog:[.06,.05,.04],fogD:.05,shadow:false}));
 basement({tb:1.2,t,wallGold:.5*(1-br),fly:.35});draw(SPH,{p:[0,2.25,.2],s:[.4,.4,.4],c:[1,.92,.7],u:1,a:.0001});
 if(br>0){for(let i=0;i<5;i++){draw(BOX,{p:[(i-2)*.18,1.15,-2.9-1.2],r:[0,0,0],s:[.12,.9,2.4],c:[1,.9,.65],u:1,a:.05*br,add:1,noInk:1,noShadow:1});}}}
// archive shelf ending
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 stoneDoor(xf([.2,1.2,1.25],[-.25,.5+t*.2,0],.3),.4);}
// ---------- timeline ----------
const S=[[0,1.52,sGlobe],[1.52,5.54,sHammer],[5.54,7.77,sHole],[7.77,9.34,sStairs],[9.34,14.78,sReveal],[14.78,18.89,sDepth],[18.89,21.91,sTower],[21.91,24.08,sQuestion],
 [24.08,26.72,sTuff],[26.72,28.91,sCarve],[28.91,32.22,sAncient],[32.22,34.6,sExpand],[34.6,36.35,sRaiders],[36.35,40.95,sFlee],[40.95,42.84,sFill],[42.84,45.18,sAir],[45.18,47.02,sWell],
 [47.02,48.7,sStable],[48.7,49.6,sPress],[49.6,50.8,sChapel],[50.8,52.25,sSchool],[52.25,55.55,sStoneA],[55.55,57.39,sStoneB],[57.39,60.3,sLeave],[60.3,63.1,sRoad],[63.1,66.0,sSilent],[66.0,68.7,sWallEnd],[68.7,76.6,sArchive]];
const END=76.6;
const YP=y=>(y+1000)/3000;
const RIB=[[1.52,YP(1963),'1963'],[28.91,YP(-750),'c. 750 BC'],[32.22,YP(800),'BYZANTINE ERA'],[57.39,YP(1923),'1923'],[66.0,YP(1963),'1963']];
function overlays(T,fn,lt){const al=ss(1.52,2.0,T)*(1-ss(68.4,68.7,T));
 const yr=T<28.91?'TURKEY · 1963':T<32.22?'c. 750 BC':T<57.39?'BYZANTINE ERA':T<66?'1923':'1963';
 badge('DERINKUYU',yr,34.73,38.37,T,al);
 ribbon(T,RIB,['1000 BC','AD 2000'],al);
 seal(1,'THE DISCOVERY',5.6,T);seal(2,'THE BUILDERS',21.95,T);seal(3,'THE REFUGE',36.4,T);seal(4,'THE SILENCE',57.45,T);
 if(fn===sHammer)tag('A BASEMENT, 1963',W/2,420,1.8,5.4,T,{size:40});
 if(fn===sStairs)tag('DOWN... AND DOWN',W/2,420,7.9,9.2,T,{size:40});
 if(fn===sReveal){tag('A WHOLE CITY BELOW',W/2,420,9.6,13.2,T,{size:40});bigText([['DERINKUYU',110,GOLD]],13.45,14.75,T,600);}
 if(fn===sTower)tag('≈ A 25-STOREY BUILDING',W/2,420,19.4,21.8,T,{size:36});
 if(fn===sQuestion)bigText([['WHO DUG IT?',92,PARCH],['AND WHY?',92,GOLD]],23.15,24.05,T,700);
 if(fn===sTuff)tag('SOFT VOLCANIC ROCK: TUFF',W/2,420,24.3,26.6,T,{size:34});
 if(fn===sCarve)tag('EASY TO CARVE',W/2,420,26.9,28.8,T,{size:40});
 if(fn===sAncient)museum('THE FIRST DIGGERS','possibly the Phrygians','c. 8th–7th century BC',560,900,29.2,32.1,T,'r');
 if(fn===sExpand)tag('NEW LEVELS, DEEPER AND DEEPER',W/2,420,32.4,34.5,T,{size:30});
 if(fn===sRaiders)tag('RAIDERS!',W/2,420,34.8,36.3,T,{size:46});
 if(fn===sFlee)tag('WITH ANIMALS & FOOD',W/2,420,38.2,40.8,T,{size:36});
 if(fn===sFill)tag('VANISHED UNDERGROUND',W/2,420,41.0,42.8,T,{size:36});
 if(fn===sAir)tag('AIR SHAFTS',W/2,420,43.0,45.1,T,{size:42});
 if(fn===sWell)tag('DEEP WELLS',W/2,420,45.3,46.95,T,{size:42});
 if(fn===sStable)tag('STABLES',W/2,420,47.15,48.65,T,{size:42});
 if(fn===sPress)tag('WINE PRESS',W/2,420,48.75,49.55,T,{size:42});
 if(fn===sChapel)tag('CHAPEL',W/2,420,49.65,50.75,T,{size:42});
 if(fn===sSchool)tag('A SCHOOL?',W/2,420,50.85,52.2,T,{size:42});
 if(fn===sStoneA)tag('ROLLING STONE DOOR',W/2,420,52.6,55.5,T,{size:38});
 if(fn===sStoneB)tag('SHUT FROM THE INSIDE',W/2,420,55.65,57.3,T,{size:36});
 if(fn===sLeave)tag('1923: SENT TO GREECE',W/2,420,58.8,60.25,T,{size:38});
 if(fn===sRoad)tag('A POPULATION EXCHANGE',W/2,420,60.4,63.0,T,{size:36});
 if(fn===sSilent)tag('FORGOTTEN FOR 40 YEARS',W/2,420,64.0,65.95,T,{size:34});
 if(fn===sWallEnd)tag('1963',W/2,420,66.6,68.6,T,{size:46});
 if(fn===sArchive){archiveCard([['DERINKUYU'],'In Turkish, the name means','"deep well". Today, visitors','can climb down into part','of the hidden city.'],68.9,T);{const a=ss(74.4,75.0,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(74.4,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
