// ===== VASA (Stockholm, 10 Aug 1628) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
const LON=18.07,LAT=59.33;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1],noShadow:1},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
// ---------- mesh helpers (from the brig asset) ----------
function gridMesh(V,both,eps){const ni=V.length,nj=V[0].length;const P=[],N=[],I=[];
 const nrm=(i,j)=>{const a=V[Math.min(ni-1,i+1)][j],b=V[Math.max(0,i-1)][j],c=V[i][Math.min(nj-1,j+1)],d=V[i][Math.max(0,j-1)];return norm(cross(sub(a,b),sub(c,d)));};
 for(const side of both?[1,-1]:[1]){const base=P.length/3;for(let i=0;i<ni;i++)for(let j=0;j<nj;j++){const n=nrm(i,j);const v=V[i][j];const e=side<0?(eps||.012):0;P.push(v[0]-n[0]*e,v[1]-n[1]*e,v[2]-n[2]*e);N.push(n[0]*side,n[1]*side,n[2]*side);}
  for(let i=0;i<ni-1;i++)for(let j=0;j<nj-1;j++){const a=base+i*nj+j,b=a+nj,c=b+1,d=a+1;if(side>0)I.push(a,b,c,a,c,d);else I.push(a,c,b,a,d,c);}}
 return mesh(P,N,I);}
// galleon hull: +z bow, waterline y=0. Tall upperworks with tumblehome (narrower at the top), like Vasa.
function galleonHull(L,B,F,Dr){const N=40;
 const bw=u=>u>.66?Math.pow(Math.max(0,1-Math.pow((u-.66)/.34,2)),.6):(u<.1?.74+.26*Math.sin(u/.1*Math.PI/2):1);
 const top=u=>F+1.9*ss(.3,0,u)+.5*ss(.8,1,u);const dk=u=>Dr*(1-.8*ss(.82,1,u)-.2*ss(.1,0,u));
 const up=[[.8,1],[.88,.75],[.96,.45],[1,.2],[.99,0]],lo=[[.99,0],[.92,-.3],[.7,-.65],[.36,-.9],[0,-1]];
 const pt=(u,px,py,sd)=>{const z=(u-.5)*L,w=Math.max(bw(u),.015)*B/2;return[sd*px*w,py>=0?py*top(u):py*dk(u),z];};
 const U=[];for(let i=0;i<=N;i++)U.push(i/N);
 const upper=sd=>U.map(u=>up.map(([x,y])=>pt(u,x,y,sd)));
 const lower=U.map(u=>[...lo.map(([x,y])=>pt(u,x,y,-1)),...lo.slice(0,-1).reverse().map(([x,y])=>pt(u,x,y,1))]);
 const deckY=u=>F-.15+1.9*ss(.3,0,u)*.9+.5*ss(.8,1,u)*.9;
 const deck=U.map(u=>{const w=Math.max(bw(u),.015)*B/2*.78,z=(u-.5)*L;return[[-w,deckY(u),z],[0,deckY(u)+.05,z],[w,deckY(u),z]];});
 const rail=sd=>U.map(u=>{const w=Math.max(bw(u),.015)*B/2*.8,z=(u-.5)*L,y=top(u);return[[sd*w*1.03,y+.25,z],[sd*w*.92,y+.27,z]];});
 const tr=(()=>{const ring=[...up.map(([x,y])=>pt(0,x,y,-1)),...up.slice().reverse().map(([x,y])=>pt(0,x,y,1))];const c=[0,top(0)*.5,-L/2];const P=[],Nn=[],I=[];P.push(...c);Nn.push(0,0,-1);ring.forEach(v=>{P.push(...v);Nn.push(0,0,-1);});for(let k=1;k<ring.length;k++)I.push(0,k,k+1);return mesh(P,Nn,I);})();
 return{up:[gridMesh(upper(1),1),gridMesh(upper(-1),1)],lo:gridMesh(lower,1),deck:gridMesh(deck,1),rail:[gridMesh(rail(1),1),gridMesh(rail(-1),1)],tr,top,deckY,bw,L,B,F,
  w:(u,y)=>{const bb=Math.max(bw(u),.015)*B/2;const f=y>=0?lerp(.99,.8,clamp(y/top(u),0,1)):.99;return bb*f;}};}
const VH=galleonHull(26,6.6,4.3,2.5);
// billowed sail
const SAILC=new Map();
function sailMesh(key,bl,br,tr,tl,bul){if(SAILC.has(key))return SAILC.get(key);
 const V=[];const n=10;for(let i=0;i<=n;i++){const t=i/n;const row=[];for(let j=0;j<=n;j++){const s=j/n;const b=[0,1,2].map(q=>(1-t)*((1-s)*bl[q]+s*br[q])+t*((1-s)*tl[q]+s*tr[q]));
  const f=Math.sin(Math.PI*s)*Math.sin(Math.PI*(.12+t*.8));row.push([b[0]+bul[0]*f,b[1]+bul[1]*f,b[2]+bul[2]*f]);}V.push(row);}
 const m=gridMesh(V,1,.02);SAILC.set(key,m);return m;}
const SAILCOL=[.96,.93,.84],HULLC=[.36,.22,.13],GILT=[.95,.72,.28],PORTRED=[.75,.16,.12];
// gun ports: rows on both sides. o.open = lower ports open (lids up), o.gPorts = gold glow on lower row
function gunports(P,o){const S=VH;for(const sd of[-1,1]){for(const[row,y,n,z0,dz]of[[0,1.15,12,-9.4,1.6],[1,2.55,12,-9.6,1.6]]){for(let i=0;i<n;i++){const z=z0+i*dz,u=z/S.L+.5;const w=S.w(u,y);
   const open=row==1||o.open;const g=row==0?(o.gPorts||0):0;
   draw(BOX,{P,p:[sd*(w+.01),y,z],s:[.06,.56,.56],c:open?[.04,.03,.03]:PORTRED,noInk:1,gold:g*.5});
   if(open){draw(BOX,{P,p:[sd*(w+.22),y+.5,z],r:[0,0,sd*-1.1],s:[.06,.56,.6],c:PORTRED,gold:g});
    if(!o.noGuns)draw(CYL,{P,p:[sd*(w-.2),y,z],r:[0,0,sd*Math.PI/2],s:[.11,.75,.11],c:[.42,.32,.18],g:.7,noInk:1});}
   else draw(SPH,{P,p:[sd*(w+.05),y,z],s:[.04,.16,.16],c:GILT,g:.8,noInk:1});}}}}
