// ===== "LORD" TIMOTHY DEXTER (Newburyport, Massachusetts, 1747–1806) — HistoryWithinSeconds =====
const SUBS=window.SUBS_DATA;
const LON=-70.88,LAT=42.81;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1]},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
function G(P,g){return Object.assign({},P,{gold:g||0});}
function headXF(P,BN){return cxf(boneXF(Object.assign({},P),BN,3),xf([0,1.615,0]));}
// ---------- environments ----------
const E_=(B,o)=>Object.assign({},B,o);
const SUN={sky:[.88,.9,.94],gnd:[.52,.5,.44],sunC:[1,.93,.8],sunD:[-.45,.75,.5],fog:[.82,.88,.95],fogD:.003,skyTop:[.3,.55,.9],clouds:.45,toon:.12};
const GOLDH={sky:[.95,.86,.76],gnd:[.5,.45,.4],sunC:[1,.84,.62],sunD:[-.7,.42,.45],fog:[.95,.86,.76],fogD:.003,skyTop:[.4,.55,.86],clouds:.5,cloudC:[1,.85,.72],toon:.12};
const TROP={sky:[.9,.94,.96],gnd:[.6,.56,.46],sunC:[1,.95,.82],sunD:[-.3,.85,.4],fog:[.8,.9,.96],fogD:.0025,skyTop:[.2,.55,.95],clouds:.35,toon:.12};
const SMOG={sky:[.84,.84,.84],gnd:[.45,.44,.42],sunC:[.95,.9,.8],sunD:[-.4,.7,.5],fog:[.78,.78,.8],fogD:.005,skyTop:[.45,.55,.7],clouds:.7,cloudC:[.88,.88,.9],toon:.12};
const IN=o=>Object.assign({noSky:1,sky:[.8,.76,.7],gnd:[.45,.4,.34],sunC:[.72,.68,.6],sunD:[-.3,.85,.4],fog:[.3,.27,.24],fogD:.01,plC:[1,.86,.64],plR:7,toon:.12},o);
const SPACE={noSky:1,bg:[.03,.05,.12],fog:[.03,.05,.12],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.9,.86,.8],sunD:[.8,.3,.5],ink:.8,inkFar:80};
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.5)*2.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1,noInk:1});}}
function sea(c){draw(BOX,{p:[0,-.6,0],s:[3000,1,3000],c:c||[.12,.36,.48],g:.6,pat:5,patS:.4,noShadow:1});}
let GK='';function ground(key,hf,c,box,pat,ps){if(GK!==key){setGrid(box[0],box[1],box[2],box[3],hf);GK=key;}draw(GRID,{c:c||[.5,.6,.3],pat:pat||1,patS:ps||1.1});}
const flat=()=>0;
// ---------- Dexter + townsfolk ----------
const DEX={coat:[.42,.16,.3],shirt:[.95,.93,.88],pants:[.2,.18,.2],shoes:[.12,.1,.08],hair:[.82,.8,.76],longcoat:1,tie:0,seed:7};
function tricorn(HT,c){c=c||[.12,.1,.1];draw(CYL,{P:HT,p:[0,.11,0],s:[.115,.07,.115],c});for(let k=0;k<3;k++){const a=k*2.094;const Q=cxf(HT,xf([0,.085,0],[0,a,0]));draw(BOX,{P:Q,p:[0,.035,.11],r:[-.9,0,0],s:[.22,.07,.012],c});}
 draw(TUBE,{P:HT,p:[0,.075,0],s:[.15,.02,.15],c:[.85,.7,.3],noInk:1});}
function dexter(P,o){o=o||{};P=G(P,o.gold);const BN=person(P,Object.assign({},DEX,o.rich?{coat:[.5,.12,.32],shirt:[.98,.95,.85]}:{},o));if(o.hat!==false)tricorn(headXF(P,BN),o.rich?[.1,.08,.1]:[.25,.2,.16]);return BN;}
const TOWN=[{coat:[.25,.3,.45],pants:[.3,.25,.2],hat:'flat',hatc:[.2,.18,.15]},{coat:[.5,.4,.25],pants:[.25,.22,.2]},{female:1,dress:[.55,.3,.25],hair:[.35,.22,.12],hairStyle:'bun'},{coat:[.3,.4,.3],pants:[.4,.35,.3],hat:'flat',hatc:[.3,.25,.2]},{female:1,dress:[.3,.4,.55],hair:[.6,.45,.25]}];
function townsman(P,i,o){o=o||{};P=G(P,o.gold);return person(P,Object.assign({shirt:[.92,.9,.85],shoes:[.15,.12,.1],hair:HAIRS[i%4],seed:40+i},TOWN[i%5],o));}
function statue(P,i,o){o=o||{};const S=[.8,.78,.74];draw(BOX,{P,p:[0,.6,0],s:[.8,1.2,.8],c:[.86,.84,.8],pat:6,patS:2});draw(BOX,{P,p:[0,1.25,0],s:[.95,.1,.95],c:[.9,.88,.84]});
 const Q=G(cxf(P,xf([0,1.3,0])),o.gold);const BN=person(Q,{coat:S,shirt:S,pants:S,shoes:S,hair:S,skin:o.skin||S,hatc:S,longcoat:1,seed:60+i,armR:o.armR||[-.4-(i%3)*.4,0,.3],elbowR:.5,head:[0,(i%2?.3:-.3),0]});if(o.tri)tricorn(headXF(Q,BN),S);}
