// ===== THE 38-MINUTE WAR: ZANZIBAR (27 August 1896) — HistoryWithinSeconds =====
const SEAL_Y=640;
const SUBS=window.SUBS_DATA;
const LON=39.19,LAT=-6.16;
function rnd(s){let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
const FLM=[];function flFree(){while(FLM.length){const m=FLM.pop();gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.pb);gl.deleteBuffer(m.nb);gl.deleteBuffer(m.ib);}}
function lineC(P,a,b,r,c,o){const d=sub(b,a),L=Math.hypot(...d)||1e-4;draw(CYL,Object.assign({P,p:a,r:[Math.acos(clamp(d[1]/L,-1,1)),Math.atan2(d[0],d[2]),0],s:[r,L,r],c:c||[.15,.12,.1],noShadow:1},o||{}));}
function camPlaque(e,tg,dist,dx,dy,k,val,dig,cap){const f=norm(sub(tg,e));const r=norm(cross(f,[0,1,0]));const u=cross(r,f);const p=[e[0]+f[0]*dist+r[0]*dx+u[0]*dy,e[1]+f[1]*dist+r[1]*dx+u[1]*dy,e[2]+f[2]*dist+r[2]*dx+u[2]*dy];
 const d=sub(e,p);const yaw=Math.atan2(d[0],d[2]);const pit=Math.atan2(d[1],Math.hypot(d[0],d[2]));plaque3D(cxf(xf(p,[0,yaw,0]),xf([0,0,0],[-pit,0,0])),val,dig,cap,k);}
// ---------- environments: bright tropical morning ----------
const DAY={sky:[.82,.88,.94],gnd:[.56,.52,.42],sunC:[.92,.86,.72],sunD:[-.35,.82,.45],fog:[.8,.88,.96],fogD:.0022,skyTop:[.18,.48,.92],clouds:.32,toon:.15};
const D=o=>Object.assign({},DAY,o);
const IN=o=>Object.assign({noSky:1,sky:[.82,.78,.72],gnd:[.46,.4,.34],sunC:[.66,.6,.52],sunD:[-.3,.8,.5],fog:[.4,.36,.32],fogD:.016,plC:[.95,.84,.66],plR:10,toon:.12},o);
const SPACE={bg:[.04,.07,.13],fog:[.04,.07,.13],fogD:0,sky:[.9,.9,.95],gnd:[.5,.5,.56],sunC:[.55,.52,.48],sunD:[.8,.3,.5],ink:.8,inkFar:50};
const WHITE=[.95,.93,.88],WOOD=[.42,.27,.15],TEAL=[.16,.4,.4];
const SK=SKINS;
// ---------- shared clock texture ----------
const CLK=document.createElement('canvas');CLK.width=512;CLK.height=512;
function clockTex(h,m){const g=CLK.getContext('2d');g.clearRect(0,0,512,512);g.fillStyle='#f6efdc';g.beginPath();g.arc(256,256,250,0,6.283);g.fill();
 g.lineWidth=14;g.strokeStyle='#2a2118';g.stroke();g.lineWidth=4;g.beginPath();g.arc(256,256,222,0,6.283);g.stroke();
 g.fillStyle='#2a2118';g.font='700 46px Cinzel';g.textAlign='center';g.textBaseline='middle';const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
 for(let i=0;i<12;i++){const a=i/12*6.283;g.fillText(R[i],256+Math.sin(a)*182,256-Math.cos(a)*182);}
 for(let i=0;i<60;i++){const a=i/60*6.283,r0=i%5?212:204;g.lineWidth=i%5?2:5;g.beginPath();g.moveTo(256+Math.sin(a)*r0,256-Math.cos(a)*r0);g.lineTo(256+Math.sin(a)*222,256-Math.cos(a)*222);g.stroke();}
 const hand=(a,L,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(256-Math.sin(a)*24,256+Math.cos(a)*24);g.lineTo(256+Math.sin(a)*L,256-Math.cos(a)*L);g.stroke();};
 hand(((h%12)+m/60)/12*6.283,118,16,'#1b1610');hand(m/60*6.283,176,10,'#1b1610');g.fillStyle='#b8862a';g.beginPath();g.arc(256,256,16,0,6.283);g.fill();}
function clockQuad(P,h,m,k,key){clockTex(h,m);dynTex(key||'clk',CLK);draw(QUAD,{P,p:[0,0,0],s:[k,k,1],c:[1,1,1],tex:3,u:1});}
// ---------- world ----------
function sea(c){draw(BOX,{p:[0,-.5,60],s:[900,1,900],c:c||[.1,.52,.6],pat:5,patS:.35,g:.6,noShadow:1});}
function land(){draw(BOX,{p:[0,-.3,-90],s:[500,1.2,170],c:[.86,.8,.62],pat:7,patS:1.3});draw(BOX,{p:[0,-.1,-6.5],r:[-.06,0,0],s:[500,.6,6],c:[.93,.86,.66],pat:7,patS:2,noShadow:1});}
// a better palm: curved trunk + drooping fronds
function palm2(P,k,seed){k=k||1;const r=rnd(seed||1);const lean=(r()-.5)*.5,lz=(r()-.5)*.4;let p=[0,0,0];
 for(let i=0;i<7;i++){const q=[lean*(i+1)*(i+1)*.06*k,(i+1)*1.05*k,lz*(i+1)*(i+1)*.05*k];lineC(P,p,q,.17*k-.012*i*k,[.55,.42,.28],{noShadow:0,pat:2,patS:6});p=q;}
 for(let f=0;f<9;f++){const a=f/9*6.283+r();let q=p;for(let j=0;j<5;j++){const out=(j+1)*.6*k,dn=j*j*.09*k;const nq=[p[0]+Math.cos(a)*out,p[1]+.25*k-dn,p[2]+Math.sin(a)*out];
  const mid=[(q[0]+nq[0])/2,(q[1]+nq[1])/2,(q[2]+nq[2])/2];draw(SPH,{P,p:mid,r:[0,-a,-Math.atan2(nq[1]-q[1],.6*k)],s:[.36*k,.035*k,(.26-.03*j)*k],c:[.2+.03*j,.5,.18],noInk:j>2?1:0});q=nq;}}
 for(let i=0;i<3;i++)draw(SPH,{P,p:[p[0]+Math.sin(i*2.1)*.18*k,p[1]-.15*k,p[2]+Math.cos(i*2.1)*.18*k],s:[.13*k,.13*k,.13*k],c:[.45,.35,.15]});}