// the ship. o: {sails:0..1, gold, open, gPorts, flags, cut (clip plane), noRig}
function vasa(P,o){o=o||{};const g=o.gold||0;const S=VH,L=S.L,B=S.B;const cl=o.cut?{clip:o.cut}:{};
 const Q=(x)=>Object.assign({P,gold:g},cl,x);
 S.up.forEach((m,i)=>draw(m,Q({c:HULLC,pat:2,patS:1.6,gold:i==1&&o.gPort?o.gPort:g})));draw(S.lo,Q({c:[.3,.2,.13],pat:2,patS:1.6}));draw(S.tr,Q({c:[.35,.2,.12]}));
 S.rail.forEach(m=>draw(m,Q({c:[.5,.3,.16]})));draw(S.deck,Q({c:[.72,.58,.4],pat:2,patS:2.2}));
 // painted bands + gilded wales
 for(const sd of[-1,1])for(const[y,c]of[[.55,[.18,.12,.08]],[1.85,[.18,.12,.08]],[3.3,PORTRED]]){for(let i=0;i<14;i++){const z=-11.4+i*1.65,u=z/L+.5;const w=S.w(u,y);
   draw(BOX,Q({p:[sd*(w+.02),y,z],r:[0,Math.atan2((S.w(u+.03,y)-S.w(u-.03,y))*sd,1.56),0],s:[.06,.16,1.7],c,noInk:1}));}}
 gunports(P,Object.assign({},o));
 // stern castle + gilded transom
 const tz=-L/2;draw(BOX,Q({p:[0,S.top(.03)+.7,tz+2.6],s:[4.6,1.4,5.2],c:HULLC,pat:2,patS:2}));draw(BOX,Q({p:[0,S.top(.03)+1.45,tz+2.6],s:[4.9,.12,5.5],c:[.5,.3,.16]}));
 draw(BOX,Q({p:[0,S.top(0)*.62,tz-.12],s:[4.4,S.top(0)*1.05,.2],c:[.2,.32,.55]}));
 for(let i=0;i<5;i++)draw(BOX,Q({p:[-1.6+i*.8,S.top(0)*.62,tz-.25],s:[.16,S.top(0)*.95,.12],c:GILT,g:.8}));
 draw(SPH,Q({p:[0,S.top(0)*.62+.9,tz-.35],s:[.9,.9,.2],c:GILT,g:.9}));
 for(let i=0;i<3;i++)draw(BOX,Q({p:[-1.2+i*1.2,S.top(0)*.4,tz-.3],s:[.6,.45,.06],c:[.95,.85,.55],u:o.lamp?1:0,noInk:1}));
 draw(SPH,Q({p:[0,S.top(0)+2.2,tz+.4],s:[.3,.4,.3],c:GILT,g:.9}));
 // beakhead + figurehead lion
 const bt=S.top(1);draw(BOX,Q({p:[0,bt-.8,L/2+1.2],r:[-.35,0,0],s:[.7,.5,3.0],c:HULLC}));
 draw(SPH,Q({p:[0,bt-.5,L/2+2.5],s:[.28,.34,.55],c:GILT,g:.9}));draw(SPH,Q({p:[0,bt-.15,L/2+2.75],s:[.2,.22,.22],c:GILT,g:.9}));
 // bowsprit
 const bs0=[0,bt-.2,L/2-1.5],bs1=[0,bt+3,L/2+8];lineC(P,bs0,bs1,.22,[.45,.32,.2],Object.assign({noShadow:0},cl));
 if(o.noRig)return;
 // masts: fore, main, mizzen
 const M=[[7.2,26,13],[-1,30,15],[-8.6,21,0]];const sails=o.sails===undefined?1:o.sails;
 M.forEach(([z,h,yw],k)=>{const u=z/L+.5,y0=S.deckY(u);draw(CYL,Q({p:[0,y0-.3,z],s:[.34,h*.6,.34],c:[.55,.4,.25]}));draw(CYL,Q({p:[0,y0+h*.58,z],s:[.22,h*.44,.22],c:[.58,.43,.27]}));
  draw(BOX,Q({p:[0,y0+h*.58,z],s:[2.2,.18,1.6],c:[.42,.28,.16]}));
  // shrouds
  for(const sd of[-1,1])for(let q=0;q<4;q++){const zb=z-1.2+q*.7;lineC(P,[sd*S.w(zb/L+.5,S.top(zb/L+.5))*1.05,S.top(zb/L+.5)+.3,zb],[sd*.9,y0+h*.58,z],.035,[.12,.1,.08]);}
  if(k<2){// two square sails
   const yd=[[y0+h*.26,yw],[y0+h*.58+.4,yw*.82],[y0+h*.98,yw*.6]];
   for(let s=0;s<2;s++){const[ya,wa]=yd[s],[yb,wb]=yd[s+1];draw(CYL,Q({p:[-wa/2,ya,z+.4],r:[0,0,-Math.PI/2],s:[.14,wa,.14],c:[.45,.32,.2]}));
    if(sails>0){const drop=(1-sails)*(yb-ya-.3);draw(sailMesh('sq'+k+s+(sails<1?Math.round(sails*20):''),[-wa/2*.97,ya+.15+(1-sails)*(yb-ya-.4),z+.4],[wa/2*.97,ya+.15+(1-sails)*(yb-ya-.4),z+.4],[wb/2*.97,yb-.2,z+.4],[-wb/2*.97,yb-.2,z+.4],[0,0,1.6*sails+.1]),Q({c:SAILCOL,g:.1}));}
    else draw(CYL,Q({p:[-wa/2*.9,yb-.4,z+.4],r:[0,0,-Math.PI/2],s:[.2,wa*.9,.2],c:[.88,.84,.72]}));}
   draw(CYL,Q({p:[-yd[2][1]/2,yd[2][0],z+.4],r:[0,0,-Math.PI/2],s:[.11,yd[2][1],.11],c:[.45,.32,.2]}));}
  else{// mizzen lateen
   lineC(P,[0,y0+2.5,z+4],[0,y0+h*.8,z-5],.12,[.45,.32,.2],cl);
   if(sails>0)draw(sailMesh('lat',[0,y0+2.7,z+3.6],[0,y0+2.7,z+3.6],[0,y0+h*.78,z-4.6],[0,y0+2.9,z-3.5],[1.2,0,0]),Q({c:SAILCOL,g:.1}));}
  // stays + flags
  lineC(P,[0,y0+h*1.02,z],k==0?bs1:[0,S.deckY((M[k-1][0]/L)+.5)+M[k-1][1]*.6,M[k-1][0]],.03,[.12,.1,.08]);
  if(o.flags!==0){const fy=y0+h*1.04;for(let i=0;i<6;i++){const uu=i/6;draw(BOX,Q({p:[0,fy+Math.sin(TIME*5+uu*4)*.06*uu,z-.35-uu*2.2],s:[.03,1.1,.37],c:[.12,.33,.68],noInk:1}));}
   draw(BOX,Q({p:[.02,fy,z-.35-.85],s:[.035,.22,2.2],c:[1,.82,.12],noInk:1}));draw(BOX,Q({p:[.02,fy,z-1.05],s:[.035,1.1,.25],c:[1,.82,.12],noInk:1}));}});}