// ---------- props ----------
function coin(p,r,c){draw(CYL,{p,r:r||[0,0,0],s:[.06,.012,.06],c:c||[.95,.75,.25],g:.9,noInk:1});}
function coinRain(t,c,R,n,seed){const r=rnd(seed||3);for(let i=0;i<n;i++){const q=(t*.7+r())%1;coin([c[0]+(r()-.5)*R,c[1]+4-q*4.2,c[2]+(r()-.5)*R],[t*5+i,t*3,0]);}}
function note(P,p,r,a){draw(BOX,{P,p,r,s:[.16,.003,.08],c:[.86,.82,.66],noInk:1,a});}
const NOTE=mkCanvas(256,128,(g,w,h)=>{g.fillStyle='#e8dfc0';g.fillRect(0,0,w,h);g.strokeStyle='#3e5a3a';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#3e5a3a';g.font='700 30px Cinzel';g.textAlign='center';g.fillText('CONTINENTAL',w/2,52);g.font='800 40px Montserrat';g.fillText('$ 1',w/2,100);});
function noteT(p,r,s){useTex('note',NOTE);draw(QUAD,{p,r,s:s||[.2,.1,1],c:[1,1,1],tex:3,noInk:1});}
function warmingPan(P,g){draw(CYL,{P,p:[0,0,0],s:[.16,.05,.16],c:[.85,.55,.25],g:.9,gold:g});draw(SPH,{P,p:[0,.05,0],s:[.155,.04,.155],c:[.88,.6,.28],g:.9,gold:g});for(let i=0;i<6;i++)draw(CYL,{P,p:[Math.cos(i)*.08,.085,Math.sin(i)*.08],s:[.012,.003,.012],c:[.3,.2,.1],noInk:1});
 draw(CYL,{P,p:[0,.02,.16],r:[Math.PI/2,0,0],s:[.02,.8,.02],c:[.45,.28,.14],gold:g});}
function ship(P,o){o=o||{};const hc=o.c||[.32,.22,.14];draw(SPH,{P,p:[0,.3,0],s:[1.6,1.1,6],c:hc,pat:2,patS:3});draw(BOX,{P,p:[0,.95,0],s:[3.0,.14,9.5],c:[.62,.5,.36],pat:2,patS:2});draw(BOX,{P,p:[0,.75,0],s:[3.2,.5,9.6],c:hc,pat:2,patS:2});
 draw(BOX,{P,p:[0,1.2,-3.8],s:[2.8,.5,1.8],c:hc,pat:2,patS:2});draw(BOX,{P,p:[0,.92,0],s:[3.25,.1,9.65],c:[.15,.15,.15]});
 for(const[z,h]of[[1.6,8],[-1.6,7]]){draw(CYL,{P,p:[0,1,z],s:[.09,h,.09],c:[.4,.3,.2]});for(let k=0;k<3;k++){const y=2.6+k*2.0,w=2.8-k*.5;draw(CYL,{P,p:[0,y+.8,z],r:[0,0,Math.PI/2],s:[.04,w*1.1,.04],c:[.4,.3,.2]});if(o.sails!==false)draw(BOX,{P,p:[0,y,z+.12],r:[.08,0,0],s:[w,1.6,.06],c:[.96,.94,.88]});}}
 lineC(P,[0,1.2,4.7],[0,6,1.6],.02,[.25,.2,.15]);if(o.flag)draw(BOX,{P,p:[0,9.2,1.6],s:[.02,.4,.7],c:o.flag,noInk:1});}
function palm(P,k){k=k||1;for(let i=0;i<8;i++){const y=i*.7*k,x=Math.sin(i*.25)*.3*k;draw(CYL,{P,p:[x,y,0],r:[0,0,-.06],s:[.16*k*(1-i*.05),.75*k,.16*k*(1-i*.05)],c:[.5,.38,.25]});}
 for(let j=0;j<7;j++){const a=j*.9;const Q=cxf(P,xf([Math.sin(1.75)*.3*k,5.5*k,0],[0,a,0]));draw(SPH,{P:Q,p:[0,-.3*k,1.3*k],r:[.5,0,0],s:[.35*k,.06*k,1.5*k],c:[.25,.55,.22]});}}
function coalHeap(p,k,g){const r=rnd(Math.round(p[0]*7+p[2]*3)+9);draw(SPH,{p,s:[k,k*.55,k],c:[.13,.13,.14],pat:7,patS:4,gold:g});for(let i=0;i<10;i++){const a=r()*6.28,rr=r()*k*.9;draw(SPH,{p:[p[0]+Math.cos(a)*rr,p[1]+k*.3*(1-rr/k),p[2]+Math.sin(a)*rr],s:[.25,.18,.22].map(v=>v*k*.8),c:[.1,.1,.11],g:.8,noInk:1,gold:g});}}
// ---------- sets ----------
// Newburyport: a cobbled street of Federal-style houses running down to the wharf
function street(o){o=o||{};ground('S',flat,[.42,.55,.3],[-120,120,-120,120],1,1.1);road(-80,0,80,0,7,flat,[.6,.55,.48]);
 const cols=[[.62,.3,.22],[.88,.85,.78],[.55,.62,.7],[.9,.82,.62],[.6,.32,.25]];
 for(let i=0;i<7;i++){const x=-27+i*9;house(xf([x,0,-8.5]),{w:7.5,d:6,floors:2+(i%2),style:i%2?'wood':'brick',wall:cols[i%5],roof:[.3,.28,.3]});house(xf([x+4,0,8.5],[0,Math.PI,0]),{w:7.5,d:6,floors:2,style:i%2?'brick':'wood',wall:cols[(i+2)%5],roof:[.32,.3,.3]});}
 for(let i=0;i<6;i++){lamppost(xf([-24+i*10,0,-4.2]),0);}
 for(let i=0;i<4;i++){barrel(xf([-18+i*13,0,-4.6]));crate(xf([-16+i*13,0,4.7]));}
 cart(xf([14,0,2],[0,1.4,0]));}
function wharf(o){o=o||{};sea();draw(BOX,{p:[0,.3,-22],s:[120,1.2,46],c:[.55,.42,.28],pat:2,patS:1.5});for(let i=0;i<20;i++)draw(CYL,{p:[-38+i*4,-.6,.9],s:[.25,1.6,.25],c:[.4,.3,.2]});
 for(let i=0;i<5;i++)house(xf([-28+i*13,.9,-14]),{w:9,d:6,floors:2,style:'brick',wall:[.6,.32,.25],roof:[.3,.28,.3]});
 for(let i=0;i<6;i++){barrel(xf([-20+i*6,.9,-3]));crate(xf([-17+i*6,.9,-4]));}}
function mansion(P,o){o=o||{};house(P,{w:14,d:9,floors:3,style:'wood',wall:[.95,.94,.9],roof:[.25,.3,.28],trim:[.98,.97,.94],door:true});
 draw(BOX,{P,p:[0,10.6,0],s:[2.4,2,2.4],c:[.95,.94,.9],pat:2,patS:2});draw(SPH,{P,p:[0,11.6,0],s:[1.3,1,1.3],c:[.3,.38,.32]});draw(CYL,{P,p:[0,12.6,0],s:[.06,.5,.06],c:[.3,.3,.3]});
 // gilded eagle on top
 const E=cxf(P,xf([0,13.2,0]));draw(SPH,{P:E,s:[.25,.3,.4],c:[.95,.72,.25],g:.9,gold:o.gold||0});for(const sd of[-1,1])draw(BOX,{P:E,p:[sd*.45,.15,0],r:[0,0,sd*.5],s:[.7,.05,.3],c:[.95,.72,.25],g:.9,gold:o.gold||0});}
function garden(){ground('G',flat,[.42,.58,.3],[-120,120,-120,120],1,1.1);mansion(xf([0,0,-12]));
 fence(xf([-12,0,0]),14,{c:[.95,.95,.92]});fence(xf([12,0,0]),14,{c:[.95,.95,.92]});
 for(let i=0;i<8;i++)bush(xf([-14+i*4,0,-5.5]),1.1);road(0,0,0,-7,2.2,flat,[.75,.7,.6]);
 for(let i=0;i<6;i++){tree(xf([-30+i*12,0,-26-(i%2)*4]),1.3);}}
const SPOTS=(()=>{const a=[];for(let i=0;i<12;i++){const sd=i%2?1:-1,j=Math.floor(i/2);a.push([sd*(2.6+(j%2)*.0),-1.2-j*1.15+0,j]);}return a;})();
// ================= SCENES =================
function sGlobe(t){const k=ease(ss(0,2.2,t));env({...SPACE,eye:[0,0,lerp(6.2,3.5,k)],tgt:[0,0,0],fov:40,bloom:.3});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.0,ss(.8,1.4,t));stars(90,40);}
// 1. hook: he stumbles over a barrel... and coins rain down on him
function sHook(t){const k=ease(ss(0,2.1,t));const E=[lerp(5.2,4.2,k),lerp(2.1,1.9,k),lerp(3.4,2.8,k)],TG=[0,1.2,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:7}}));street();
 const trip=ss(.0,.5,t)*(1-ss(.9,1.5,t));dexter(xf([0,0,0],[0,1.0,0]),{gold:.6,lean:trip*.5,armR:[-1.6*trip-.4,0,.6],armL:[-1.6*trip-.4,0,-.6],elbowR:.3,elbowL:.3,head:[-.3,0,0],mouthO:1});
 barrel(xf([.8,0,.5],[0,0,-ss(.1,.5,t)*1.5]));coinRain(TIME,[0,2.2,0],2.4,40,5);
 for(let i=0;i<14;i++){const r=rnd(i+2);coin([(r()-.5)*1.6,.012,(r()-.5)*1.6],[0,r()*3,0]);}}