// palace: white 3-storey block with wooden verandas, flat roof, flag
function palace(P,o){o=o||{};const bn=o.burn||0;const W=mix3(WHITE,[.35,.32,.3],bn*.6);
 draw(BOX,{P,p:[0,6.5,0],s:[24,13,12],c:W,pat:6,patS:.6});draw(BOX,{P,p:[0,13.2,0],s:[24.6,.5,12.6],c:mix3([.86,.84,.78],[.3,.28,.26],bn*.6)});
 for(let i=-11;i<=11;i+=1.1)draw(BOX,{P,p:[i,13.8,6.1],s:[.6,.8,.3],c:W});
 // verandas on 3 floors
 for(let f=0;f<3;f++){const y=f*4.3;draw(BOX,{P,p:[0,y+4.2,7.0],s:[24,.25,2.2],c:mix3(WOOD,[.15,.12,.1],bn),pat:2,patS:2});
  for(let i=0;i<13;i++){const x=-11.5+i*1.92;draw(BOX,{P,p:[x,y+2.15,7.95],s:[.22,4.3,.22],c:mix3(WOOD,[.15,.12,.1],bn)});}
  draw(BOX,{P,p:[0,y+5.2,7.95],s:[24,.12,.12],c:mix3(WOOD,[.15,.12,.1],bn)});for(let i=0;i<48;i++)draw(BOX,{P,p:[-11.75+i*.5,y+4.75,7.95],s:[.05,.9,.05],c:mix3(WOOD,[.15,.12,.1],bn),noInk:1});
  for(let i=0;i<8;i++){const x=-10+i*2.85;draw(BOX,{P,p:[x,y+2.3,6.02],s:[1.2,2.4,.08],c:mix3(TEAL,[.1,.1,.1],bn),noInk:1});draw(BOX,{P,p:[x,y+3.6,6.05],s:[1.5,.2,.15],c:W});}}
 // tower + flagpole
 draw(BOX,{P,p:[0,15.5,0],s:[4.5,4.2,4.5],c:W,pat:6,patS:.6});draw(BOX,{P,p:[0,17.7,0],s:[5,.3,5],c:[.86,.84,.78]});
 const fh=o.flag===undefined?1:o.flag;draw(CYL,{P,p:[0,17.8,0],s:[.08,6,.08],c:[.85,.85,.82]});
 if(fh>0.02){const fy=17.8+lerp(1.2,5.2,fh);const wv=Math.sin(TIME*5)*.08;for(let i=0;i<6;i++)draw(BOX,{P,p:[.3+i*.4,fy,Math.sin(TIME*5+i*.8)*.12*i*.3],r:[0,wv*i,0],s:[.41,1.6,.04],c:[.82,.12,.12],noInk:i>0?1:0});}
 if(o.door!==false){draw(BOX,{P,p:[0,1.5,8.1],s:[2.4,3,.2],c:[.32,.2,.1],pat:2,patS:3});for(let i=0;i<12;i++)draw(SPH,{P,p:[-.9+(i%4)*.6,.6+Math.floor(i/4)*.9,8.22],s:[.06,.06,.04],c:[.9,.75,.35],noInk:1});}}
function clockTower(P,h,m){draw(BOX,{P,p:[0,10,0],s:[3.4,20,3.4],c:WHITE,pat:6,patS:.7});for(let y=4;y<18;y+=4.5)draw(BOX,{P,p:[0,y,1.72],s:[.8,1.6,.06],c:TEAL,noInk:1});
 draw(BOX,{P,p:[0,20.3,0],s:[3.9,.5,3.9],c:[.86,.84,.78]});draw(CONE,{P,p:[0,20.5,0],s:[2.6,3.2,2.6],c:[.42,.5,.46]});
 clockQuad(cxf(P,xf([0,17.6,1.79])),h,m,2.6,'clkT');draw(CYL,{P,p:[0,17.6,1.70],r:[Math.PI/2,0,0],s:[1.42,.06,1.42],c:[.75,.6,.25]});}
function townHouse(P,w,d,h,c,seed){const r=rnd(seed);draw(BOX,{P,p:[0,h/2,0],s:[w,h,d],c,pat:6,patS:.7});draw(BOX,{P,p:[0,h+.15,0],s:[w+.2,.3,d+.2],c:[.84,.8,.72]});
 const nf=Math.max(1,Math.round(h/3));for(let f=0;f<nf;f++)for(let i=0;i<Math.max(1,Math.round(w/2.2));i++){const x=-w/2+1.1+i*2.2;draw(BOX,{P,p:[x,1.6+f*3,d/2+.03],s:[.8,1.4,.05],c:r()>.5?TEAL:[.3,.22,.15],noInk:1});}
 draw(BOX,{P,p:[0,1.1,d/2+.06],s:[1.1,2.2,.08],c:[.35,.22,.12],pat:2,patS:3});}
function town(n,z0){const r=rnd(9);const C=[[.95,.92,.84],[.92,.86,.74],[.88,.82,.7],[.96,.94,.9]];for(let i=0;i<n;i++){const x=-60+i*6.5+r()*2,z=(z0||-34)-r()*10;if(Math.abs(x)<17)continue;townHouse(xf([x,0,z]),5,6,5+Math.floor(r()*3)*2.5,C[i%4],i);}}
// ships
function hullMesh(){const P=[],N=[],I=[];const S=[];const n=22;for(let i=0;i<=n;i++){const u=i/n;const bw=u>.72?Math.sqrt(Math.max(0,1-Math.pow((u-.72)/.28,2))):(u<.08?.8+.2*(u/.08):1);S.push([u-.5,bw]);}
 const ring=[[1,1],[1,.3],[.75,-.6],[0,-1],[-.75,-.6],[-1,.3],[-1,1]];const rings=S.map(([z,bw])=>ring.map(([x,y])=>[x*.5*Math.max(bw,.02),y*.5,z]));
 for(let i=0;i<n;i++)for(let j=0;j<ring.length-1;j++){const a=rings[i][j],b=rings[i+1][j],c=rings[i+1][j+1],d=rings[i][j+1];const nn=norm(cross(sub(b,a),sub(d,a)));const base=P.length/3;[a,b,c,d].forEach(v=>{P.push(...v);N.push(...nn);});I.push(base,base+1,base+2,base,base+2,base+3);}
 for(let i=0;i<n;i++){const a=rings[i][0],b=rings[i+1][0],c=rings[i+1][6],d=rings[i][6];const base=P.length/3;[a,b,c,d].forEach(v=>{P.push(...v);N.push(0,1,0);});I.push(base,base+1,base+2,base,base+2,base+3);}
 {const base=P.length/3;rings[0].forEach(v=>{P.push(...v);N.push(0,0,-1);});for(let j=1;j<ring.length-1;j++)I.push(base,base+j,base+j+1);}return mesh(P,N,I);}
const HULL=hullMesh();
// British cruiser, bow along +z
function warship(P,o){o=o||{};const L=o.L||26,B=3.6,gid=nextId();const SP=withId(P,gid);const G=[.5,.53,.57],BUFF=[.86,.72,.46];
 draw(HULL,{P:SP,p:[0,.5,0],s:[B,2.6,L],c:G});draw(HULL,{P:SP,p:[0,-.3,0],s:[B*1.01,1.1,L],c:[.55,.18,.14]});
 draw(BOX,{P:SP,p:[0,1.82,0],s:[B*.9,.04,L*.86],c:[.68,.56,.4],pat:2,patS:3});
 draw(BOX,{P:SP,p:[0,2.6,-L*.02],s:[B*.6,1.5,L*.36],c:G});draw(BOX,{P:SP,p:[0,3.6,L*.16],s:[B*.5,.6,1.6],c:[.92,.9,.84]});
 for(const zz of[L*.06,-L*.1]){draw(CYL,{P:SP,p:[0,3.3,zz],s:[.6,3.2,.6],c:BUFF});draw(CYL,{P:SP,p:[0,6.4,zz],s:[.62,.4,.62],c:[.12,.12,.12]});}
 for(const zz of[L*.26,-L*.3]){draw(CYL,{P:SP,p:[0,1.8,zz],s:[.12,9,.12],c:[.55,.45,.3]});draw(BOX,{P:SP,p:[0,8.2,zz],s:[2.6,.08,.08],c:[.4,.32,.22]});draw(CYL,{P:SP,p:[0,6,zz],s:[.45,.4,.45],c:G});}
 // turrets fore/aft with guns
 for(const[zz,dir]of[[L*.34,1],[-L*.36,-1]]){draw(CYL,{P:SP,p:[0,1.85,zz],s:[.9,.7,.9],c:G});lineC(SP,[0,2.25,zz],[0,2.3,zz+dir*3.0],.14,[.3,.32,.34],{noShadow:0});}
 // side guns
 for(const sd of[-1,1])for(let k=0;k<4;k++){const zz=-L*.2+k*L*.13;draw(CYL,{P:SP,p:[sd*B*.48,1.4,zz],s:[.35,.25,.35],r:[0,0,Math.PI/2],c:G});lineC(SP,[sd*B*.5,1.4,zz],[sd*(B*.5+1.6),1.42,zz],.1,[.25,.27,.3]);
  for(let w=0;w<9;w++)draw(SPH,{P:Object.assign({},SP,{noInk:1}),p:[sd*(B*.5+.004),.95,-L*.36+w*L*.09],s:[.012,.09,.09],c:[.2,.22,.25]});}
 // ensign
 const wv=Math.sin(TIME*4);for(let i=0;i<4;i++)draw(BOX,{P:SP,p:[0,3.6+.0,-L*.5-.3-i*.35],r:[0,wv*.1*i,0],s:[.04,.8,.36],c:[.88,.88,.9],noInk:1});
 if(!o.noFoam){draw(SPHL,{P:SP,p:[0,.02,0],s:[B*.75,.03,L*.56],c:[.95,.98,1],a:.5,u:1,noInk:1,id:0});if(o.moving)draw(SPHL,{P:SP,p:[0,.03,L*.5],s:[B*.6,.04,L*.06],c:[1,1,1],a:.8,u:1,noInk:1,id:0});}}