// pose on water: heel (roll) to port is +z rotation sign handled by caller
function shipXF(p,yaw,roll,t,bob){bob=bob===undefined?1:bob;return xf([p[0],p[1]+Math.sin(t*1.1)*.1*bob,p[2]],[Math.sin(t*.8)*.012*bob,yaw,roll+Math.sin(t*.95)*.015*bob]);}
// ---------- world ----------
const DAY={sky:[.86,.9,.95],gnd:[.5,.52,.5],sunC:[.95,.88,.74],sunD:[-.45,.75,.5],fog:[.84,.9,.96],fogD:.0022,skyTop:[.32,.55,.9],clouds:.5,toon:.14};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.92,.86,.76],gnd:[.5,.42,.34],sunC:[.74,.68,.58],sunD:[-.3,.85,.4],fog:[.5,.44,.38],fogD:.01,plC:[1,.9,.72],plR:12,toon:.12},o);
const DEEP=o=>Object.assign({noSky:1,bg:[.06,.25,.3],sky:[.4,.62,.64],gnd:[.2,.3,.3],sunC:[.5,.66,.66],sunD:[-.2,.9,.3],fog:[.07,.27,.32],fogD:.016,toon:.12,ao:.25},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function sea(){draw(BOX,{p:[0,-.5,0],s:[1600,1,1600],c:[.12,.36,.5],g:.6,pat:5,patS:.35});}
// sailors / townsfolk / officers (1620s)
const SK=SKINS;
function headXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));}
function brim(HT,c){draw(CYL,{P:HT,p:[0,.07,0],s:[.15,.16,.15],c:c||[.15,.12,.1]});draw(CYL,{P:HT,p:[0,.06,0],s:[.3,.02,.3],c:c||[.15,.12,.1]});}
function ruff(P,BN){const HT=cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.44,0]));draw(CYL,{P:HT,p:[0,0,0],s:[.15,.05,.14],c:[.97,.96,.92],noInk:1});}
const COATS=[[.3,.22,.16],[.2,.25,.38],[.45,.18,.14],[.25,.3,.22],[.5,.42,.3],[.16,.16,.2]];
function sailor(P,i,o){o=o||{};return person(P,Object.assign({coat:COATS[i%6],jacket:i%2==0,shirt:[.93,.9,.84],pants:[.55,.48,.38],shoes:[.2,.15,.1],hair:HAIRS[i%4==3?2:i%3],hat:i%3==0?'cap':'none',hatc:[.6,.2,.15],seed:10+i,beard:i%4==1?1:0},o));}
function towns(P,i,o){o=o||{};const fem=i%3==1;let BN;if(fem)BN=person(P,Object.assign({female:1,dress:[[.55,.2,.2],[.25,.3,.5],[.35,.4,.25]][i%3],coat:[[.55,.2,.2],[.25,.3,.5],[.35,.4,.25]][i%3],hair:HAIRS[(i+1)%3],hairStyle:'bun',seed:40+i},o));
 else{BN=person(P,Object.assign({coat:COATS[(i+2)%6],longcoat:1,shirt:[.95,.94,.9],pants:[.2,.18,.16],hair:HAIRS[i%3],seed:40+i,moustache:i%2},o));if(!o.noHat)brim(headXF(P,BN));}return BN;}
function officer(P,i,o){o=o||{};P=Object.assign({},P,{gold:o.gold||0});const BN=person(P,Object.assign({coat:i==0?[.15,.2,.4]:[.35,.2,.14],longcoat:1,shirt:[.97,.96,.93],pants:[.25,.22,.2],shoes:[.18,.12,.08],hair:HAIRS[i==0?2:0],moustache:1,beard:1,seed:70+i},o));ruff(P,BN);if(!o.noHat)brim(headXF(P,BN),[.1,.08,.07]);return BN;}
function king(P,o){o=o||{};P=Object.assign({},P,{gold:o.gold||0});const BN=person(P,Object.assign({coat:[.8,.66,.42],longcoat:1,shirt:[.97,.96,.93],pants:[.22,.2,.2],shoes:[.15,.1,.07],hair:[.62,.45,.22],moustache:1,beard:1,seed:5},o));ruff(P,BN);
 // blue sash + gold chain
 const T=cxf(boneXF(Object.assign({},P),BN,1),xf([0,1.15,0]));draw(BOX,{P:T,p:[0,.05,.135],r:[0,0,.7],s:[.07,.5,.03],c:[.15,.3,.7],noInk:1,gold:o.gold||0});return BN;}
// Stockholm waterfront
let GK='';const flatHF=()=>0;
function ground(key,hf,c,box,pat){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:1.1});}
function quay(z0){// stone quay edge along x at z=z0 (land is z>z0)
 draw(BOX,{p:[0,.35,z0+30],s:[400,1.3,60],c:[.62,.6,.56],pat:6,patS:1.5});draw(BOX,{p:[0,.72,z0+.4],s:[400,.1,.8],c:[.7,.68,.62],pat:6});
 for(let i=0;i<10;i++){const x=-40+i*9;draw(CYL,{p:[x,.7,z0+.6],s:[.2,.6,.2],c:[.3,.24,.18]});}}
function town(z0,n){const cols=[[.88,.76,.55],[.86,.6,.44],[.92,.86,.72],[.78,.5,.38],[.9,.82,.6]];for(let i=0;i<n;i++){const x=-44+i*8.2;house(xf([x,.7,z0],[0,Math.PI,0]),{w:6.5,d:6,floors:2+(i%3==0?1:0),style:i%2?'plaster':'brick',wall:cols[i%5],roof:[.55,.25,.18],trim:[.95,.92,.85]});}
 // church spire
 draw(BOX,{p:[6,7,z0+6],s:[4,14,4],c:[.82,.55,.42],pat:3});draw(CONE,{p:[6,14,z0+6],s:[2.6,9,2.6],c:[.25,.42,.36]});}
function crowd(z,x0,x1,n,t,seed,wave){const R=rnd(seed);for(let i=0;i<n;i++){const x=lerp(x0,x1,(i+R()*.6)/n),zz=z+R()*2.2;const w=wave&&(i%2==0);const ph=t*6+i;
 towns(xf([x,.7,zz],[0,Math.PI+(R()-.5)*.6,0]),i,w?{armR:[-2.6+.35*Math.sin(ph),0,.25],elbowR:.4,head:[.25,0,0]}:{head:[.2,0,0]});}}
function smoke(p,t0,t,n){if(t<t0)return;const d=t-t0;for(let i=0;i<(n||6);i++){const q=d*.7+i*.08;const s=.3+q*1.2;draw(SPH,{p:[p[0]+Math.sin(i*2.1)*q*1.2,p[1]+q*1.6,p[2]+Math.cos(i*1.7)*q*1.2],s:[s,s,s],c:[.92,.92,.9],a:clamp(.6-q*.4,0,.6),u:1,noInk:1,noShadow:1});}}
// ================= SCENES =================
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
function sGlobe(t){const k=ease(ss(0,2.0,t));env({...SPACE,eye:[0,0,lerp(6.2,3.6,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.8,1.4,t));stars(90,40);}
// 1. thousands cheer on the quay; Vasa sails past
const SHIP0=[0,0,-22];
function sCheer(t){let E,TG;const sp=xf([lerp(-14,-6,t/12),0,-24],[0,Math.PI/2,0]);
 if(t<3.0){const k=ease(ss(0,3,t));E=[lerp(-12,-10,k),lerp(3.4,3.8,k),lerp(9,7.5,k)];TG=[lerp(-10,-9,k),11,-40];}
 else{const k=ease(ss(3,6.2,t));E=[lerp(-40,-48,k),lerp(14,20,k),lerp(-2,-10,k)];TG=[lerp(-10,-7,k),10,-40];}
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:t<3?[-7,0,2]:[-8,0,-40],r:t<3?10:24}}));sea();quay(-1);town(16,11);
 crowd(0,-16,2,t<3?16:12,t,4,1);
 // boats in the harbour
 for(const[x,z,y]of[[8,-14,.4],[-30,-12,-.6],[14,-34,1.2]]){const P=xf([x,0,z],[0,y,0]);draw(SPH,{P,p:[0,0,0],s:[.8,.4,2.4],c:[.5,.36,.22],pat:2});}
 const P=shipXF([lerp(-14,-4,t/6.2),0,-40],Math.PI/2,0,t);vasa(P,{sails:1,gold:t>3.3?.55:0});}