// 2. museum exhibit: Timothy Dexter on his plinth
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.36,.26],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.42,.22,.24],pat:6});
 for(const sd of[-1,1])draw(BOX,{p:[sd*6,4,0],s:[.3,9,20],c:[.42,.22,.24],pat:6});
 const C=[[.85,.6,.3],[.3,.5,.7],[.5,.65,.35]];for(let i=0;i<3;i++){draw(BOX,{p:[-3.4+i*3.4,3.2,-5.8],s:[1.6,1.1,.08],c:[.75,.6,.25],g:.6});draw(BOX,{p:[-3.4+i*3.4,3.2,-5.75],s:[1.4,.9,.04],c:C[i],noInk:1});}}
function sPlinth(t){const a=-.6+t*.35;const R=lerp(5.4,4.8,ease(ss(0,1.9,t)));const E=[Math.sin(a)*R,lerp(2.5,2.3,ss(0,1.9,t)),Math.cos(a)*R],TG=[0,1.95,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 dexter(xf([0,1.08,0],[0,t*.3,0]),{gold:.55,armR:[-.2,0,.5],elbowR:1.2,head:[-.1,0,0]});}
// 3. a leather worker: scraping a hide in a workshop
function sLeather(t){const k=ease(ss(0,3.9,t));const E=[lerp(2.4,2.0,k),lerp(1.9,1.8,k),lerp(-2.2,-2.1,k)],TG=[.8,1.1,.45];
 env(IN({eye:E,tgt:TG,fov:42,plP:[1,2.8,1.5],plR:8,shadow:{c:[0,0,0],r:3.5}}));
 draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.5,.38,.26],pat:2,patS:1.3});draw(BOX,{p:[0,2,-2.5],s:[12,5,.2],c:[.6,.45,.32],pat:2,patS:2});draw(BOX,{p:[-3,2,0],s:[.2,5,12],c:[.62,.47,.33],pat:2,patS:2});
 // beam + hide
 draw(CYL,{p:[-.2,.35,-.3],r:[0,0,-1.15],s:[.16,1.8,.16],c:[.5,.36,.22],pat:2});draw(CYL,{p:[-.2,0,-.3],s:[.05,.4,.05],c:[.4,.28,.18]});
 draw(SPH,{p:[.7,.82,-.3],r:[0,0,.42],s:[.75,.04,.42],c:[.62,.45,.28],g:.3,gold:.25});
 for(let i=0;i<4;i++)draw(BOX,{p:[-2.4,.8+i*.5,-2.3],s:[.9,.03,.5],c:[.55,.38,.24]});draw(SPH,{p:[-2.4,1.4,-1.8],r:[0,0,.3],s:[.5,.02,.6],c:[.65,.48,.3]});
 const sc=Math.sin(TIME*4.5);dexter(xf([.75,0,.45],[0,Math.PI,0]),{gold:.5,hat:false,coat:[.55,.45,.35],longcoat:0,jacket:false,apron:[.45,.32,.22],armR:[-.9+sc*.15,0,.3],elbowR:.9,armL:[-.9+sc*.15,0,-.1],elbowL:.9,head:[.35,0,0],lean:.15});}
// 4. paper money nearly worthless: notes blowing down the street, people walk past
function sMoney(t){const k=ease(ss(0,4.8,t));const E=[lerp(-4,-2,k),lerp(1.4,1.6,k),lerp(4.5,4,k)],TG=[2,.8,-1];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:8},desat:.25}));street();
 for(let i=0;i<26;i++){const r=rnd(i+12);const q=(TIME*.18+r())%1;const x=-6+q*14,y=.05+Math.max(0,Math.sin(q*9+i))*(.4+r()*.8),z=-3+r()*5;noteT([x,y,z],[-Math.PI/2+Math.sin(TIME*3+i)*.8,TIME*2+i,Math.sin(TIME*2+i)],[.2,.1,1]);}
 for(let i=0;i<3;i++){const x=lerp(6,-3,((t/4.8)*.5+i*.3)%1);townsman(xf([x,0,-2+i*1.3],[0,-Math.PI/2,0]),i,{walk:1,phase:TIME*6.3+i,head:[0,i==1?.5:0,0]});}}
// 5. Dexter buys piles of it
function sBuy(t){const k=ease(ss(0,2.1,t));const E=[lerp(3.4,2.8,k),lerp(1.8,1.7,k),lerp(3.6,3.1,k)],TG=[0,1.2,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:5}}));street();
 dexter(xf([0,0,0],[0,.5,0]),{gold:.55,armR:[-1.3,0,.2],elbowR:1.4,armL:[-1.3,0,-.2],elbowL:1.4,head:[-.1,0,0],mouthO:t>1?1:0});
 const n=Math.floor(lerp(3,9,ss(0,1.6,t)));for(let i=0;i<n;i++)draw(BOX,{p:[.25,1.1+i*.065,.38],r:[0,.5+Math.sin(i)*.15,0],s:[.42,.06,.22],c:[.86,.82,.66],gold:.4});
 for(let i=0;i<6;i++)draw(BOX,{p:[1.4+(i%3)*.5,.0+Math.floor(i/3)*.35+.17,-.4],r:[0,.2,0],s:[.45,.34,.3],c:[.86,.82,.66],pat:2,patS:8});}