// royal yacht Glasgow
function yacht(P,o){o=o||{};const L=16,B=2.6,SP=withId(P,nextId());const g=o.gold||0;const gp=g?Object.assign({},SP,{gold:g}):SP;
 draw(HULL,{P:gp,p:[0,.4,0],s:[B,2.2,L],c:[.96,.96,.94]});draw(HULL,{P:SP,p:[0,-.35,0],s:[B*1.01,.9,L],c:[.2,.45,.35]});
 draw(BOX,{P:gp,p:[0,1.25,0],s:[B*1.005,.12,L*.9],c:[1,.78,.3],noInk:1});draw(BOX,{P:SP,p:[0,1.52,0],s:[B*.9,.04,L*.86],c:[.7,.56,.38],pat:2,patS:3});
 draw(BOX,{P:gp,p:[0,2.1,-1],s:[B*.6,1.1,L*.32],c:[.97,.96,.92]});for(let k=0;k<6;k++)draw(BOX,{P:SP,p:[B*.305,2.15,-3+k*.75],s:[.02,.4,.4],c:[.2,.3,.4],noInk:1});
 draw(CYL,{P:SP,p:[0,2.6,-.4],s:[.42,2.2,.42],c:[.86,.72,.46]});draw(CYL,{P:SP,p:[0,4.7,-.4],s:[.44,.3,.44],c:[.12,.12,.12]});
 for(const zz of[L*.27,-L*.28]){lineC(SP,[0,1.5,zz],[0,9,zz-.6],.08,[.6,.48,.3],{noShadow:0});draw(BOX,{P:SP,p:[0,7,zz-.45],s:[2,.05,.05],c:[.5,.4,.26]});}
 lineC(SP,[0,1.6,L*.5],[0,2.0,L*.5+2.2],.05,[.6,.48,.3]);
 const wv=Math.sin(TIME*5);for(let i=0;i<4;i++)draw(BOX,{P:SP,p:[0,8.6,L*.27-.6-.25-i*.3],r:[0,wv*.1*i,0],s:[.03,.6,.31],c:[.82,.12,.12],noInk:1});
 if(!o.noFoam)draw(SPHL,{P:SP,p:[0,.02,0],s:[B*.75,.03,L*.56],c:[.95,.98,1],a:.45,u:1,noInk:1,id:0});}
function dhow(P,c){const SP=withId(P,nextId());draw(HULL,{P:SP,p:[0,.25,0],s:[1.4,1.0,6],c:c||[.5,.34,.2],pat:2,patS:4});lineC(SP,[0,.7,.6],[0,4.6,.4],.06,[.4,.28,.16],{noShadow:0});
 const s=Math.sin(TIME*1.3)*.03;draw(BOX,{P:SP,p:[.05,3.1,0],r:[0,0,0],s:[.03,3.6,4.2],c:[.97,.94,.86],noInk:0});lineC(SP,[0,5.1,2.1],[0,1.1,-2.6],.04,[.4,.28,.16]);}
function seaP(p,yaw,t,k){k=k===undefined?1:k;return xf([p[0],p[1]+Math.sin(t*1.1)*.1*k,p[2]],[Math.sin(t*.8)*.02*k,yaw,Math.sin(t*.95+1)*.03*k]);}
function smoke(x,y,z,t,k,o){o=o||{};k=k||1;for(let i=0;i<(o.n||16);i++){const ph=(t*.25+i/(o.n||16))%1;const r=(.6+ph*2.2)*k;draw(SPHL,{p:[x+Math.sin(i*2.1)*ph*1.5*k+ph*3*k*(o.drift||1),y+ph*9*k,z+Math.cos(i*1.3)*ph*1.2*k],s:[r,r*.8,r],c:o.c||[.4,.38,.38],a:.5*(1-ph),noShadow:1,noInk:1,id:0});}}
function flames(x,y,z,t,k){k=k||1;for(let i=0;i<9;i++){const f=.5+.5*Math.sin(t*9+i*1.9),g=.5+.5*Math.sin(t*13+i*2.7);const px=x+Math.sin(i*2.4)*.55*k,pz=z+Math.cos(i*2.4)*.75*k;const h=(1.1+f*.9)*k;
 draw(SPHL,{p:[px,y+h*.45,pz],s:[.32*k*(1-.25*g),h*.55,.32*k*(1-.25*g)],c:[1,.48+.1*g,.1],u:1,id:7,a:.92,noShadow:1});draw(SPHL,{p:[px,y+h*.3,pz],s:[.18*k,h*.32,.18*k],c:[1,.86,.4],u:1,id:7,a:.95,noShadow:1});}
 for(let i=0;i<10;i++){const ph=(t*.9+i*.071)%1;draw(SPHL,{p:[x+Math.sin(i*3.3+t)*.8*k,y+ph*4*k,z+Math.cos(i*2.1)*.8*k],s:[.05*k,.05*k,.05*k],c:[1,.7,.25],u:1,a:1-ph*.9,noShadow:1,noInk:1});}}