// 2. she heels and slips under; then the wreck on the harbour floor
function sSink(t){if(t<1.7){const k=ss(0,1.7,t);const E=[lerp(-10,-6,k),lerp(12,10,k),lerp(-80,-74,k)],TG=[-4,7,-24];env(D({eye:E,tgt:TG,fov:44,desat:.2,shadow:{c:[-4,0,-24],r:24}}));sea();quay(-1);town(16,11);crowd(0,-10,2,10,t,9,0);
  const P=xf([-4,lerp(0,-7,k*k),-24],[0,Math.PI/2,lerp(.35,1.0,k)]);vasa(P,{sails:1,open:1});
  for(let i=0;i<10;i++){const q=(t*.9+i*.1)%1;draw(SPH,{p:[-4+Math.sin(i*2)*5*q,.1,-24+Math.cos(i*3)*3*q],s:[.6+q*2,.15,.6+q*2],c:[.96,.98,1],a:.6*(1-q),u:1,noInk:1,noShadow:1});}}
 else{const k=ease(ss(1.7,3.9,t));const E=[lerp(30,24,k),lerp(-16,-22,k),lerp(30,24,k)],TG=[0,-26,0];env(DEEP({eye:E,tgt:TG,fov:46,plP:[3,-22,6],plC:[.5,.8,.8],plR:18,shadow:{c:[0,-30,0],r:16}}));
  draw(BOX,{p:[0,-31,0],s:[200,2,200],c:[.42,.4,.32],pat:7,patS:.8});for(let i=0;i<14;i++){const R=rnd(i+2);rock(xf([(R()-.5)*40,-30,(R()-.5)*40]),1+R()*2,[.36,.36,.32],i);}
  vasa(xf([0,-28.2,0],[.06,.4,.22]),{sails:0,noRig:0,flags:0,gold:.4});
  // light shafts + particles
  for(let i=0;i<5;i++)draw(CYL,{p:[-8+i*4,-14,-4+i*2],r:[.2,0,.15],s:[.9,30,.9],c:[.7,.95,.95],a:.07,u:1,add:1,noInk:1,noShadow:1});
  for(let i=0;i<40;i++){const R=rnd(i*7+1);draw(SPHL,{p:[(R()-.5)*24,-30+((R()*20+t*.4)%20),(R()-.5)*24],s:[.05,.05,.05],c:[.8,.95,.9],u:1,a:.5,noInk:1,noShadow:1});}}}
// 3. rewind
function sRewind(t){const k=ease(ss(0,1,t));const E=[lerp(24,0,k),lerp(-22,6,k),lerp(24,30,k)],TG=[0,lerp(-27,4,k),0];
 if(E[1]<0){env(DEEP({eye:E,tgt:TG,fov:46,desat:.5}));draw(BOX,{p:[0,-31,0],s:[200,2,200],c:[.42,.4,.32],pat:7});vasa(xf([0,-28.2,0],[.06,.4,.22]),{sails:0,flags:0});}
 else{env(D({eye:E,tgt:[0,4,-10],fov:46,desat:.5}));sea();vasa(shipXF([0,0,-10],Math.PI/2,0,0),{sails:0});}}
// 4. the king: museum exhibit on a turning plinth
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.55,.42,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.24,.3,.44],pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:[.24,.3,.44],pat:6});
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-3+i*2,.85,2.4],[-1+i*2,.85,2.4],.03,[.15,.25,.55]);
 // a model of the ship on the back wall shelf
 draw(BOX,{p:[3.6,1.9,-5.6],s:[2.6,.08,.7],c:[.4,.26,.15]});}
function sKing(t){const a=.75-t*.3;const R=lerp(5.8,5.0,ease(ss(0,3.4,t)));const E=[Math.sin(a)*R,lerp(2.4,2.1,ss(0,3.4,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.88,.66],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 const KP=xf([0,1.08,0],[0,t*.25,0]);king(KP,{gold:.55,armR:[-.4,0,.3],elbowR:1.0,head:[.1,0,0]});
 draw(CONE,{p:[0,4,0],r:[Math.PI,0,0],s:[.9,1.6,.9],c:[1,.95,.8],u:1,a:.08,add:1,noInk:1,noShadow:1});
 vasaMini(xf([3.6,1.95,-5.6],[0,Math.PI/2,0],.09));}
function vasaMini(P){vasa(P,{sails:1,flags:0});}
// 5. two gun decks: cutaway at the shipyard, cannons appear row by row
function cannon(P,g){draw(CYL,{P,p:[0,.32,0],r:[Math.PI/2,0,0],s:[.13,1.5,.13],c:[.62,.45,.2],g:.8,gold:g});draw(BOX,{P,p:[0,.16,-.3],s:[.5,.26,.9],c:[.45,.28,.15],gold:g*.6});for(const sd of[-1,1])draw(CYL,{P,p:[sd*.27,.12,-.3],r:[0,0,Math.PI/2],s:[.13,.06,.13],c:[.35,.22,.12],noInk:1});}
function sDecks(t){const k=ease(ss(0,3.9,t));const E=[lerp(17,14,k),lerp(7,5.5,k),lerp(15,9,k)],TG=[-1,4,lerp(1,-1,k)];
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,2,0],r:16},clip:[1,0,0,-.02]}));
 ground('F',flatHF,[.6,.56,.48],[-80,80,-80,80],7);
 // cradle on the slipway
 for(let i=0;i<6;i++)draw(BOX,{p:[0,.25,-10+i*4],s:[7,.5,.6],c:[.5,.36,.22],pat:2,clip:[0,0,0,-1]});
 const P=xf([0,2.9,0]);vasa(P,{sails:0,noRig:1,cut:[1,0,0,-.02],noGuns:1});
 // inner decks + cannons (left half only shows because of clip)
 const S=VH;for(const[y,row]of[[1.15-.4,0],[2.55-.4,1]]){draw(BOX,{p:[-1.4,2.9+y,0],s:[2.8,.1,22],c:[.72,.58,.4],pat:2,patS:2,clip:[0,0,0,-1]});
  for(let i=0;i<12;i++){const z=(row?-9.6:-9.4)+i*1.6;const show=ss(.4+row*1.4+i*.08,.7+row*1.4+i*.08,t);if(show<=0)continue;
   const w=S.w(z/S.L+.5,y+.4);cannon(xf([-w+.75,2.9+y+.05,z],[0,-Math.PI/2,0],.9*show),row==1?.6:.6);}}
 camPlaque(E,TG,4.5,0,-.9,.6,Math.round(64*ss(.4,3.2,t)),2,'BRONZE CANNONS');}
// 6. centre of gravity explainer (cross-section model)
function hullSection(){const pts=[];const N=24;// convex outline (x,y): keel at -2.5, beam 3.3 at y~.3, tumblehome to 2.6 at top 4.6
 for(let i=0;i<=N;i++){const a=-Math.PI/2+i/N*Math.PI;const y=a<0?-2.5*Math.pow(-Math.sin(a),1.1):4.6*Math.sin(a);const x=a<0?3.3*Math.pow(Math.cos(a),.55):lerp(3.3,2.6,Math.pow(Math.sin(a),2));pts.push([x,y]);}
 const ring=[...pts,...pts.slice(1,-1).reverse().map(([x,y])=>[-x,y])];const P=[],Nn=[],I=[];const hz=.6;
 // front + back faces as fans, plus sides
 for(const sd of[1,-1]){const base=P.length/3;P.push(0,1,sd*hz);Nn.push(0,0,sd);ring.forEach(([x,y])=>{P.push(x,y,sd*hz);Nn.push(0,0,sd);});for(let k=1;k<=ring.length;k++){const a=base+k,b=base+(k%ring.length)+1;if(sd>0)I.push(base,a,b);else I.push(base,b,a);}}
 const base=P.length/3;ring.forEach(([x,y],k)=>{const q=ring[(k+1)%ring.length];const n=norm([q[1]-y,-(q[0]-x),0]);P.push(x,y,hz,x,y,-hz);Nn.push(...n,...n);});
 for(let k=0;k<ring.length;k++){const a=base+k*2,b=base+((k+1)%ring.length)*2;I.push(a,a+1,b+1,a,b+1,b);}
 return mesh(P,Nn,I);}