// 6. the government pays the debts back at full value (clerk swaps paper for coin)
function sPay(t){const k=ease(ss(0,3.9,t));const E=[lerp(2.6,2.1,k),lerp(1.8,1.75,k),lerp(2.6,2.1,k)],TG=[-.1,1.2,-.6];
 env(IN({eye:E,tgt:TG,fov:42,plP:[0,3,1.4],plR:8,shadow:{c:[0,0,0],r:3},sky:[.72,.7,.66]}));
 draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.75,.7,.62],pat:6,patS:1.2});draw(BOX,{p:[0,2.5,-2.6],s:[14,6,.2],c:[.88,.84,.76],pat:6});
 for(const x of[-2.4,2.4]){draw(CYL,{p:[x,0,-2.2],s:[.28,4.5,.28],c:[.95,.93,.88]});draw(BOX,{p:[x,4.5,-2.2],s:[.75,.25,.75],c:[.95,.93,.88]});}
 // flag-free official seal on wall
 draw(CYL,{p:[0,3.2,-2.48],r:[Math.PI/2,0,0],s:[.55,.04,.55],c:[.85,.68,.28],g:.8});draw(CYL,{p:[0,3.2,-2.44],r:[Math.PI/2,0,0],s:[.42,.02,.42],c:[.2,.25,.4]});
 // counter desk
 draw(BOX,{p:[0,.55,-.6],s:[2.6,1.1,.7],c:[.42,.28,.16],pat:2,patS:3});draw(BOX,{p:[0,1.12,-.6],s:[2.7,.05,.8],c:[.36,.22,.12]});
 townsman(xf([0,0,-1.5],[0,0,0]),1,{coat:[.15,.15,.2],hair:[.85,.85,.82],armR:[-1.1,0,.2],elbowR:.8,armL:[-1.1,0,-.2],elbowL:.8,head:[.3,0,0]});
 // paper in -> coins out
 const sw=ss(.6,2.4,t);for(let i=0;i<5;i++)draw(BOX,{p:[-.5,1.16+i*.06*(1-sw),-.5],s:[.4,.05,.2],c:[.86,.82,.66],a:1-sw*.9});
 const nc=Math.floor(sw*24);for(let i=0;i<nc;i++)coin([.45+(i%4)*.03,1.16+Math.floor(i/4)*.025,-.45+(i%3)*.04],[0,i,0]);
 dexter(xf([-.6,0,.75],[0,Math.PI+.3,0]),{gold:.5,armR:[-1.0,0,.1],elbowR:.6,head:[.1,0,0]});}
// 7. suddenly rich: coins pour into a chest, Dexter in finer clothes
function sRich(t){const k=ease(ss(0,2.3,t));const E=[lerp(2.4,1.9,k),lerp(1.6,1.5,k),lerp(2.8,2.2,k)],TG=[0,.95,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.5,2.6,1.2],plC:[1,.85,.6],plR:7,shadow:{c:[0,0,0],r:2.5},bloom:.5}));
 draw(BOX,{p:[0,-.5,0],s:[12,1,12],c:[.48,.3,.2],pat:2,patS:1.3});draw(BOX,{p:[0,2,-2],s:[12,5,.2],c:[.5,.25,.25],pat:6});
 draw(BOX,{p:[.6,.3,0],s:[.9,.6,.6],c:[.45,.28,.14],pat:2,patS:4});draw(BOX,{p:[.6,.62,0],s:[.92,.05,.62],c:[.85,.68,.3],g:.8});
 draw(BOX,{p:[.6,.95,-.3],r:[-1.2,0,0],s:[.9,.06,.62],c:[.45,.28,.14],pat:2,patS:4});
 const fill=ss(0,2.2,t);draw(BOX,{p:[.6,.4+fill*.22,0],s:[.82,.06,.52],c:[.95,.75,.25],g:.9,gold:.6});
 for(let i=0;i<20;i++){const r=rnd(i+30);const q=(TIME*.9+r())%1;coin([.6+(r()-.5)*.5,1.6-q*1.0,(r()-.5)*.4],[TIME*6+i,i,0]);}
 dexter(xf([-.6,0,.3],[0,.6,0]),{rich:1,gold:.55,armR:[-2.4,0,.4],elbowR:.4,armL:[-.6,0,-.5],head:[-.2,0,0],mouthO:1});}
// 8. the legends begin: on his wharf with a spyglass, ships in the harbour
function sLegend(t){const k=ease(ss(0,2.0,t));const E=[lerp(-3.8,-3.4,k),lerp(2.6,2.5,k),lerp(-3.8,-3.4,k)],TG=[2,1.7,3];
 env(E_(GOLDH,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,2],r:12}}));wharf();
 ship(xf([6,0,14],[0,1.3,0]));ship(xf([-14,0,26],[0,1.1,0]),{c:[.25,.2,.18]});
 const BN=dexter(xf([0,.9,-.4],[0,.2,0]),{rich:1,gold:.5,armR:[-1.6,0,.15],elbowR:1.6,head:[-.05,0,0]});lineC(xf([0,0,0]),[.2,2.45,-.1],[.25,2.5,.45],.025,[.75,.6,.3]);}
// 9. warming pans shipped to the hot Caribbean
function sPans(t){const z=lerp(-8,10,t/3.1);const k=ease(ss(0,3.1,t));const E=[lerp(17,14,k),lerp(10,9,k),z+lerp(9,7,k)],TG=[0,1.6,z];
 env(E_(TROP,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,z],r:12}}));sea([.1,.45,.55]);
 ship(xf([0,.1*Math.sin(TIME*1.2),z],[0,0,.04*Math.sin(TIME*1.2)]),{flag:[.85,.7,.3]});
 for(let i=0;i<12;i++){const x=-1+(i%4)*.65,zz=z-3+Math.floor(i/4)*.7;warmingPan(xf([x*1.2,1.05,zz],[0,.4,0],1.8),.7);}
 for(let i=0;i<5;i++)palm(xf([-30+i*8,0,40+(i%2)*4]),1.2);draw(SPH,{p:[-14,-1,46],s:[30,3,10],c:[.92,.85,.62],pat:7});
 for(let i=0;i<4;i++){const q=(TIME*.1+i/4)%1;draw(BOX,{p:[-20+q*40,14+i,z-10+i*6],r:[0,0,Math.sin(TIME*6+i)*.5],s:[.7,.05,.2],c:[.98,.98,.98],noInk:1});}}