function muzzle(p,a,k){if(a<=0)return;k=k||1;draw(SPH,{p,s:[1.2*k*a,1.0*k*a,1.2*k*a],c:[1,.95,.75],u:1,id:7,noShadow:1,noInk:1});draw(SPH,{p,s:[2.2*k*a,1.8*k*a,2.2*k*a],c:[1,.7,.3],a:.5*a,u:1,id:7,noShadow:1,noInk:1});}
function puff(p,ph,k){if(ph<0||ph>1)return;k=k||1;for(let i=0;i<5;i++){const r=(.5+ph*2)*k;draw(SPHL,{p:[p[0]+Math.sin(i*2)*ph*1.2*k,p[1]+ph*2*k+i*.2,p[2]+Math.cos(i*1.7)*ph*1.2*k],s:[r,r*.8,r],c:[.86,.85,.82],a:.6*(1-ph),noShadow:1,noInk:1,id:0});}}
// people
function defender(P,i,o){return person(P,Object.assign({skin:SK[2+(i%2)],dress:[[.96,.95,.9],[.93,.9,.82],[.9,.88,.84]][i%3],coat:[[.3,.25,.2],[.45,.38,.25],[.2,.25,.3]][i%3],jacket:i%2==0,hat:i%3==2?'wrap':'cap',hatc:[.97,.96,.92],hair:HAIRS[1],beard:i%3==0,seed:30+i},o||{}));}
function rifle(P,from,to){lineC(P,from,to,.025,[.3,.2,.12]);}
function khalid(P,o){return person(P,Object.assign({skin:SK[2],dress:[.97,.96,.92],coat:[.12,.12,.18],longcoat:1,hat:'wrap',hatc:[.95,.92,.82],hair:HAIRS[1],beard:1,seed:11},o||{}));}
function sailor(P,i,o){return person(P,Object.assign({coat:[.12,.14,.26],pants:[.12,.14,.26],shirt:[.95,.95,.95],jacket:false,hat:'naval',skin:SK[i%2],hair:HAIRS[i%4],seed:60+i},o||{}));}
function consul(P,o){return person(P,Object.assign({coat:[.94,.92,.86],pants:[.92,.9,.84],shirt:[.98,.98,.96],tie:[.35,.16,.14],hat:'bowler',hatc:[.9,.86,.74],moustache:1,skin:SK[0],seed:5},o||{}));}
// harbour set
function harbour(o){o=o||{};sea();land();town(20);palace(xf([0,.3,-20]),o.pal||{});clockTower(xf([16,.3,-17]),o.h||8,o.m||40);
 townHouse(xf([-19,.3,-21]),8,10,9,[.94,.9,.8],3);for(let i=0;i<9;i++){const x=-40+i*10+(i%2)*3;if(Math.abs(x)<22)continue;palm2(xf([x,.3,-9-(i%3)*2]),1,i+1);}
 for(let i=0;i<4;i++)palm2(xf([-30+i*20+(i>1?14:0),.3,-28]),1.1,i+20);}
function stars(n,R){const r=rnd(3);for(let i=0;i<(n||90);i++){const a=r()*6.28,e=(r()-.3)*1.4;draw(SPHL,{p:[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R+10,Math.sin(a)*Math.cos(e)*R],s:[.12,.12,.12].map(v=>v*R/60),c:[1,1,1],u:1,id:0,noShadow:1});}}
// ===================== SCENES =====================
// 1. globe
function sGlobe(t){const k=ease(ss(0,2.4,t));env({...SPACE,eye:[0,0,lerp(5.6,2.9,k)],tgt:[0,0,0],fov:40});globe3D(xf([0,0,0]),LON,LAT,(1-k)*2.6,ss(1.0,1.6,t));stars(80,40);}
// 2. pocket watch: 9:00 -> 9:38
function sWatch(t){const k=ease(ss(0,4.6,t));const E=[lerp(-.6,.1,k),lerp(1.05,.95,k),lerp(3.6,2.9,k)],TG=[0,.8,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.8,2.2,1.6],plR:6,shadow:{c:[0,.8,0],r:2},dof:[Math.hypot(...sub(E,TG)),.9]}));
 draw(BOX,{p:[0,.3,0],s:[4,.6,3],c:[.36,.22,.12],pat:2,patS:2});draw(BOX,{p:[0,1.5,-1.4],s:[4,3,.2],c:[.2,.32,.3],pat:6});
 const mins=38*ease(ss(.6,4.2,t));const P=xf([0,1.05,0],[-.08,.2,0]);draw(CYL,{P,p:[0,0,-.03],r:[Math.PI/2,0,0],s:[.42,.07,.42],c:[.95,.74,.3],g:.8,gold:.35});
 draw(CYL,{P,p:[0,.45,-.03],s:[.05,.08,.05],c:[.95,.74,.3],g:.8});draw(CYL,{P,p:[0,.55,-.03],r:[Math.PI/2,0,0],s:[.07,.015,.07],c:[.95,.74,.3],g:.8});
 clockQuad(cxf(P,xf([0,0,.05])),9,mins,.72,'watch');for(let i=0;i<8;i++)draw(SPHL,{P,p:[.05+i*.06,.6-i*i*.02,-.03],s:[.025,.02,.02],c:[.9,.7,.3],g:.8,noInk:1});
 if(t>.5)camPlaque(E,TG,1.6,.1,-.33,.13,Math.min(38,Math.floor(mins+.0001)+((mins%1)>.9?(mins%1-.9)*10:0)),2,'MINUTES');}
// 3. teaser: warships firing at the palace
function sTeaser(t){const k=ease(ss(0,2.5,t));const E=[lerp(50,44,k),lerp(11,9,k),lerp(70,62,k)],TG=[2,6,-12];env(D({eye:E,tgt:TG,fov:44,bloom:1,shadow:{c:[0,0,0],r:45}}));
 harbour({pal:{burn:.4}});smoke(-4,14,-20,t+3,1.6);smoke(6,10,-18,t+1,1.3);flames(-4,13.5,-14,t,1.6);
 for(let s=0;s<3;s++){const x=8+s*16,z=34+s*6;warship(seaP([x,0,z],-1.9,t+s),{});const ft=(t*1.3+s*.37)%1;muzzle([x-1.5,2.4,z-2.5],1-ft*5,1);puff([x-2,2.4,z-3],ft*1.2,1);}}
// 4. the island from the air
function sIsland(t){const k=ease(ss(0,3,t));const E=[lerp(30,22,k),lerp(70,48,k),lerp(90,62,k)],TG=[-6,0,-2];env(D({eye:E,tgt:TG,fov:44,fogD:.0012,shadow:{c:[0,0,0],r:70}}));sea([.12,.56,.66]);
 draw(SPH,{p:[0,-.6,0],r:[0,.3,0],s:[33,2.0,64],c:[.95,.88,.66],pat:7,patS:1.5});draw(SPH,{p:[0,-.4,0],r:[0,.3,0],s:[30,2.2,60],c:[.34,.6,.28],pat:1,patS:.8});
 draw(SPH,{p:[-26,-.2,8],s:[5,.9,4],c:[.9,.86,.72],pat:6});for(let i=0;i<10;i++)draw(BOX,{p:[-27+(i%4)*1.6,.6,6+Math.floor(i/4)*1.8],s:[1.2,1+(i%3)*.4,1.2],c:[.96,.94,.88]});
 const r=rnd(5);for(let i=0;i<22;i++){const a=r()*6.28,rr=r()*.75;const x=Math.cos(a)*rr*24,z=Math.sin(a)*rr*50;palm2(xf([x,1.4-rr*rr*1.6,z]),.8,i);}
 draw(BOX,{p:[-95,.2,0],s:[70,1.2,600],c:[.62,.62,.38],pat:1,patS:.5});for(let i=0;i<3;i++)dhow(seaP([-38-i*7,0,10+i*14+t*1.5],.2,t+i),[.5,.34,.2]);}
// 5. the sultan dies: flag at half-mast
function sDeath(t){const k=ease(ss(0,3.3,t));const E=[lerp(10,7,k),lerp(4.5,5.5,k),lerp(26,22,k)],TG=[0,lerp(8,11,k),-14];env(D({eye:E,tgt:TG,fov:44,desat:.25,shadow:{c:[0,0,-12],r:22}}));
 harbour({pal:{flag:lerp(1,.45,ease(ss(.4,2.6,t)))}});for(let i=0;i<9;i++){const x=-7+i*1.7,z=-4+(i%2)*1.1;defender(xf([x+t*.25,.3,z],[0,-Math.PI/2+.3,0]),i,{walk:1,phase:t*4.5+i,head:[.25,0,0]});}}