let HSEC=null;
function sGravity(t){if(!HSEC)HSEC=hullSection();const k=ease(ss(0,7,t));const E=[lerp(-1.5,1.2,k),lerp(1.6,1.2,k),lerp(27,24,k)],TG=[0,1.0,0];
 env({noSky:1,bg:[.12,.2,.34],sky:[.8,.84,.9],gnd:[.4,.42,.5],sunC:[.8,.78,.74],sunD:[-.3,.7,.8],fog:[.12,.2,.34],fogD:.002,eye:E,tgt:TG,fov:40,shadow:false,ao:.2,toon:.12,ink:.9});
 // blueprint grid
 for(let i=-8;i<=8;i++){draw(BOX,{p:[i*1.2,1,-3],s:[.025,22,.02],c:[.3,.45,.65],u:1,noInk:1});draw(BOX,{p:[0,1+i*1.2,-3],s:[22,.025,.02],c:[.3,.45,.65],u:1,noInk:1});}
 const tip=t<5.2?0:(t-5.2);const roll=tip>0?Math.sin(tip*3.2)*.14*(1+tip*1.4)+ -.5*ss(.4,1.9,tip)*0:0;
 const rr=t<5.2?Math.sin(t*1.6)*.04:Math.sin(tip*3.4)*(.08+tip*.18)-ss(.9,2.3,tip)*.55;
 const P=xf([0,0,0],[0,0,rr]);draw(HSEC,{P,c:[.55,.36,.2],pat:2,patS:1.3});
 // decks
 for(const y of[1.0,2.4,3.8])draw(BOX,{P,p:[0,y,.65],s:[y<3?5.6:5.0,.08,.06],c:[.32,.2,.1],noInk:1});
 // ballast stones in the bottom
 for(let i=0;i<5;i++)draw(SPH,{P,p:[-1+i*.5,-1.9,.62],s:[.22,.18,.04],c:[.55,.55,.55],noInk:1});
 // cannons drop in on both gun decks
 for(const[y,row]of[[1.0,0],[2.4,1]])for(const sd of[-1,1]){const d=ss(1.4+row*.8+(sd>0?.3:0),2.0+row*.8+(sd>0?.3:0),t);if(d<=0)continue;const cy=y+.25+(1-d)*3;
  draw(CYL,{P,p:[sd*2.1,cy,.66],r:[0,0,Math.PI/2],s:[.17,1.2,.17],c:[.62,.45,.2],g:.8,noInk:0});draw(BOX,{P,p:[sd*2.1,cy-.2,.66],s:[1.1,.2,.06],c:[.4,.26,.14]});}
 // centre of gravity marker: rises as the guns go in
 const cg=lerp(-.6,1.6,ss(1.4,3.6,t));draw(SPH,{P,p:[0,cg,.75],s:[.32,.32,.32],c:[1,.75,.2],g:.9,gold:1,noInk:1});draw(TUBE,{P,p:[0,cg,.74],r:[Math.PI/2,0,0],s:[.5,.04,.5],c:[1,.85,.4],u:1,noInk:1});
 // water band
 draw(BOX,{p:[0,-2,0],s:[40,4,3],c:[.2,.55,.85],a:.45,u:1,noInk:1,noShadow:1});draw(BOX,{p:[0,0,1.52],s:[40,.05,.02],c:[.7,.9,1],u:1,noInk:1});
 // wind arrows when it tips
 if(tip>0)for(let i=0;i<3;i++){const q=(tip*1.4+i*.33)%1;draw(BOX,{p:[lerp(-10,-4,q),3+i*.9,1],s:[1.8,.1,.05],c:[1,1,1],a:.8*(1-q),u:1,noInk:1});}}
// 7. stability test at the quay: 30 sailors running side to side
const DOCK=o=>D(o);
function shipyardQuay(){sea();draw(BOX,{p:[-22,.4,0],s:[24,1.6,60],c:[.62,.6,.56],pat:6,patS:1.5});for(let i=0;i<6;i++)draw(CYL,{p:[-10.2,.8,-20+i*8],s:[.25,.8,.25],c:[.3,.24,.18]});
 for(let i=0;i<4;i++)house(xf([-26,1.2,-18+i*12],[0,Math.PI/2,0]),{w:8,d:6,floors:2,style:'wood',wall:[.62,.3,.22],roof:[.3,.26,.24],trim:[.92,.9,.84]});
 crate(xf([-12,1.2,4]));crate(xf([-12.6,1.2,4.4]));barrel(xf([-12,1.2,-6]));barrel(xf([-12.5,1.2,-6.4]));}
function runners(SP,t,n,phase){// phase 0..1 position across beam; they run in a block
 const S=VH;for(let i=0;i<n;i++){const row=i%6,col=Math.floor(i/6);const z=-4+col*1.3+(row%2)*.3;const u=z/S.L+.5;const w=S.w(u,S.top(u))*.66;const x=lerp(-w,w,phase)+(row-2.5)*.28;
  const run=Math.abs(Math.cos(phase*Math.PI))<.98?1:0;const dir=Math.sign(Math.sin(t*1.4))||1;
  sailor(cxf(SP,xf([x,S.deckY(u)+.02,z],[0,dir*Math.PI/2,0])),i,{walk:run,phase:t*9+i,head:[.1,0,0]});}}
function sTest(t){let E,TG;const ph=.5+.5*Math.sin((t-.0)*1.45-Math.PI/2);const roll=(ph-.5)*.16*(1+ss(3,7,t)*1.1);
 const SP=shipXF([0,0,0],0,roll,t,.3);
 if(t<2.8){const k=ease(ss(0,2.8,t));E=[lerp(-22,-19,k),lerp(7,7.5,k),lerp(14,10,k)];TG=[-1,5,-2];}
 else if(t<6.1){const k=ease(ss(2.8,6.1,t));E=[lerp(3,-2,k),lerp(22,20,k),lerp(-4,-2,k)];TG=[0,4.5,-1.5];}
 else{const k=ease(ss(6.1,10.5,t));E=[lerp(0,1.5,k),lerp(9,10,k),lerp(32,28,k)];TG=[0,4.8,0];}
 env(DOCK({eye:E,tgt:TG,fov:44,shadow:{c:[-3,2,0],r:16}}));shipyardQuay();vasa(SP,{sails:0,gold:t>8.3?.0:0});
 const S=VH;// admiral on the quarterdeck
 const az=-8.5,au=az/S.L+.5;officer(cxf(SP,xf([1.2,S.deckY(au)+.4,az],[0,-1.3,0])),0,{armR:t>6.8?[-2.4,0,.35]:undefined,elbowR:t>6.8?.2:undefined,head:[.1,0,0],gold:t>6.6&&t<10.2?1:0});
 if(t<2.8)runners(SP,0,24,.15);else runners(SP,t,30,ph);
 // dock workers watching
 for(let i=0;i<4;i++)sailor(xf([-11.5,1.2,-4+i*1.5],[0,Math.PI/2,0]),i+3,{head:[.2,0,0]});
 if(t>6.1&&t<10.5)camPlaque(E,TG,6,0,-1.75,.42,Math.min(3,1+Math.floor((t-6.1)/1.25)),1,'RUNS');}