// 10. ...used as ladles for molasses (Caribbean sugar house)
function sLadle(t){const k=ease(ss(0,3.8,t));const E=[lerp(3.6,3.0,k),lerp(2.5,2.3,k),lerp(4.4,3.7,k)],TG=[0,1.0,0];
 env(E_(TROP,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:5}}));ground('T',flat,[.75,.68,.5],[-120,120,-120,120],7,1.2);
 for(let i=0;i<4;i++)palm(xf([-9+i*5,0,-9-(i%2)*2]),1);
 // open-sided boiling shed: posts + roof
 for(const[x,z]of[[-2,-1.8],[2,-1.8],[-2,1.6],[2,1.6]])draw(CYL,{p:[x,0,z],s:[.1,3,.1],c:[.45,.32,.2]});draw(BOX,{p:[0,3.1,0],r:[.15,0,0],s:[4.8,.15,4.2],c:[.75,.65,.4],pat:4,patS:2});
 // copper kettle on a brick base with molasses
 draw(CYL,{p:[0,0,0],s:[.9,.6,.9],c:[.6,.3,.22],pat:3,patS:3});draw(CYL,{p:[0,.6,0],s:[.8,.35,.8],c:[.78,.45,.25],g:.8});draw(CYL,{p:[0,.92,0],s:[.74,.02,.74],c:[.32,.17,.06],g:.9});
 // the warming pan, used as a ladle, dips and lifts
 const d=.5+.5*Math.sin(TIME*1.8);const P=xf([.1,.95+d*.35,.1],[0,.6,-.9+d*.3]);warmingPan(P,.8);
 if(d>.5)for(let i=0;i<3;i++)draw(SPH,{p:[.1+i*.02,.85+d*.35-i*.12,.1],s:[.03,.06,.03],c:[.32,.17,.06],noInk:1});
 for(let i=0;i<4;i++)barrel(xf([-1.6+i*.55,0,-1.3]),[.5,.32,.18]);}
// 11. coal to Newcastle — England's coal city (heaps already everywhere)
function newcastle(){sea([.16,.32,.38]);draw(BOX,{p:[0,.3,-22],s:[120,1.2,46],c:[.4,.36,.32],pat:6,patS:1.5});
 for(let i=0;i<5;i++)house(xf([-28+i*13,.9,-16]),{w:9,d:6,floors:2,style:'brick',wall:[.45,.3,.25],roof:[.25,.24,.26]});
 for(let i=0;i<4;i++){const x=-24+i*16;draw(CYL,{p:[x,.9,-26],s:[.7,14,.7],c:[.42,.26,.2],pat:3,patS:2});for(let j=0;j<5;j++){const q=(TIME*.15+j/5)%1;draw(SPH,{p:[x+q*6,15.5+q*6,-26],s:[1+q*3,.8+q*2,1+q*3],c:[.5,.5,.52],a:.5*(1-q),noInk:1,noShadow:1});}}
 for(let i=0;i<6;i++)coalHeap([-24+i*9,.9,-7],2.2);}
function sCoal(t){const x=lerp(-22,-6,ease(ss(0,3.4,t)));const k=ease(ss(0,3.4,t));const E=[x+lerp(-6,-2,k),lerp(10,8,k),lerp(26,22,k)],TG=[x+5,2.5,0];
 env(E_(SMOG,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[-4,0,0],r:24}}));newcastle();
 ship(xf([x,0,5],[0,Math.PI/2,0]),{flag:[.85,.7,.3]});coalHeap([x,1.2,5],1.3,.8);}
// 12. a miners' strike — and Dexter's coal sells out
function sStrike(t){const k=ease(ss(0,3.5,t));const E=[lerp(1.5,2.5,k),lerp(3.4,3.2,k),lerp(13,11.5,k)],TG=[2.2,1.9,-1];
 env(E_(SMOG,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[-2,0,2],r:12}}));newcastle();
 ship(xf([-6,0,5],[0,Math.PI/2,0]),{flag:[.85,.7,.3]});const left=1-ss(.6,3.2,t);if(left>.05)draw(SPH,{p:[-6,1.2,5],s:[1.3*left+.05,.7*left+.05,1.3*left+.05],c:[.13,.13,.14],pat:7,gold:.7});
 // miners on strike holding picks, arms crossed
 for(let i=0;i<4;i++)townsman(xf([2.5+i*1.0,.9,-1.6],[0,-.3,0]),[0,1,3,0][i],{female:0,dress:undefined,coat:[.3,.28,.26],pants:[.25,.22,.2],hat:'flat',hatc:[.2,.18,.16],armR:[-1.0,0,.6],elbowR:1.6,armL:[-1.0,0,-.6],elbowL:1.6,seed:80+i});
 draw(BOX,{p:[4,2.9,-2.4],s:[3.4,.7,.08],c:[.92,.88,.78]});useTex('strike',STRIKE);draw(QUAD,{p:[4,2.9,-2.35],s:[3.2,.62,1],c:[1,1,1],tex:3,noInk:1});for(const x of[2.5,5.5])draw(CYL,{p:[x,.9,-2.45],s:[.05,2.4,.05],c:[.4,.3,.2]});
 // buyers queue at the ship with sacks
 for(let i=0;i<5;i++){const x=-4.5+i*1.0;townsman(xf([x,.9,1.2],[0,Math.PI,0]),i+1,{walk:.3,phase:TIME*3+i,armR:[-.8,0,.2],elbowR:1.0});}}
const STRIKE=mkCanvas(512,100,(g,w,h)=>{g.fillStyle='#ece4cf';g.fillRect(0,0,w,h);g.fillStyle='#2a2118';g.font='800 64px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('ON STRIKE',w/2,h/2+3);});
// 13. the mansion and its garden of ~40 wooden statues (counter)
function sMansion(t){const k=ease(ss(0,3.7,t));const E=[lerp(10,6,k),lerp(4,10,k),lerp(22,20,k)],TG=[0,lerp(3,4,k),-6];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-6],r:20}}));garden();
 const n=Math.floor(12*ss(.3,3.0,t));for(let i=0;i<12;i++){if(i>=n)continue;const[x,z]=SPOTS[i];statue(xf([x*1.0+(i%2?2:-2)*.0,0,z*1.4-.5],[0,i%2?-.4:.4,0]),i,{});}
 for(let i=0;i<8;i++){const x=-9+i*2.6;if(i<Math.floor(8*ss(.6,3,t)))statue(xf([x,0,-7.8]),i+20,{});}
 if(t>.5)camPlaque(E,TG,16,2.0,-.6,1.5,Math.round(40*ss(.6,3.2,t)),2,'WOODEN STATUES');}