// 6. Khalid seizes the palace
function sSeize(t){const k=ease(ss(0,2.7,t));const z=-3-t*1.25;const E=[lerp(1.8,1.2,k),lerp(5.5,4.8,k),z+lerp(10,8.5,k)],TG=[0,1.3,z-4];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,z-3],r:12}}));harbour();
 khalid(cxf(xf([0,.3,z],[0,Math.PI,0]),xf([0,0,0]),{gold:.6}),{walk:1,phase:t*6.5});
 for(let i=0;i<8;i++){const sd=i%2?1:-1,row=Math.floor(i/2);const x=sd*(1.5+row*.3),zz=z+1.3+row*1.2;const P=xf([x,.3,zz],[0,Math.PI,0]);defender(P,i,{walk:1,phase:t*6.5+i,armR:[-.4,0,.15],elbowR:1.3});rifle(P,[.28,.9,.1],[.32,2.1,.15]);}}
// 7. museum plinth: Khalid
function gallery(){draw(BOX,{p:[0,-.5,0],s:[30,1,30],c:[.5,.4,.3],pat:2,patS:1.2,g:.4});draw(BOX,{p:[0,4,-6],s:[30,9,.3],c:[.14,.32,.32],pat:6});
 // carved Zanzibari door on the back wall
 draw(BOX,{p:[0,2.3,-5.8],s:[2.6,4.6,.12],c:[.36,.22,.12],pat:2,patS:3});draw(BOX,{p:[0,4.85,-5.75],s:[3.2,.6,.15],c:[.42,.27,.15]});for(let i=0;i<24;i++)draw(SPH,{p:[-1+(i%4)*.66,.6+Math.floor(i/4)*.72,-5.7],s:[.07,.07,.05],c:[.95,.78,.35],g:.8,noInk:1});
 for(let i=0;i<4;i++){const x=-3+i*2;draw(CYL,{p:[x,0,2.4],s:[.06,.9,.06],c:[.75,.6,.25],g:.8});draw(SPH,{p:[x,.95,2.4],s:[.09,.09,.09],c:[.85,.68,.28],g:.8});}
 for(let i=0;i<3;i++)lineC(xf([0,0,0]),[-3+i*2,.85,2.4],[-1+i*2,.85,2.4],.03,[.5,.15,.15]);}
function sPlinth(t){const a=-.7+t*.32;const R=lerp(6.2,5.3,ease(ss(0,2.2,t)));const E=[Math.sin(a)*R,lerp(2.5,2.15,ss(0,2.2,t)),Math.cos(a)*R],TG=[0,1.85,0];
 env(IN({eye:E,tgt:TG,fov:40,plP:[0,4.5,2.5],plC:[1,.9,.75],plR:12,shadow:{c:[0,0,0],r:4},dof:[R,3]}));gallery();
 draw(CYL,{p:[0,0,0],s:[.9,1.0,.9],c:[.85,.82,.76],pat:6});draw(CYL,{p:[0,1.0,0],s:[.98,.08,.98],c:[.9,.87,.8]});
 khalid(cxf(xf([0,1.08,0],[0,-t*.3,0]),xf([0,0,0]),{gold:.55}),{armR:[-.3,0,.15],elbowR:1.2});}
// 8. Britain: the consulate
const UJ=document.createElement('canvas');UJ.width=256;UJ.height=128;(()=>{const g=UJ.getContext('2d');g.fillStyle='#1d2f6b';g.fillRect(0,0,256,128);
 g.strokeStyle='#fff';g.lineWidth=26;g.beginPath();g.moveTo(0,0);g.lineTo(256,128);g.moveTo(256,0);g.lineTo(0,128);g.stroke();g.strokeStyle='#c8262e';g.lineWidth=9;g.stroke();
 g.fillStyle='#fff';g.fillRect(106,0,44,128);g.fillRect(0,42,256,44);g.fillStyle='#c8262e';g.fillRect(114,0,28,128);g.fillRect(0,50,256,28);})();
function sConsul(t){const k=ease(ss(0,2.6,t));const E=[lerp(-3,-1.5,k),lerp(1.9,2.2,k),lerp(16,13,k)],TG=[1.5,3.2,0];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,0],r:12}}));
 draw(BOX,{p:[0,-.5,0],s:[120,1,120],c:[.86,.8,.62],pat:7,patS:1.3});house(xf([0,0,-5]),{w:10,d:7,floors:2,style:'plaster',wall:[.96,.94,.88],roof:[.62,.3,.22],trim:[.3,.4,.36],door:true});
 draw(CYL,{p:[3.4,0,.6],s:[.07,7.4,.07],c:[.9,.9,.88]});useTex('uj',UJ);const wv=Math.sin(TIME*4)*.15;draw(QUAD,{p:[4.5,6.6,.6],r:[0,wv,0],s:[2.2,1.1,1],c:[1,1,1],tex:3,u:1});
 consul(xf([lerp(-1.2,.6,ss(0,2.4,t)),0,1.6],[0,.6,0]),{walk:t<2.4?1:0,phase:t*6,armR:[-1.2,0,.2],elbowR:1.1});draw(QUAD,{p:[lerp(-1.2,.6,ss(0,2.4,t))+.35,1.3,1.9],r:[-.5,.6,0],s:[.3,.4,1],c:[.96,.94,.88],u:1});
 for(let i=0;i<4;i++)palm2(xf([-9+i*6+(i>1?6:0),0,-9]),1,i+3);fence(xf([-6,0,2.6]),12,{});}
// 9. the treaty
const TRE=document.createElement('canvas');TRE.width=512;TRE.height=680;(()=>{const g=TRE.getContext('2d');const gr=g.createLinearGradient(0,0,0,680);gr.addColorStop(0,'#f6ecd2');gr.addColorStop(1,'#e4d2a8');g.fillStyle=gr;g.fillRect(0,0,512,680);
 g.fillStyle='#4a3218';g.textAlign='center';g.font='700 52px Cinzel';g.fillText('TREATY',256,80);g.font='600 26px Montserrat';g.fillText('ZANZIBAR · GREAT BRITAIN',256,124);
 g.strokeStyle='rgba(74,50,24,.45)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(60,175+i*30);g.lineTo(452-((i*37)%60),175+i*30);g.stroke();}
 g.font='700 34px Montserrat';g.fillText('A NEW SULTAN',256,370);g.fillText('NEEDS BRITISH',256,414);g.fillText('APPROVAL',256,458);
 for(let i=0;i<4;i++){g.beginPath();g.moveTo(60,520+i*30);g.lineTo(452-((i*29)%70),520+i*30);g.stroke();}})();
const KC=document.createElement('canvas');KC.width=512;KC.height=256;(()=>{const g=KC.getContext('2d');g.fillStyle='#efe3c8';g.fillRect(0,0,512,256);g.strokeStyle='#b8862a';g.lineWidth=8;g.strokeRect(12,12,488,232);
 g.fillStyle='#2a2118';g.font='700 66px Cinzel';g.textAlign='center';g.textBaseline='middle';g.fillText('KHALID',256,100);g.font='600 30px Montserrat';g.fillText('new sultan?',256,175);})();