// 8. nobody told the king
function sSilence(t){const k=ease(ss(0,1.9,t));const E=[lerp(3,2.4,k),lerp(1.75,1.7,k),lerp(3.2,2.4,k)],TG=[0,1.55,0];
 env(IN({eye:E,tgt:TG,fov:40,desat:.35,plP:[.5,2.6,1],plR:6,shadow:{c:[0,1,0],r:3},dof:[2.8,1.2]}));
 draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.45,.32,.2],pat:2,patS:1.4});draw(BOX,{p:[0,2,-1.6],s:[8,5,.2],c:[.7,.6,.45],pat:2,patS:1.2});
 draw(BOX,{p:[0,.78,0],s:[1.6,.06,.9],c:[.4,.26,.14],pat:2});draw(BOX,{p:[0,.4,0],s:[1.5,.76,.8],c:[.34,.22,.12],pat:2});
 // unsent letter with a wax seal
 draw(BOX,{p:[.1,.82,.1],r:[0,.2,0],s:[.32,.01,.42],c:[.96,.92,.8],gold:.6,noInk:1});draw(CYL,{p:[.1,.83,.18],s:[.05,.01,.05],c:[.75,.15,.12],noInk:1});
 draw(CYL,{p:[-.5,.95,-.1],s:[.04,.2,.04],c:[.97,.95,.88]});draw(SPH,{p:[-.5,1.1,-.1],s:[.03,.05,.03],c:[1,.85,.4],u:1});
 officer(xf([-.75,0,-.55],[0,.5,0]),0,{head:[.35,-.4,0],noHat:1});officer(xf([.8,0,-.6],[0,-.5,0]),1,{head:[.35,.4,0],noHat:1,armL:[-.3,0,-.1]});}
// 9. launch day: sailing, salute, distance plaque
function sLaunch(t){const z=lerp(-30,-10,t/4.3);const k=ease(ss(0,4.3,t));const E=[lerp(58,52,k),lerp(12,11,k),z+lerp(30,18,k)],TG=[0,11,z+2];
 env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,z],r:22}}));sea();
 draw(BOX,{p:[-60,1,0],s:[60,6,400],c:[.45,.55,.32],pat:1,patS:.5});for(let i=0;i<10;i++)tree(xf([-38,4,-60+i*14]),1.6,null,'pine');
 const P=shipXF([0,0,z],0,.05,t);vasa(P,{sails:1});
 camPlaque(E,TG,9,0,-2.6,1,Math.round(1300*ss(.3,4.0,t)),4,'METERS SAILED');}
// 10. gust → heel → water through open gun ports
function gustLines(t,c,n){for(let i=0;i<(n||10);i++){const q=(t*1.3+i*.13)%1;const R=rnd(i+5);draw(BOX,{p:[lerp(30,-30,q)+c[0],c[1]+R()*16,c[2]+(R()-.5)*30],s:[6,.09,.09],c:[1,1,1],a:.7*Math.sin(q*Math.PI),u:1,noInk:1,noShadow:1});}}
function sGust(t){let E,TG;const z=-6;
 if(t<2.25){// gust hits, she leans
  const heel=.42*ss(.9,2.2,t);const k=ease(ss(0,2.25,t));E=[lerp(4,0,k),lerp(13,12,k),lerp(64,58,k)];TG=[0,10,z];
  env(D({eye:E,tgt:TG,fov:44,fogD:.003,clouds:.75,shadow:{c:[0,0,z],r:22}}));sea();gustLines(t,[0,2,z],14);
  vasa(shipXF([0,0,z],0,heel,t,.4),{sails:1,open:1});}
 else if(t<5.1){// close on the lower gun ports: water pours in
  const k=ease(ss(2.25,5.1,t));const heel=.28+.04*ss(2.3,5,t);E=[lerp(-11,-9.5,k),lerp(.6,.9,k),lerp(-2,1,k)];TG=[-3,0,z-1];
  env(D({eye:E,tgt:TG,fov:46,fogD:.003,clouds:.75,shadow:{c:[-3,0,z],r:10}}));sea();
  const P=shipXF([0,-.05-.2*ss(2.3,5,t),z],0,heel,t,.2);vasa(P,{sails:1,open:1,gPorts:1});
  // water rushing in: foam bursts at every lower port on the port (−x) side
  const S=VH;for(let i=0;i<12;i++){const zz=-9.4+i*1.6,u=zz/S.L+.5,w=S.w(u,1.15);const M=cxf(P,xf([-(w+.05),1.15,zz]));
   for(let j=0;j<5;j++){const q=(t*1.8+j*.2+i*.11)%1;draw(SPH,{P:M,p:[-.25+q*.5,.25-q*.35,(j-2)*.09],s:[.2+.12*(1-q),.15,.18],c:[.97,.99,1],a:.9*(1-q*.6),u:1,noInk:1,noShadow:1});}}
  for(let i=0;i<16;i++){const q=(t*1.5+i*.0625)%1;draw(SPH,{p:[-6.2+Math.sin(i)*.8,.05,z-9+i*1.2],s:[.5+q,.1,.5+q],c:[.97,.99,1],a:.55*(1-q),u:1,noInk:1,noShadow:1});}}
 else{// wide: only the masts above water, small boats rowing
  const k=ease(ss(5.1,7.2,t));E=[lerp(40,44,k),lerp(10,12,k),lerp(20,24,k)];TG=[0,3,z];
  env(D({eye:E,tgt:TG,fov:44,desat:.45,clouds:.75,shadow:{c:[0,0,z],r:24}}));sea();quay(26);town(42,11);
  vasa(xf([-1,-24,z],[0,0,.3]),{sails:0,flags:0});
  for(let i=0;i<14;i++){const q=(t*.5+i*.071)%1;draw(SPH,{p:[Math.sin(i*2.4)*6*q,.08,z+Math.cos(i*1.3)*8*q],s:[1+q*3,.12,1+q*3],c:[.96,.98,1],a:.5*(1-q),u:1,noInk:1,noShadow:1});}
  for(const[x,zz,y]of[[10,6,.6],[-9,10,-.4],[6,16,.2]]){const P=xf([x,0,zz+lerp(0,-3,k)],[0,y,0]);rowboat(P,t,Math.abs(x));}}}
function rowboat(P,t,i){draw(BOX,{P,p:[0,.05,0],s:[1.5,.5,3.6],c:[.5,.36,.22],pat:2,patS:3});draw(BOX,{P,p:[0,.32,0],s:[1.6,.08,3.7],c:[.4,.28,.16]});
 for(let r=0;r<2;r++){sailor(cxf(P,xf([0,-.3,-.8+r*1.4],[0,0,0])),i+r,{sit:1,armR:[-1.2,0,.2],armL:[-1.2,0,-.2],elbowR:.4,elbowL:.4});const a=Math.sin(t*3+r)*.4;for(const sd of[-1,1])lineC(P,[sd*.7,.4,-.8+r*1.4],[sd*2.2,-.1,-.8+r*1.4+a],.04,[.6,.45,.28]);}}