// 14. ...including one of himself (gold)
function sSelf(t){const k=ease(ss(0,2.4,t));const E=[lerp(3.2,2.4,k),lerp(2.6,2.4,k),lerp(4.2,3.4,k)],TG=[0,2.1,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:42,shadow:{c:[0,0,0],r:5},dof:[Math.hypot(...sub(E,TG)),2.5]}));garden();
 statue(xf([0,0,0],[0,.5,0]),3,{gold:.7,tri:1,armR:[-2.4,0,.4]});statue(xf([-2.6,0,-1.6],[0,.4,0]),1,{});statue(xf([2.6,0,-1.8],[0,-.4,0]),2,{});
 dexter(xf([1.2,0,1.0],[0,-2.0,0]),{rich:1,armR:[-2.4,0,.3],elbowR:.3,head:[-.3,0,0],mouthO:1});}
// 15. "Lord Dexter": he bows grandly to the townsfolk
function sLord(t){const k=ease(ss(0,2.5,t));const E=[lerp(-3.4,-2.8,k),lerp(1.9,1.8,k),lerp(4.2,3.4,k)],TG=[0,1.3,0];
 env(E_(GOLDH,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:6}}));street();
 const bow=ss(.6,1.2,t)*(1-ss(1.9,2.4,t));dexter(xf([0,0,0],[0,-.6,0]),{rich:1,gold:.6,lean:bow*.3,armR:[-.6-bow*.6,0,.9],elbowR:.4,armL:[.2,0,-.3],head:[bow*.15,0,0]});
 for(let i=0;i<3;i++)townsman(xf([-1.6+i*.9,0,-1.7-(i%2)*.4],[0,.4,0]),i+2,{head:[0,-.2+i*.2,0],armR:i==1?[-.4,0,.8]:undefined,elbowR:i==1?1.8:undefined,mouthO:i==1?1:0});}
// 16. 1802: he writes a book
const PAGE=mkCanvas(1024,640,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.fillStyle='#d9c9a4';g.fillRect(w/2-3,0,6,h);g.fillStyle='#2a2118';g.font='italic 600 30px "DejaVu Serif"';
 const r=rnd(9);const L='ABCDEFGHIKLMNOPRSTUW';for(const s of[0,1])for(let l=0;l<13;l++){let x=s*w/2+35;while(x<s*w/2+w/2-80){let wd='';const n=2+Math.floor(r()*6);for(let j=0;j<n;j++)wd+=L[Math.floor(r()*L.length)];g.fillText(wd,x,60+l*44);x+=g.measureText(wd+' ').width;}}});
const BOOKC=mkCanvas(512,640,(g,w,h)=>{g.fillStyle='#5a2a1e';g.fillRect(0,0,w,h);g.strokeStyle='#d9a441';g.lineWidth=8;g.strokeRect(24,24,w-48,h-48);g.fillStyle='#e9c76a';g.textAlign='center';g.font='700 52px Cinzel';
 ['A PICKLE','FOR THE','KNOWING','ONES'].forEach((s,i)=>g.fillText(s,w/2,170+i*74));g.font='600 34px Cinzel';g.fillText('1802',w/2,520);});
function desk(){draw(BOX,{p:[0,.38,0],s:[2.4,.08,1.4],c:[.42,.27,.15],pat:2,patS:3});draw(BOX,{p:[0,-.8,0],s:[10,1,10],c:[.42,.3,.22],pat:2});draw(BOX,{p:[0,1.5,-1.6],s:[10,5,.2],c:[.5,.3,.26],pat:6});
 draw(CYL,{p:[.8,.47,-.35],s:[.08,.1,.08],c:[.12,.12,.14],g:.8});}
function sWrite(t){const k=ease(ss(0,2.6,t));const E=[lerp(-1.5,-1.2,k),lerp(1.35,1.3,k),lerp(-1.2,-1.0,k)],TG=[0,.7,.5];
 env(IN({eye:E,tgt:TG,fov:44,plP:[.6,2.2,.6],plR:6,shadow:{c:[0,.5,0],r:1.8}}));desk();
 for(const x of[-1.1,1.1])draw(BOX,{p:[x,.04,0],s:[.1,.68,1.2],c:[.38,.24,.13]});draw(BOX,{p:[0,.15,.95],s:[.6,.06,.5],c:[.38,.24,.13]});for(const x of[-.25,.25])for(const z of[.75,1.15])draw(BOX,{p:[x,-.08,z],s:[.05,.45,.05],c:[.32,.2,.1]});
 useTex('page',PAGE);draw(QUAD,{p:[0,.43,.1],r:[-Math.PI/2,0,0],s:[.8,.5,1],c:[1,1,1],tex:3,noInk:1});
 const w=Math.sin(TIME*7)*.04;dexter(xf([.0,-.68,.95],[0,Math.PI,0]),{rich:1,gold:.45,hat:false,sit:1,armR:[-.6+w,0,-.1],elbowR:1.3,armL:[-.5,0,.2],elbowL:1.4,head:[.45,0,0]});
 lineC(xf([0,0,0]),[.1+w,.45,.15],[.25+w,.75,.3],.006,[.95,.95,.95]);}
// 17. close-up: no punctuation at all
function sNoPunc(t){const k=ease(ss(0,2.8,t));const E=[lerp(.3,.0,k),lerp(1.55,1.3,k),lerp(.8,.6,k)],TG=[-.1,.42,.05];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.6,2.2,.6],plR:6,shadow:{c:[0,.5,0],r:1.2}}));desk();
 useTex('page',PAGE);draw(QUAD,{p:[0,.43,.1],r:[-Math.PI/2,0,0],s:[.8,.5,1],c:[1,1,1],tex:3,noInk:1});
 useTex('bookc',BOOKC);draw(QUAD,{p:[-.7,.425,-.2],r:[-Math.PI/2,0,.3],s:[.3,.38,1],c:[1,1,1],tex:3,noInk:1});}
// 18. readers complain (frowns, head shakes)
function sReaders(t){const k=ease(ss(0,1.6,t));const E=[lerp(2.6,2.2,k),lerp(1.8,1.75,k),lerp(3.6,3.2,k)],TG=[0,1.45,0];
 env(E_(SUN,{eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:5}}));street();
 for(let i=0;i<3;i++){const sh=Math.sin(TIME*7+i)*.35;townsman(xf([-1.1+i*1.1,0,-.2*(i%2)],[0,.3-i*.2,0]),i,{armR:[-1.2,0,.2],elbowR:1.3,armL:[-1.2,0,-.2],elbowL:1.3,head:[.25,sh,0],worry:1});
  useTex('bookc',BOOKC);draw(QUAD,{p:[-1.1+i*1.1+.03,1.28,.38-.2*(i%2)],r:[-.5,.3-i*.2,0],s:[.2,.26,1],c:[1,1,1],tex:3,noInk:1});}}