const STP=document.createElement('canvas');STP.width=512;STP.height=200;(()=>{const g=STP.getContext('2d');g.clearRect(0,0,512,200);g.strokeStyle='rgba(20,34,70,.92)';g.lineWidth=12;g.strokeRect(14,14,484,172);
 g.fillStyle='rgba(20,34,70,.92)';g.font='900 74px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('NOT APPROVED',256,104);})();
function sTreaty(t){const k=ease(ss(0,5,t));const pk=ease(ss(.6,3.3,t));const E=[lerp(-.45,.12,pk),lerp(2.0,1.75,k),lerp(1.45,1.2,k)],TG=[lerp(-.15,.3,pk),.78,lerp(0,.08,pk)];
 env(IN({eye:E,tgt:TG,fov:40,plP:[.6,1.8,.6],plR:5,shadow:{c:[0,0,0],r:2},dof:[Math.hypot(...sub(E,TG)),.6]}));
 draw(BOX,{p:[0,-.5,0],s:[10,1,10],c:[.5,.36,.24],pat:2,patS:1.5});draw(BOX,{p:[0,.38,0],s:[1.8,.76,1.2],c:[.42,.26,.15],pat:2,patS:2});
 useTex('tre',TRE);draw(QUAD,{p:[-.18,.771,0],r:[-Math.PI/2,0,.06],s:[.5,.66,1],c:[.8,.77,.7],tex:3,u:1});
 useTex('kc',KC);draw(QUAD,{p:[.36,.772,.1],r:[-Math.PI/2,0,-.1],s:[.44,.22,1],c:[.85,.82,.75],tex:3,u:1});
 const st=3.45;const d=t-st;const sy=d<0?lerp(1.4,1.0,ss(st-1.2,st-.2,t)):(d<.12?lerp(1.0,.79,d/.12):lerp(.79,1.25,ss(.4,1.0,d)));
 draw(CYL,{p:[.36,sy,.1],s:[.13,.04,.08],c:[.25,.22,.2]});draw(CYL,{p:[.36,sy+.12,.1],s:[.03,.12,.03],c:[.45,.3,.18]});draw(SPH,{p:[.36,sy+.27,.1],s:[.06,.06,.06],c:[.45,.3,.18]});
 if(d>.1){useTex('stp',STP);draw(QUAD,{p:[.36,.774,.1],r:[-Math.PI/2,0,-.22],s:[.42,.16,1],c:[.85,.82,.75],tex:3,u:1});}
 draw(CYL,{p:[.7,.77,-.35],s:[.06,.1,.06],c:[.2,.2,.22]});lineC(xf([0,0,0]),[.7,.85,-.35],[.55,1.15,-.5],.008,[.95,.95,.9]);}
// 10. five warships sail in
function sFleet(t){const k=ease(ss(0,3.2,t));const E=[lerp(-14,-11,k),lerp(3.4,4.2,k),lerp(-2,0,k)],TG=[lerp(24,18,k),2.5,32];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[18,0,30],r:45}}));sea();land();
 for(let i=0;i<3;i++)palm2(xf([-16+i*4,.3,-6-i*1.5]),1.05,i+9);for(let i=0;i<5;i++){const x=10+i*20-t*3.5,z=30+i*5;warship(seaP([x,0,z],-Math.PI/2,t+i),{moving:1});smoke(x+.8,7,z,t+i,.5,{n:8,drift:1.2,c:[.3,.3,.3]});}
 if(t>.4)camPlaque(E,TG,4.4,.05,.95,.32,Math.min(5,Math.floor(5*ss(.5,2.6,t)+.001)),1,'WARSHIPS');}
// 11. the ultimatum: clock tower
function sUlt(t){const k=ease(ss(0,4.2,t));const E=[lerp(6,9,k),lerp(11,14,k),lerp(6,0,k)],TG=[14,16,-15.3];env(D({eye:E,tgt:TG,fov:40,shadow:{c:[16,10,-17],r:14}}));harbour({h:8,m:lerp(41,44,t/4.2)});
 for(let i=0;i<2;i++)warship(seaP([-20+i*30,0,44+i*8],-1.7,t+i),{});}
// 12. barricades and defenders
function sBarr(t){const k=ease(ss(0,5,t));const E=[lerp(-9,4,k),lerp(2.6,3.4,k),lerp(4,3,k)],TG=[lerp(-4,6,k),2.4,-8];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-8],r:16}}));harbour();
 for(let i=0;i<14;i++){const x=-12+i*1.8;crate(xf([x,.3,-7.5],[0,i*.3,0]),[.55,.42,.26]);if(i%2)draw(SPH,{p:[x+.9,.75,-7.3],s:[.6,.35,.4],c:[.82,.74,.56],pat:7,patS:3});}
 for(const cxp of[-6,7]){const P=xf([cxp,.3,-6.4]);draw(CYL,{P,p:[-.6,.45,0],r:[0,0,Math.PI/2],s:[.45,.08,.45],c:[.4,.28,.16]});draw(CYL,{P,p:[.6,.45,0],r:[0,0,Math.PI/2],s:[.45,.08,.45],c:[.4,.28,.16]});lineC(P,[0,.75,-.4],[0,.95,1.6],.16,[.22,.22,.22],{noShadow:0});}
 for(let i=0;i<16;i++){const x=-12+i*1.6+(i%2)*.3,z=-9.2-(i%3)*.9;const P=xf([x,.3,z],[0,(i%5-2)*.12,0]);defender(P,i,{armR:[-.6,0,.1],elbowR:1.1});rifle(P,[.26,.95,.12],[.34,2.0,.2]);}
 if(t>2.7)camPlaque(E,TG,5,0,1.15,.36,Math.round(2800*ease(ss(2.2,4.4,t))),4,'DEFENDERS');}
// 13. the royal yacht Glasgow
function sYacht(t){const a=.9-t*.11;const R=lerp(26,21,ease(ss(0,5.6,t)));const C=[-8,0,14];const E=[C[0]+Math.sin(a)*R,lerp(6,4.5,ss(0,5.6,t)),C[2]+Math.cos(a)*R],TG=[C[0],3,C[2]];
 env(D({eye:E,tgt:[TG[0],.8,TG[2]],fov:44,desat:.35,shadow:{c:C,r:16}}));harbour();yacht(seaP(C,.4,t,.6),{gold:.6});for(let i=0;i<3;i++)warship(seaP([20+i*16,0,46+i*5],-1.8,t+i),{});}
// 14. nine o'clock: clock, then Khalid refuses on the balcony
function sNine(t){if(t<1.45){const k=ease(ss(0,1.45,t));const E=[lerp(13.5,14.6,k),lerp(16.4,17.2,k),lerp(-8,-10,k)],TG=[16,17.6,-15.3];env(D({eye:E,tgt:TG,fov:40,shadow:{c:[16,10,-17],r:10}}));
  const m=t<.4?lerp(59,60,t/.4):60;harbour({h:m>=60?9:8,m:m%60});}
 else{const lt=t-1.45;const k=ease(ss(0,1.6,lt));const E=[lerp(1.3,.96,k),lerp(10.5,10.3,k),lerp(-6.2,-7.6,k)],TG=[.96,9.9,-12.4];env(D({eye:E,tgt:TG,fov:40,shadow:{c:[0,9,-13],r:6}}));harbour();
  khalid(cxf(xf([.96,8.9,-12.6]),xf([0,0,0]),{gold:.6}),{head:[0,Math.sin(lt*7)*.45*ss(.2,.5,lt),0],armR:[-.5,0,.4],elbowR:.4});for(const sd of[-1,1])defender(xf([.96+sd*1.4,8.9,-12.9]),sd>0?1:2,{});}}
// 15. the guns open fire
function sFire(t){const k=ease(ss(0,2.7,t));const C=[10,0,36];const E=[lerp(-16,-12,k),lerp(4,4.6,k),lerp(64,60,k)],TG=[lerp(8,6,k),2.6,36];env(D({eye:E,tgt:TG,fov:44,bloom:1,shadow:{c:C,r:18}}));sea();land();
 warship(seaP(C,-Math.PI/2+.25,t,.4),{});warship(seaP([38,0,42],-Math.PI/2+.2,t+2,.4),{});
 for(let g=0;g<6;g++){const ft=((t-.25)*1.1+g*.17)%1;if(t<.25+g*.12)continue;const gz=C[2]+2.4,gx=C[0]-4.8+g*1.9;muzzle([gx,1.6,gz+1.2],1-ft*5,.8);puff([gx,1.6,gz+1.6],ft,.9);}
 const tf=(t*1.1)%1;muzzle([38-4,2.4,42+3],1-tf*5,1);}