// 11. 1961: raised from the harbour
function sRaise(t){if(t<1.7){const k=ss(0,1.7,t);const E=[lerp(26,22,k),-21,lerp(26,22,k)],TG=[0,-26,0];env(DEEP({eye:E,tgt:TG,fov:46,desat:.3,plP:[3,-22,6],plC:[.5,.8,.8],plR:18,shadow:{c:[0,-30,0],r:16}}));
  draw(BOX,{p:[0,-31,0],s:[200,2,200],c:[.42,.4,.32],pat:7,patS:.8});vasa(xf([0,-28.2,0],[.06,.4,.22]),{sails:0,flags:0});
  for(let i=0;i<4;i++)draw(CYL,{p:[-6+i*4,-14,-4+i*2],r:[.2,0,.15],s:[.9,30,.9],c:[.7,.95,.95],a:.07,u:1,add:1,noInk:1,noShadow:1});}
 else{const k=ease(ss(1.7,5.3,t));const E=[lerp(30,24,k),lerp(14,12,k),lerp(30,24,k)],TG=[0,2,0];env(D({eye:E,tgt:TG,fov:44,sunC:[.98,.9,.78],shadow:{c:[0,0,0],r:20}}));sea();
  const up=ss(1.7,5.3,t);const P=xf([0,lerp(-4.5,-1.2,up),0],[0,.4,0]);vasa(P,{sails:0,noRig:1,flags:0,gold:.55});
  // three stub masts (the 1961 hull had lost its rig)
  for(const z of[7.2,-1,-8.6]){const S=VH,u=z/S.L+.5;draw(CYL,{P,p:[0,S.deckY(u)-.3,z],s:[.34,3.2,.34],c:[.42,.32,.22]});}
  // pontoons + cables
  for(const sd of[-1,1]){const PP=cxf(xf([0,0,0],[0,.4,0]),xf([sd*8.5,0,0]));draw(BOX,{P:PP,p:[0,.4,0],s:[3,1.6,24],c:[.3,.32,.36],g:.4});for(let i=0;i<5;i++)lineC(PP,[-sd*1.2,.6,-9+i*4.5],[-sd*4.0,-2.5,-9+i*4.5],.06,[.15,.15,.15]);}
  // dripping water
  for(let i=0;i<24;i++){const q=(t*1.6+i*.041)%1;const R=rnd(i+3);const x=(R()-.5)*6,z=(R()-.5)*22;draw(SPHL,{p:[x*Math.cos(.4)+z*Math.sin(.4),lerp(2.8,0,q),-x*Math.sin(.4)+z*Math.cos(.4)],s:[.05,.12,.05],c:[.8,.92,1],u:1,noInk:1,noShadow:1});}
  for(let i=0;i<3;i++){const P2=xf([-16+i*8,0,14+i*3],[0,-.6,0]);draw(SPH,{P:P2,p:[0,0,0],s:[1.2,.6,3.4],c:[.92,.92,.9],g:.4});}}}
// 12. why she survived: the Baltic is cold and brackish, no shipworms
const ML0=4,ML1=32,MA0=53,MA1=67;
function mapXZ(lon,lat){const s=Math.max(ML1-ML0,MA1-MA0);return[((lon-ML0)/s-.5*(ML1-ML0)/s)*18,((MA1-lat)/s-.5*(MA1-MA0)/s)*18];}
const MAPC=mkCanvas(1024,1024,(g,w,h)=>{const s=Math.max(ML1-ML0,MA1-MA0);const X=x=>((x-ML0)/s+.5-.5*(ML1-ML0)/s)*w,Y=y=>((MA1-y)/s+.5-.5*(MA1-MA0)/s)*h;
 g.fillStyle='#4f93c4';g.fillRect(0,0,w,h);
 g.fillStyle='#ead9b4';g.strokeStyle='#6b5530';g.lineWidth=3;LAND.forEach(poly=>{g.beginPath();poly.forEach(([x,y],i)=>{i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));});g.closePath();g.fill();g.stroke();});
 g.textAlign='center';g.fillStyle='#16324e';g.font='700 34px Cinzel';g.fillText('BALTIC SEA',X(19.5),Y(56.2));g.fillStyle='#e8f4ff';g.font='700 28px Cinzel';g.fillText('NORTH SEA',X(5.6),Y(56.2));
 g.fillStyle='#3a3020';g.font='700 28px Cinzel';g.fillText('SWEDEN',X(15),Y(62.6));g.font='700 22px Cinzel';g.fillText('STOCKHOLM',X(18.07),Y(59.33)-16);g.beginPath();g.arc(X(18.07),Y(59.33),7,0,6.283);g.fill();});
function worm(P,t,a){let p0=[0,0,0];for(let i=1;i<=10;i++){const u=i/10;const p1=[Math.sin(t*4+u*5)*.06,0,-u*.8];lineC(P,p0,p1,.05*(1-u*.4),[.95,.9,.82],{noInk:1,a});p0=p1;}draw(SPH,{P,p:[0,0,.02],s:[.07,.07,.07],c:[.9,.82,.7],noInk:1,a});}
function sBaltic(t){const st=mapXZ(13,58.5);const k=ease(ss(0,4.2,t));const E=[lerp(st[0]-.5,st[0]+.5,k),lerp(24,21,k),lerp(st[1]+12,st[1]+10,k)],TG=[st[0],0,st[1]+1.2];
 env({noSky:1,bg:[.86,.84,.8],sky:[.95,.92,.86],gnd:[.62,.58,.52],sunC:[.66,.62,.56],sunD:[-.3,.9,.4],fog:[.86,.84,.8],fogD:.003,eye:E,tgt:TG,fov:42,shadow:false,ao:0,toon:.12});
 draw(BOX,{p:[0,-.6,0],s:[21,1,21],c:[.42,.26,.14],pat:2,patS:1});useTex('map',MAPC);draw(QUAD,{p:[0,-.055,0],r:[-Math.PI/2,0,0],s:[18,18,1],c:[1,1,1],tex:3,u:1,noInk:1});
 // the cold Baltic glows
 const b=mapXZ(19.5,57.5);draw(SPH,{p:[b[0],.02,b[1]],s:[2.6,.04,3.6],c:[.8,.94,1],a:.22*ss(.3,1,t)*(.8+.2*Math.sin(t*4)),u:1,noInk:1,noShadow:1});
 // shipworm comes from the North Sea and turns back
 const n=mapXZ(6,57);const q=ss(1.2,3.0,t),back=ss(3.0,4.2,t);const wp=[lerp(n[0],n[0]+2.6,q)-back*1.4,.25,n[1]];worm(xf(wp,[0,Math.PI/2+back*Math.PI,0],3.2),t,1);
 if(t>2.8){const P=xf([n[0]+3.4,.3,n[1]],[0,0,0]);for(const r of[.8,-.8])draw(BOX,{P,p:[0,0,0],r:[0,r,0],s:[.22,.1,2.4],c:[.2,.2,.24],noInk:1});}}
// 13. the rulers: two different "feet"
const RUL=(lab,n,col)=>mkCanvas(1024,128,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);g.strokeStyle='#3a2a18';g.fillStyle='#3a2a18';g.lineWidth=4;
 for(let i=0;i<=n;i++){const x=8+i*(w-16)/n;g.beginPath();g.moveTo(x,0);g.lineTo(x,i%n==0?h:58);g.stroke();if(i>0&&i<n){g.font='700 26px Montserrat';g.textAlign='center';g.fillText(String(i),x,86);}}
 g.font='700 30px Cinzel';g.textAlign='left';g.fillText(lab,30,118);});