// 19. the next edition: a whole page of punctuation marks
const PUNC=mkCanvas(1024,640,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.fillStyle='#d9c9a4';g.fillRect(w/2-3,0,6,h);g.fillStyle='#2a2118';g.font='700 40px "DejaVu Serif"';
 const m='. , ; : ! ? '.split(' ');const r=rnd(5);for(let l=0;l<13;l++){let x=40;while(x<w/2-40){g.fillText(m[Math.floor(r()*6)],x,60+l*44);x+=26;}}
 g.font='700 44px Cinzel';g.textAlign='center';g.fillText('FOR THE NOWING ONES',w*.75,90);g.font='600 30px "DejaVu Serif"';g.fillText('peper and solt',w*.75,170);g.fillText('as they please',w*.75,215);});
function sPunc(t){const k=ease(ss(0,2.6,t));const E=[lerp(.5,.1,k),lerp(1.4,1.1,k),lerp(.9,.55,k)],TG=[-.1,.42,.05];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.6,2.2,.6],plR:6,shadow:{c:[0,.5,0],r:1.2}}));desk();
 useTex('punc',PUNC);draw(QUAD,{p:[0,.43,.1],r:[-Math.PI/2,0,0],s:[.8,.5,1],c:[1,1,1],tex:3,noInk:1});
 draw(BOX,{p:[-.2,.432,.1],s:[.4,.002,.5],c:[1,.8,.4],u:1,a:.15+.1*PULSE,add:1,noInk:1,noShadow:1});}
// 20. "pepper and salt it as you please": shakers sprinkle punctuation onto the page
function shaker(P,c,g){draw(CYL,{P,p:[0,0,0],s:[.06,.18,.06],c:c,g:.3,gold:g});draw(SPH,{P,p:[0,.18,0],s:[.06,.04,.06],c:[.75,.75,.78],g:.9,gold:g});}
function sPepper(t){const k=ease(ss(0,3.1,t));const E=[lerp(.9,.6,k),lerp(1.1,1.0,k),lerp(1.0,.8,k)],TG=[0,.55,0];
 env(IN({eye:E,tgt:TG,fov:42,plP:[.6,2.2,.6],plR:6,shadow:{c:[0,.5,0],r:1.2}}));desk();
 useTex('page',PAGE);draw(QUAD,{p:[0,.43,.1],r:[-Math.PI/2,0,0],s:[.8,.5,1],c:[1,1,1],tex:3,noInk:1});
 const sh=Math.sin(TIME*14)*.04;shaker(xf([-.15,.85+sh,.05],[0,0,Math.PI*.8]),[.15,.15,.16],.5);shaker(xf([.2,.9-sh,.1],[0,0,-Math.PI*.8]),[.95,.95,.95],.5);
 for(let i=0;i<28;i++){const r=rnd(i+4);const q=(TIME*.9+r())%1;const comma=i%3==0;const x=(i%2?-.2:.25)+(r()-.5)*.12,z=.06+(r()-.5)*.12;
  draw(comma?BOX:SPH,{p:[x+(r()-.5)*.1*q,.75-q*.3,z],r:[0,0,.5],s:comma?[.008,.022,.008]:[.01,.01,.01],c:[.12,.1,.08],noInk:1,noShadow:1});}
 for(let i=0;i<40;i++){const r=rnd(i+90);draw(SPH,{p:[(r()-.5)*.6,.432,.1+(r()-.5)*.4],s:[.008,.002,.008],c:[.12,.1,.08],noInk:1,noShadow:1});}}
// 21. historians doubt: he told the tales himself (tavern, Dexter holds court)
function sTavern(t){const k=ease(ss(0,4.3,t));const a=lerp(-.4,.3,k);const R=4.2;const E=[Math.sin(a)*R,1.9,Math.cos(a)*R],TG=[0,1.2,0];
 env(IN({eye:E,tgt:TG,fov:44,plP:[0,2.6,.5],plC:[1,.8,.55],plR:8,shadow:{c:[0,0,0],r:3.5},bloom:.3}));
 draw(BOX,{p:[0,-.5,0],s:[14,1,14],c:[.42,.3,.2],pat:2,patS:1.2});draw(BOX,{p:[0,2,-3],s:[14,5,.2],c:[.55,.4,.28],pat:2,patS:2});draw(BOX,{p:[-3.2,2,0],s:[.2,5,14],c:[.55,.4,.28],pat:2,patS:2});
 draw(BOX,{p:[0,3.2,-1],s:[14,.2,.25],c:[.32,.22,.14]});draw(CYL,{p:[0,.72,0],s:[.9,.05,.9],c:[.45,.3,.18],pat:2});draw(CYL,{p:[0,0,0],s:[.12,.72,.12],c:[.35,.22,.14]});
 for(let i=0;i<3;i++)draw(CYL,{p:[-.3+i*.3,.77,.2*(i%2)],s:[.05,.12,.05],c:[.6,.45,.3]});draw(CYL,{p:[.2,.77,-.3],s:[.04,.15,.04],c:[.95,.93,.86]});draw(SPH,{p:[.2,.97,-.3],s:[.02,.04,.02],c:[1,.8,.4],u:1,noInk:1});
 const g=Math.sin(TIME*3);dexter(xf([0,0,-.95],[0,0,0]),{rich:1,gold:.6,hat:false,armR:[-1.2+g*.4,0,.7],elbowR:.5,armL:[-1.0-g*.3,0,-.7],elbowL:.4,head:[-.1,g*.2,0],mouthO:Math.sin(TIME*11)>0?1:0});
 for(let i=0;i<3;i++){const an=[2.3,3.14,4.0][i];townsman(xf([Math.sin(an)*1.15,-.42,Math.cos(an)*1.15],[0,an+Math.PI,0]),i,{sit:1,head:[0,0,0],mouthO:(i==1&&Math.sin(TIME*5)>.5)?1:0});}}