// 16. palace burns, yacht sinks
function sBurn(t){if(t<1.5){const k=ease(ss(0,1.5,t));const E=[lerp(12,10,k),lerp(6,7,k),lerp(16,13,k)],TG=[0,8,-18];env(D({eye:E,tgt:TG,fov:44,bloom:1,desat:.2,shadow:{c:[0,0,-18],r:20}}));
  harbour({pal:{burn:.8}});for(const[x,y,z,s]of[[-6,13.2,-14,1.4],[5,9,-13.6,1.2],[-9,4.6,-13.4,1.1],[9,13.2,-15,1.3]])flames(x,y,z,t+x,s);smoke(-4,14,-20,t+2,1.7);smoke(6,13,-18,t,1.5);}
 else{const lt=t-1.5;const k=ease(ss(0,1.6,lt));const C=[-8,0,14];const E=[C[0]+16,lerp(4,3.4,k),C[2]+14],TG=[C[0],2,C[2]];env(D({eye:E,tgt:TG,fov:44,desat:.25,bloom:1,shadow:{c:C,r:14}}));harbour({pal:{burn:.8}});
  const sk=ss(0,1.6,lt);yacht(xf([C[0],-2.6*sk,C[2]],[-.25*sk,.4,.32*sk]),{noFoam:1});smoke(C[0],3-2*sk,C[2],t,1,{n:10});
  for(let i=0;i<10;i++){const a=i/10*6.283;draw(SPHL,{p:[C[0]+Math.cos(a)*(2.5+lt*1.5),.2,C[2]+Math.sin(a)*(6+lt)],s:[.7,.05,.7],c:[1,1,1],a:.35*(1-sk*.5),u:1,noInk:1,noShadow:1,id:0});}}}
// 17. the flag comes down
function sFlag(t){const k=ease(ss(0,2.7,t));const E=[lerp(10,8,k),lerp(11,13,k),lerp(4,0,k)],TG=[0,lerp(19,17.5,k),-20];env(D({eye:E,tgt:TG,fov:40,desat:.3,shadow:{c:[0,16,-20],r:8}}));
 harbour({pal:{burn:.8,flag:lerp(1,0,ease(ss(.3,2.3,t)))}});smoke(-4,14,-22,t+2,1.4);smoke(5,13,-19,t,1.2);}
// 18. aftermath: empty courtyard in smoke
function sToll(t){const k=ease(ss(0,3,t));const E=[lerp(-10,-7,k),lerp(4,4.6,k),lerp(13,9,k)],TG=[0,5,-12];env(D({eye:E,tgt:TG,fov:44,desat:.5,sky:[.62,.62,.64],fog:[.66,.66,.68],fogD:.008,skyTop:[.4,.45,.55],shadow:{c:[0,0,-8],r:14}}));
 harbour({pal:{burn:.9,flag:0}});for(let i=0;i<10;i++){const x=-12+i*2.7;crate(xf([x,.3+.2*(i%2),-7.6-(i%3)],[.3*(i%2),i*.9,.4*(i%3==1)]),[.35,.28,.2]);}
 for(let i=0;i<8;i++)draw(BOX,{p:[-8+i*2.2,.4,-9-(i%2)*1.5],r:[0,i*1.3,.2],s:[1.6,.1,.25],c:[.3,.22,.15]});smoke(-6,1,-12,t,1.2,{n:10,drift:.4,c:[.6,.6,.6]});smoke(5,1,-11,t+3,1.1,{n:10,drift:.4,c:[.6,.6,.6]});
 if(t>.3)camPlaque(E,TG,5,0,1.15,.36,Math.round(500*ease(ss(.4,2.4,t))),3,'KILLED OR WOUNDED');}
// 19. on the British side: one sailor hurt
function sSailor(t){const k=ease(ss(0,2.8,t));const C=[0,0,0];const E=[lerp(3.0,2.5,k),lerp(3.6,3.3,k),lerp(-3.9,-3.3,k)],TG=[-.1,2.75,.1];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,2,0],r:6}}));sea();
 warship(xf([0,0,6],[0,0,0]),{noFoam:1});const Dk=xf([0,1.85,0]);crate(cxf(Dk,xf([0,0,0])),[.5,.4,.28]);
 sailor(cxf(cxf(Dk,xf([0,.04,0],[0,Math.PI-.5,0])),xf([0,0,0]),{gold:.5}),0,{sit:1,armR:[-.3,0,.35],elbowR:1.6,head:[.15,0,0]});
 sailor(cxf(Dk,xf([-.85,0,-.1],[0,Math.PI/2+.3,0])),1,{armL:[-.9,0,-.2],elbowL:.6,head:[.3,0,0]});
 if(t>.3)camPlaque(E,TG,3.0,-.42,.62,.23,ss(.4,1.2,t)>.99?1:0,1,'BRITISH HURT');}
// 20. Khalid escapes to the German consulate
function sEscape(t){const k=ease(ss(0,2.6,t));const E=[lerp(-5,-3.5,k),lerp(2.2,2.4,k),lerp(9,7,k)],TG=[0,2,-2];env(D({eye:E,tgt:TG,fov:44,shadow:{c:[0,0,-2],r:10}}));
 draw(BOX,{p:[0,-.5,0],s:[120,1,120],c:[.86,.8,.62],pat:7,patS:1.3});house(xf([0,0,-7]),{w:11,d:7,floors:2,style:'plaster',wall:[.95,.88,.66],roof:[.55,.32,.24],trim:[.95,.94,.9],door:true});
 for(const sd of[-1,1]){draw(BOX,{p:[sd*2.2,1.2,-2],s:[.6,2.4,.6],c:[.9,.86,.74],pat:6});draw(SPH,{p:[sd*2.2,2.55,-2],s:[.3,.2,.3],c:[.9,.86,.74]});
  const ga=lerp(1.2,0,ss(1.7,2.5,t));const G=xf([sd*1.9,0,-2],[0,-sd*ga,0]);for(let i=0;i<6;i++)draw(BOX,{P:G,p:[-sd*(.15+i*.3),1.0,0],s:[.05,1.8,.05],c:[.15,.15,.15]});draw(BOX,{P:G,p:[-sd*.85,1.85,0],s:[1.7,.06,.05],c:[.15,.15,.15]});}
 for(let i=0;i<3;i++){const s=ss(0,1.8,t);const z=lerp(5,-4.5,s)+i*.9,x=lerp(-2,0,s)+(i-1)*.7;const P=xf([x,0,z],[0,Math.PI-.1,0]);if(i==0)khalid(cxf(P,xf([0,0,0]),{gold:.6}),{walk:s<1?1:0,phase:t*8,lean:.2});else defender(P,i,{walk:s<1?1:0,phase:t*8+i,lean:.2});}
 for(let i=0;i<3;i++)palm2(xf([-8+i*8,0,-12]),1.05,i+30);}