const RSW=RUL('SWEDISH FOOT · 12 INCHES',12,'#e7cf95'),RAM=RUL('AMSTERDAM FOOT · 11 INCHES',11,'#d9b98a');
function sRulers(t){const k=ease(ss(0,5.5,t));const E=[lerp(-.3,.2,k),lerp(3.0,2.8,k),lerp(2.5,2.2,k)],TG=[0,.78,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,2.5,1],plR:6,shadow:{c:[0,.8,0],r:1.6},dof:[Math.hypot(...sub(E,TG)),.9]}));
 draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.5,.36,.22],pat:2,patS:1.4});draw(BOX,{p:[0,2,-2.4],s:[10,5,.2],c:[.24,.3,.44],pat:6});
 draw(BOX,{p:[0,.72,0],s:[2.2,.08,1.2],c:[.45,.3,.18],pat:2,patS:2});draw(BOX,{p:[0,.36,0],s:[2.1,.72,1.1],c:[.36,.24,.14],pat:2});
 // rulers: lengths proportional (Swedish foot ~29.7 cm vs Amsterdam ~28.3 cm), laid side by side
 const a=ss(.2,1.0,t),b=ss(1.6,2.4,t);
 useTex('rsw',RSW);draw(BOX,{p:[0,.78,-.2+(1-a)*.4],s:[1.19,.03,.16],c:[.85,.7,.42],gold:ss(.4,1,t)*.5});draw(QUAD,{p:[0,.797,-.2+(1-a)*.4],r:[-Math.PI/2,0,0],s:[1.19,.15,1],c:[1,1,1],tex:3,u:1,noInk:1});
 if(b>0){useTex('ram',RAM);const z=.12+(1-b)*.4;draw(BOX,{p:[-.028,.78,z],s:[1.132,.03,.16],c:[.8,.62,.38],gold:ss(2,2.6,t)*.5});draw(QUAD,{p:[-.028,.797,z],r:[-Math.PI/2,0,0],s:[1.132,.15,1],c:[1,1,1],tex:3,u:1,noInk:1});}
 // a timber with tool marks behind
 draw(BOX,{p:[.2,.85,-.45],r:[0,.1,0],s:[1.6,.14,.16],c:[.55,.38,.22],pat:2,patS:4});}
// 14. port side heavier: bow-on view in the museum hall
function sAsym(t){const k=ease(ss(0,2.6,t));const E=[lerp(-16,-13,k),lerp(8,7.5,k),lerp(-40,-36,k)],TG=[0,4,-2];
 env(IN({eye:E,tgt:TG,fov:44,sky:[.7,.72,.8],sunC:[.6,.6,.64],fog:[.2,.22,.28],fogD:.006,plP:[-6,14,-12],plC:[1,.9,.72],plR:40,shadow:{c:[0,2,0],r:18},bloom:.2}));
 draw(BOX,{p:[0,-2.6,0],s:[80,1,80],c:[.3,.3,.32],pat:6});draw(BOX,{p:[0,14,30],s:[80,40,1],c:[.22,.24,.3],pat:6});draw(BOX,{p:[30,14,0],s:[1,40,80],c:[.22,.24,.3],pat:6});
 const P=xf([0,0,0],[0,0,.06*ss(.4,1.6,t)]);vasa(P,{sails:0,flags:0,gPort:ss(.5,1.2,t)});
 for(const sd of[-1,1])draw(BOX,{p:[sd*2.2,-1.6,0],s:[.5,1.4,24],c:[.35,.3,.26]});}
// archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 vasa(xf([0,1.02,1.2],[0,.6+t*.15,0],.05),{sails:1,flags:0,gold:.4});}
// ---------- timeline ----------
const S=[[0,2.3,sGlobe],[2.3,8.6,sCheer],[8.6,12.45,sSink],[12.45,13.45,sRewind],[13.45,16.9,sKing],[16.9,20.85,sDecks],[20.85,27.95,sGravity],
 [27.95,38.4,sTest],[38.4,40.25,sSilence],[40.25,44.5,sLaunch],[44.5,51.65,sGust],[51.65,56.95,sRaise],[56.95,61.15,sBaltic],[61.15,66.65,sRulers],[66.65,69.1,sAsym],[69.1,77.5,sArchive]];
const END=77.5;
const YP=y=>(y-1600)/400;
const RIB=[[2.35,YP(1628.6),'10 AUGUST 1628'],[13.5,YP(1626),'1626–1628'],[40.3,YP(1628.6),'10 AUGUST 1628'],[53.3,YP(1961.3),'24 APRIL 1961'],[61.2,YP(1990),'MODERN RESEARCH']];
function overlays(T,fn,lt){const al=ss(2.3,2.8,T)*(1-ss(68.8,69.1,T));
 badge('STOCKHOLM','SWEDEN · 1628',LON,LAT,T,al);ribbon(T,RIB,['1600','2000'],al);
 seal(1,'THE SHIP',13.5,T);seal(2,'THE TEST',28.0,T);seal(3,'THE TWIST',51.7,T);
 if(fn===sCheer)tag(T<5.3?'THE VASA':'SWEDEN\'S MIGHTIEST WARSHIP',W/2,420,2.6,8.5,T,{size:T<5.3?46:34});
 if(fn===sSink)tag(T<10.3?'LESS THAN A MILE':'32 METERS DOWN',W/2,420,8.7,12.4,T,{size:42});
 if(fn===sRewind)bigText([['REWIND',100,GOLD]],12.5,13.4,T,560);
 if(fn===sKing)museum('GUSTAV II ADOLF','King of Sweden','1594–1632',560,1000,14.0,16.8,T,'r');
 if(fn===sDecks)tag('2 GUN DECKS',W/2,420,17.0,20.8,T,{size:44});
 if(fn===sGravity)tag(T<22.3?'TOO HEAVY UP HIGH':(T<25.9?'CENTER OF GRAVITY RISES':'EASIER TO TIP OVER'),W/2,420,20.95,27.9,T,{size:34});
 if(fn===sTest&&T<30.8)museum('KLAS FLEMING','Admiral','1592–1644',560,980,29.3,30.75,T,'r');
 if(fn===sTest&&T>=30.8)tag(T<34.0?'30 SAILORS, SIDE TO SIDE':'ROLLING TOO HARD',W/2,420,30.9,38.3,T,{size:34});
 if(fn===sSilence)tag('NOBODY TOLD THE KING',W/2,420,38.5,40.2,T,{size:38});
 if(fn===sLaunch)tag('LAUNCH DAY',W/2,420,40.35,44.4,T,{size:44});
 if(fn===sGust)tag(T<46.75?'A GUST OF WIND':(T<49.6?'OPEN GUN PORTS':'ABOUT 30 PEOPLE DIED'),W/2,420,44.6,51.6,T,{size:T<49.6?40:36});
 if(fn===sRaise&&T>53.3)tag('RAISED IN 1961',W/2,420,53.4,56.9,T,{size:44});
 if(fn===sBaltic)tag(T<59?'COLD, BRACKISH WATER':'NO SHIPWORMS',W/2,420,57.05,61.1,T,{size:38});
 if(fn===sRulers)tag(T<64.9?'TWO DIFFERENT RULERS':'12 INCHES VS 11 INCHES',W/2,420,61.25,66.6,T,{size:36});
 if(fn===sAsym)tag('MORE WOOD ON ONE SIDE',W/2,420,66.75,69.0,T,{size:36});
 if(fn===sArchive){archiveCard([['VASA TODAY'],'Divers raised Vasa almost whole,','so she now has her own museum','in Stockholm. Over a million people','a year visit the warship that sank','less than a mile into her first trip.'],69.4,T);outro(75.6,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