// 22. fool or genius? a balance scale
const TAGF=mkCanvas(256,96,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.fillStyle='#2a2118';g.font='800 58px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('FOOL',w/2,h/2+3);});
const TAGG=mkCanvas(256,96,(g,w,h)=>{g.fillStyle='#efe3c8';g.fillRect(0,0,w,h);g.fillStyle='#9a6a12';g.font='800 50px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('GENIUS',w/2,h/2+3);});
function sScale(t){const k=ease(ss(0,2.5,t));const E=[lerp(-.6,0,k),lerp(1.7,1.6,k),lerp(5.4,4.8,k)],TG=[0,1.4,0];
 env(IN({eye:E,tgt:TG,fov:42,plP:[0,3,1.5],plR:8,shadow:{c:[0,0,0],r:2.4},sky:[.78,.74,.7]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.5,.8,.5],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,.8,0],s:[.04,1.0,.04],c:[.85,.68,.28],g:.8});
 const tilt=.25*Math.sin(TIME*2.2);const B=xf([0,1.8,0],[0,0,tilt]);draw(BOX,{P:B,s:[1.6,.04,.04],c:[.85,.68,.28],g:.8});
 for(const sd of[-1,1]){const px=sd*.78,py=1.8+Math.sin(tilt)*px;lineC(xf([0,0,0]),[px,py,0],[px,py-.55,0],.006,[.4,.32,.2]);draw(CYL,{p:[px,py-.58,0],s:[.3,.02,.3],c:[.85,.68,.28],g:.8});
  useTex(sd<0?'tf':'tg',sd<0?TAGF:TAGG);draw(QUAD,{p:[px,py-.38,.02],s:[.5,.19,1],c:[1,1,1],tex:3,noInk:1});}
}
// 23. two centuries later: the mansion today at golden hour, pull back
function sToday(t){const k=ease(ss(0,3.1,t));const E=[lerp(6,12,k),lerp(4,9,k),lerp(14,26,k)],TG=[0,6,-12];
 env(E_(GOLDH,{eye:E,tgt:TG,fov:44,far:900,shadow:{c:[0,0,-12],r:24},bloom:.3}));ground('G',flat,[.42,.58,.3],[-120,120,-120,120],1,1.1);mansion(xf([0,0,-12]),{gold:.8});
 fence(xf([-12,0,0]),14,{c:[.95,.95,.92]});fence(xf([12,0,0]),14,{c:[.95,.95,.92]});for(let i=0;i<8;i++)bush(xf([-14+i*4,0,-5.5]),1.1);road(-80,3,80,3,6,flat,[.4,.4,.42]);
 for(let i=0;i<6;i++){tree(xf([-30+i*12,0,-26-(i%2)*4]),1.3);}for(let i=0;i<4;i++)lamppost(xf([-15+i*10,0,.8]),1);}
// archive: shelf + a little copy of the book on the desk
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 const P=xf([.3,.95,1.3],[0,t*.25,0]);draw(BOX,{P,s:[.24,.04,.3],c:[.35,.16,.1],gold:.4});useTex('bookc',BOOKC);draw(QUAD,{P,p:[0,.021,0],r:[-Math.PI/2,0,0],s:[.22,.28,1],c:[1,1,1],tex:3,noInk:1});}
// ---------- timeline ----------
const S=[[0,2.4,sGlobe],[2.4,4.5,sHook],[4.5,6.3,sPlinth],[6.3,10.2,sLeather],[10.2,15.0,sMoney],[15.0,17.1,sBuy],[17.1,21.0,sPay],[21.0,23.3,sRich],
 [23.3,25.3,sLegend],[25.3,28.4,sPans],[28.4,32.2,sLadle],[32.2,35.6,sCoal],[35.6,39.4,sStrike],[39.4,43.1,sMansion],[43.1,45.5,sSelf],[45.5,47.95,sLord],
 [47.95,50.6,sWrite],[50.6,53.45,sNoPunc],[53.45,55.1,sReaders],[55.1,57.85,sPunc],[57.85,60.95,sPepper],[60.95,65.4,sTavern],[65.4,67.9,sScale],[67.9,71.0,sToday],[71.0,79.0,sArchive]];
const END=79.0;
const YP=y=>(y-1740)/70;
const RIB=[[4.5,YP(1747),'1747'],[10.3,YP(1783),'1780s'],[17.2,YP(1791),'1790s'],[48.0,YP(1802),'1802']];
function overlays(T,fn,lt){const al=ss(2.4,2.9,T)*(1-ss(70.7,71.0,T));
 badge('NEWBURYPORT','MASSACHUSETTS · 1700s',LON,LAT,T,al);
 ribbon(T,RIB,['1740','1810'],al*(T<67.9?1:0));
 seal(1,'THE LEGENDS',23.35,T);seal(2,'THE BOOK',48.0,T);seal(3,'THE TRUTH',61.0,T);
 if(fn===sHook)bigText([['EVERYTHING',80,PARCH],['WRONG...',110,GOLD]],2.5,4.4,T,560);
 if(fn===sPlinth)museum('TIMOTHY DEXTER','leather worker · merchant','1747–1806',560,960,4.7,6.25,T,'r');
 if(fn===sLeather)tag('A LEATHER WORKER',W/2,420,6.6,10.1,T,{size:40});
 if(fn===sMoney)tag(T<12.1?'AFTER THE REVOLUTION':'PAPER MONEY: NEARLY WORTHLESS',W/2,420,10.4,14.9,T,{size:T<12.1?40:34});
 if(fn===sBuy)tag('HE BUYS PILES OF IT',W/2,420,15.2,17.05,T,{size:40});
 if(fn===sPay)tag('PAID BACK AT FULL VALUE',W/2,420,17.4,20.95,T,{size:38});
 if(fn===sRich)bigText([['SUDDENLY',80,PARCH],['RICH',130,GOLD]],21.2,23.2,T,560);
 if(fn===sPans)tag('WARMING PANS → CARIBBEAN',W/2,420,25.5,28.3,T,{size:36});
 if(fn===sLadle)tag('USED AS MOLASSES LADLES',W/2,420,28.6,32.1,T,{size:36});
 if(fn===sCoal)tag('COAL → NEWCASTLE',W/2,420,32.4,35.5,T,{size:40});
 if(fn===sStrike)tag(T<38.1?'A MINERS’ STRIKE':'SOLD OUT',W/2,420,35.8,39.3,T,{size:42});
 if(fn===sSelf)tag('ONE OF HIMSELF',W/2,420,43.4,45.4,T,{size:42});
 if(fn===sLord)bigText([['"LORD"',90,GOLD],['DEXTER',110,PARCH]],45.8,47.9,T,560);
 if(fn===sNoPunc)tag('NO PUNCTUATION AT ALL',W/2,420,50.8,53.4,T,{size:38});
 if(fn===sReaders)tag('READERS COMPLAIN',W/2,420,53.6,55.05,T,{size:40});
 if(fn===sPunc)tag('A PAGE OF PUNCTUATION',W/2,420,55.3,57.8,T,{size:38});
 if(fn===sPepper)tag('"PEPPER AND SALT IT"',W/2,420,58.1,60.9,T,{size:40});
 if(fn===sTavern)tag('HIS OWN TALL TALES',W/2,420,62.4,65.3,T,{size:40});
 if(fn===sToday)tag('HIS HOUSE STILL STANDS',W/2,420,68.2,70.9,T,{size:38});
 if(fn===sArchive){archiveCard([['TIMOTHY DEXTER'],'His book with no punctuation','is still read today, more than','200 years after he wrote it.'],71.3,T);{const a=ss(76.4,77.0,T);if(a>0){cx.fillStyle=`rgba(14,27,44,${a})`;cx.fillRect(0,0,W,H);}}outro(76.4,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