// 21. ending: the sunken yacht's masts at sunset
function sMasts(t){const k=ease(ss(0,5,t));const C=[-8,0,14];const E=[lerp(10,6,k),lerp(2.6,2.0,k),lerp(42,34,k)],TG=[C[0],3,C[2]];
 env(D({eye:E,tgt:TG,fov:44,sky:[.98,.78,.6],fog:[.98,.82,.68],skyTop:[.3,.42,.78],sunC:[1,.8,.58],sunD:[.5,.3,-.8],bloom:1,shadow:{c:C,r:20}}));harbour();
 const SP=xf([C[0],-3.2,C[2]],[-.06,.4,.12]);for(const zz of[16*.27,-16*.28]){lineC(SP,[0,1.5,zz],[0,9,zz-.6],.1,[.62,.5,.32],{noShadow:0,gold:.55});draw(BOX,{P:SP,p:[0,7,zz-.45],s:[2,.06,.06],c:[.5,.4,.26],gold:.4});}
 draw(CYL,{P:SP,p:[0,2.6,-.4],s:[.42,2.6,.42],c:[.6,.5,.34],gold:.35});for(let i=0;i<4;i++){const a=t*.5+i*1.6;draw(SPHL,{p:[C[0]+Math.cos(a)*6,9+Math.sin(a*2)*.6,C[2]+Math.sin(a)*4],s:[.25,.05,.08],c:[.2,.2,.22],noInk:1,noShadow:1});}}
// 22. archive
function sArchive(t){env({noSky:1,sky:[.46,.42,.38],gnd:[.26,.22,.19],sunC:[.5,.42,.34],sunD:[-.3,.6,.7],fog:[.15,.13,.11],fogD:.03,eye:[lerp(.6,0,ease(ss(0,4,t))),1.95,lerp(5.5,4.4,ease(ss(0,4,t)))],tgt:[0,1.95,0],fov:44,plP:[0,2.5,2],plC:[.85,.65,.38],plR:7});
 for(let s=0;s<3;s++){for(const sd of[-1,1]){const x=sd*2.2;draw(BOX,{p:[x,1.6,-s*2.2],s:[.12,3.2,1.4],c:[.35,.22,.13],pat:2,patS:3});}for(let y=0;y<5;y++){draw(BOX,{p:[0,.3+y*.65,-s*2.2],s:[4.4,.06,1.4],c:[.4,.26,.15],pat:2,patS:3});for(let b=0;b<7;b++)draw(BOX,{p:[-1.8+b*.6,.55+y*.65,-s*2.2],s:[.5,.42,1.1],c:[[.62,.56,.46],[.55,.5,.42],[.5,.45,.38]][(b+y+s)%3]});}}
 draw(BOX,{p:[0,.9,1.2],s:[1.8,.06,.8],c:[.4,.26,.15]});for(const sx of[-.8,.8])draw(BOX,{p:[sx,.45,1.2],s:[.06,.9,.6],c:[.35,.22,.13]});
 const P=xf([0,1.0,1.2],[-.3,.4+t*.15,0]);draw(CYL,{P,p:[0,0,0],r:[Math.PI/2,0,0],s:[.16,.03,.16],c:[.95,.74,.3],g:.8});clockQuad(cxf(P,xf([0,0,.04])),9,38,.27,'arch');}
// ---------- timeline ----------
const S=[[0,3.1,sGlobe],[3.1,7.9,sWatch],[7.9,10.4,sTeaser],[10.4,13.5,sIsland],[13.5,16.85,sDeath],[16.85,19.55,sSeize],[19.55,21.75,sPlinth],[21.75,24.35,sConsul],[24.35,29.55,sTreaty],[29.55,32.75,sFleet],[32.75,36.95,sUlt],[36.95,41.95,sBarr],[41.95,47.55,sYacht],[47.55,50.6,sNine],[50.6,53.25,sFire],[53.25,56.35,sBurn],[56.35,59.1,sFlag],[59.1,62.2,sToll],[62.2,65.0,sSailor],[65.0,67.6,sEscape],[67.6,72.6,sMasts],[72.6,81.0,sArchive]];
const END=81.0;
const RIB=[[3.1,0,'27 AUG 1896'],[13.6,-.25,'25 AUG 1896'],[32.8,0,'27 AUG · 8:40 AM'],[47.7,.02,'9:00 AM'],[56.4,.05,'9:40 AM'],[67.7,1,'1914']];
function ribbon2(T){const keys=RIB.map(([a,p,l])=>[a,(p+.3)/1.3,l]);ribbon(T,keys,['1896','1914'],ss(2.8,3.3,T)*(1-ss(72.3,72.6,T)));}
function overlays(T,fn,lt){
 badge('ZANZIBAR','1896',LON,LAT,T,ss(2.8,3.3,T)*(1-ss(72.3,72.6,T)));
 ribbon2(T);
 if(fn===sGlobe)bigText([['9:00 AM',120,GOLD]],.3,3.05,T,560);
 seal(1,'THE THRONE',13.55,T);seal(2,'THE ULTIMATUM',29.6,T);seal(3,'38 MINUTES',47.6,T);seal(4,'THE AFTERMATH',59.15,T);
 if(fn===sWatch&&T>6.3)tag('THE SHORTEST WAR EVER',W/2,420,6.3,7.85,T,{size:34});
 if(fn===sIsland){tag('ZANZIBAR',W/2+120,560,10.7,13.4,T,{size:40,pointer:1});tag('EAST AFRICA',200,980,11.0,13.4,T,{size:30});}
 if(fn===sDeath)museum('SULTAN HAMAD','Ruler of Zanzibar','died 25 Aug 1896',W/2+40,1040,14.0,16.8,T,'l');
 if(fn===sSeize)tag('KHALID TAKES THE PALACE',W/2,420,17.1,19.5,T,{size:32});
 if(fn===sPlinth)museum('KHALID','Cousin of the sultan','declared himself sultan',W/2-40,1040,19.8,21.7,T,'r');
 if(fn===sConsul)tag('ZANZIBAR: A BRITISH PROTECTORATE',W/2,420,22.0,24.3,T,{size:27,f:MF});
 if(fn===sUlt)tag('STEP DOWN BY 9:00',W/2,420,33.6,36.9,T,{size:40});
 if(fn===sBarr)tag('THE PALACE IS BARRICADED',W/2,420,37.2,39.6,T,{size:32});
 
 if(fn===sYacht)museum('GLASGOW','Royal yacht, his only warship','gift from Queen Victoria',W/2+40,1020,42.4,47.4,T,'l');
 if(fn===sNine&&lt>1.5)tag('KHALID REFUSES',W/2,420,49.1,50.55,T,{size:38});
 if(fn===sFire)tag('9:02 AM · FIRE',W/2,420,51.0,53.2,T,{size:38});
 if(fn===sFlag)tag('THE FLAG COMES DOWN',W/2,420,57.4,59.05,T,{size:34});
 
 if(fn===sEscape)tag('GERMAN CONSULATE',W/2,420,65.3,67.55,T,{size:38});
 if(fn===sMasts)tag('THE MASTS STOOD FOR 18 YEARS',W/2,420,68.0,72.5,T,{size:30});
 if(fn===sArchive){archiveCard([['WHO PAID FOR IT?'],"Britain then made Khalid's supporters",'pay the cost of the 38-minute war','that had been fought against them.'],72.9,T);outro(78.7,T);}
 subtitle(T,SUBS);}
window.renderFrame=function(i){const T=i/30;let k=S.length-1;for(let j=0;j<S.length;j++)if(T<S[j][1]){k=j;break;}const[s0,s1,fn]=S[k];
 PULSE=.5+.5*Math.sin(T*3);TIME=T;flFree();cx.clearRect(0,0,W,H);renderScene(fn,T-s0);cx.drawImage(gl.canvas,0,0);
 const lt=T-s0;let a=0;if(k>0)a=Math.max(a,(1-lt/.18)*.55);if(T<.2)a=1-T/.2;dark(a);
 overlays(T,fn,lt);
 return out.toDataURL('image/jpeg',.97);};
