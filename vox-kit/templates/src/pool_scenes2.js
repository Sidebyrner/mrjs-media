// ---------- scenes v2: break-and-run, finishing on the regular's bank; table-level POV shots ----------
function ballR(x,y,r,n,spin=0){if(r<.6)return'';const base=n===0?'#f6f3ea':BC[n]||'#f6f3ea';
  let b=`<ellipse cx="${f1(x)}" cy="${f1(y+r*.95)}" rx="${f1(r*1.05)}" ry="${f1(r*.22)}" fill="#000" opacity=".35"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${base}"/>`;
  if(n>0){const c=Math.cos(spin),dy=Math.sin(spin)*r*.72;if(c>0){const sr=r*.42;b+=`<ellipse cx="${f1(x)}" cy="${f1(y+dy)}" rx="${f1(sr)}" ry="${f1(sr*Math.max(c,.05))}" fill="#f6f3ea"/>`;
    if(n===8)b+=`<text x="${f1(x)}" y="${f1(y+dy+sr*.42*c)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${f1(sr*1.25)}" fill="#151413" transform="translate(${f1(x)} ${f1(y+dy)}) scale(1 ${Math.max(c,.05).toFixed(3)}) translate(${f1(-x)} ${f1(-(y+dy))})">8</text>`}}
  return b+`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#bshade)"/>`}

// perspective on the felt: x lateral inches, d forward inches, h height above felt
function persp(HZ,PH,PF){return (x,d,h=0)=>[540+x*PF/d,HZ+(PH-h)*PF/d]}
function blurCrowd(HZ,u,list,up=0){let s='';list.forEach((p,i)=>{const o=[REG,EXTRA[0],EXTRA[1],EXTRA[2],EXTRA[3],NEW][p[3]%6];
  s+=stand(p[0],p[1]+Math.sin(u*2+i)*2,p[2],{...o,armsUp:up*(.6+.4*((i*7)%3)/2)},u+i)});return `<g filter="url(#dof)">${s}</g>`}
function plate(h){return `<g ${F}><path d="${tornRect(24,70,1032,h,91,8,30)}" fill="${C.ground}"/></g>`}

function sceneA(u){const cam={z:.06*eInOut(clamp(u/4.4)),x:0,y:0};
  let s=`<rect width="1080" height="1920" fill="${C.ground}"/>`;
  s+=layer(.55,cam,roomWall(u));
  s+=layer(.8,cam,lampSide(640,880)+stand(700,1330,.95,{...REG,cue:true,wave:eOut(prog(u,1.9,.3))},u)+tableSide(640,1170,560)+stand(470,1335,.9,EXTRA[0],u));
  s+=layer(1.15,cam,stand(210,1880,2.0,NEW,u));
  s+=headline(['WALKED IN','ALONE.'],u,.12,128,388);
  if(u>.95)s+=`<text x="62" y="572" opacity="${clamp((u-.95)/.3)}" font-family="Oswald" font-weight="600" font-size="52" fill="${FELTDK}">…LEFT WITH A NICKNAME.</text>`;
  const [rx,ry]=toScreen(.8,cam,780,1010);
  const tg=tag(['THE REGULAR.'],1020,850,u-2.3,{align:'right',rot:2});
  s+=arrow(tg.box.x+tg.box.w*.5,tg.box.y+tg.box.h+6,rx+20,ry-20,eOut(prog(u,2.5,.3)),.3);s+=tg.svg;
  return s}

function sceneB(u){const cam={z:.04*eInOut(clamp(u/6.4)),x:0,y:0};const T=2.0,st=shot(u,T,'pocket');
  const others=[[420,700,12],[470,1120,3],[690,1250,14],[560,760,5],[380,1350,10]];
  let inner=others.map(b=>ball(b[0],b[1],b[2])).join('')+ball(st.cue[0],st.cue[1],0)+ball(st.obj[0],st.obj[1],13,st.objS);
  inner+=plan([CB0,GHOST],eOut(prog(u,.9,.35)),1-prog(u,T,.3))+plan([OB,RAILP,POCK],eOut(prog(u,1.15,.55)),1-prog(u,T+.6,.4));
  if(u<T+.2)inner+=stick(CB0[0],CB0[1],dC[0],dC[1],Math.max(st.gap,0));
  const people=topPerson(CB0[0]-dC[0]*470,CB0[1]-dC[1]*470,-12,REG)+topPerson(240,1180,90,NEW)+topPerson(850,1150,-90,EXTRA[1]);
  let s=`<rect width="1080" height="1920" fill="${C.ground}"/>`+layer(.9,cam,tableTop(inner))+layer(1.1,cam,people);
  s+=headline(["THE REGULAR'S",'BANK SHOT.'],u,.5,112,372);
  const [rx,ry]=toScreen(.9,cam,RAILP[0]+12,RAILP[1]);
  const t1=tag(['OFF THE','RAIL.'],1020,640,u-1.3,{align:'right',out:u-3.6,rot:2});
  s+=arrow(t1.box.x+40,t1.box.y+t1.box.h+6,rx+6,ry-8,eOut(prog(u,1.5,.3)),-.3,1-clamp((u-3.6)/.3));s+=t1.svg;
  s+=tag(['REMEMBER','THIS SHOT.'],1020,640,u-3.9,{align:'right',rot:-2}).svg;
  return s}

// break and run
const RACKN=[1,9,2,10,8,3,11,4,12,5,13,6,14,7,15];
const RACK=(()=>{const a=[];let i=0;for(let row=0;row<5;row++)for(let c=0;c<=row;c++)a.push({n:RACKN[i++],x:540+(c-row/2)*23,y:880-row*20});return a})();
const RUN=(()=>{const R=rng(57);const spots=[];RACK.forEach((b,i)=>{let x,y,ok=0;
  if(b.n===8){x=OB[0];y=OB[1]}else{for(let tries=0;tries<200&&!ok;tries++){x=360+R()*360;y=640+R()*760;ok=Math.hypot(x-OB[0],y-OB[1])>60&&Math.hypot(x-CB0[0],y-CB0[1])>60&&spots.every(s=>Math.hypot(s.x-x,s.y-y)>40)}}
  spots.push({...b,dx:x,dy:y})});
  const rest=spots.filter(s=>s.n!==8);rest.forEach((s,k)=>{let best=0,bd=1e9;POCKETS.forEach((p,j)=>{const d=Math.hypot(p[0]-s.dx,p[1]-s.dy);if(d<bd){bd=d;best=j}});s.pocket=POCKETS[best];
    s.drop=k<2?2.45+k*.12:3.0+(k-2)*.235});return spots})();
function sceneC(u){const cam={z:.04*eInOut(clamp(u/8)),x:0,y:0};const T=1.6;
  const pull=prog(u,T-.7,.5),thrust=prog(u,T-.1,.1);const gap=10+eOut(pull)*80*(1-eInOut(thrust));
  let cue=[...CB0];const sc=prog(u,T,.9);
  // cue ball: up into rack, then hops to each next shot, finally back to CB0
  if(u>=T&&u<T+.15)cue=[540,lerp(1300,900,u-T>0?(u-T)/.15:0)];
  else if(u>=T+.15){cue=[540+Math.sin(sc*3)*60,lerp(900,1150,eOut(sc))];
    const upcoming=RUN.filter(b=>b.n!==8&&b.drop>=2.9).sort((a,b)=>a.drop-b.drop);
    for(const b of upcoming){if(u>b.drop-.2){const p=b.pocket,v=[b.dx-p[0],b.dy-p[1]],L=Math.hypot(...v);const spot=[b.dx+v[0]/L*48,b.dy+v[1]/L*48];cue=u<b.drop?[lerp(cue[0],spot[0],eOut(prog(u,b.drop-.2,.18))),lerp(cue[1],spot[1],eOut(prog(u,b.drop-.2,.18)))]:spot}}
    if(u>5.9)cue=[lerp(cue[0],CB0[0],eInOut(prog(u,5.9,.5))),lerp(cue[1],CB0[1],eInOut(prog(u,5.9,.5)))]}
  let inner='';let dropped=0;
  for(const b of RUN){const k=b.drop?1:1;let x,y,s=1;const sk=eOut(clamp((u-T-.12)/.9));
    x=lerp(b.x,b.dx,sk)+Math.sin(sk*3.14)*((b.n*13)%30-15);y=lerp(b.y,b.dy,sk);
    if(b.n!==8&&u>=b.drop){const d=prog(u,b.drop,.22);x=lerp(b.dx,b.pocket[0],d);y=lerp(b.dy,b.pocket[1],d);s=1-d;dropped++}
    if(s>0.02)inner+=ball(x,y,b.n,s)}
  inner+=ball(cue[0],cue[1],0);
  if(u<T+.15)inner+=stick(CB0[0],CB0[1],0,-1,Math.max(u>=T?-1:gap,0));
  const seats=[[240,1180,90,0],[850,1150,-90,1],[855,700,-100,2],[230,820,80,3],[220,1400,70,4],[860,1420,-80,5],[250,620,100,6]];
  const who=[REG,EXTRA[1],EXTRA[2],EXTRA[3],EXTRA[0],{...EXTRA[2],top:'#7a2e2e'},{...EXTRA[1],top:'#2c6e6a'}];
  let ppl=topPerson(540,1770,0,NEW);const visible=2+Math.floor(dropped/2);
  seats.forEach((p,i)=>{if(i<visible){const appear=i<2?1:eBack(clamp((u-(3.0+(i-2)*.47))/.3));if(appear>0.02)ppl+=`<g transform="translate(${p[0]} ${p[1]}) scale(${appear.toFixed(3)}) translate(${-p[0]} ${-p[1]})">${topPerson(p[0],p[1],p[2],who[i])}</g>`}});
  let s=`<rect width="1080" height="1920" fill="${C.ground}"/>`+layer(.9,cam,tableTop(inner))+layer(1.1,cam,ppl);
  s+=headline(['YOUR BREAK.'],u,.5,140,440);
  s+=tag(['SOMETHING','CLICKED.'],1020,640,u-2.7,{align:'right',out:u-5.2,rot:2}).svg;
  s+=tag(['ONE LEFT.'],1020,640,u-5.9,{align:'right',rot:-2,size:52}).svg;
  return s}

// POV 1: down the cue, cue ball close, the 8 ahead
function scenePOV1(u){const p=persp(720,10,400);let s=`<rect width="1080" height="1920" fill="${C.wall}"/>`;
  s+=`<ellipse cx="540" cy="560" rx="620" ry="380" fill="${LAMP}" opacity=".16"/>`;
  s+=blurCrowd(720,u,[[150,840,.8,1],[330,850,.85,0],[760,845,.82,2],[930,840,.8,3],[560,830,.7,4]]);
  // felt + rails
  const fl=p(-25,70),fr=p(25,70),nl=p(-25,2.2),nr=p(25,2.2);
  s+=`<path d="M${f1(fl[0])} ${f1(fl[1])} L${f1(fr[0])} ${f1(fr[1])} L${f1(nr[0])} ${f1(nr[1])} L${f1(nl[0])} ${f1(nl[1])}Z" fill="${FELT}"/><rect x="0" y="${f1(Math.min(nl[1],1920))}" width="1080" height="400" fill="${FELT}"/>`;
  s+=`<rect x="${f1(fl[0]-20)}" y="${f1(fl[1]-16)}" width="${f1(fr[0]-fl[0]+40)}" height="10" fill="${RAIL}"/><rect x="${f1(fl[0]-10)}" y="${f1(fl[1]-7)}" width="${f1(fr[0]-fl[0]+20)}" height="7" fill="${FELTDK}"/>`;
  for(const g of [-1,1]){const a=p(25*g,70),b=p(25*g,2.4),c=p(25*g,70,1.6),d=p(25*g,2.4,1.6),e=p(31*g,70,1.6),f=p(31*g,2.4,1.6);
    s+=`<path d="M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])} L${f1(d[0])} ${f1(d[1])} L${f1(c[0])} ${f1(c[1])}Z" fill="${FELTDK}"/><path d="M${f1(c[0])} ${f1(c[1])} L${f1(d[0])} ${f1(d[1])} L${f1(f[0])} ${f1(f[1])} L${f1(e[0])} ${f1(e[1])}Z" fill="${RAIL}"/>`}
  const pk=p(-25,70);s+=`<ellipse cx="${f1(pk[0])}" cy="${f1(pk[1]-4)}" rx="18" ry="6" fill="#0d0d0d"/>`;
  s+=`<ellipse cx="540" cy="1100" rx="520" ry="300" fill="${LAMP}" opacity=".08"/>`;
  // motion: strike at 2.5, cue ball to ghost by 3.2, then the 8 heads for the right rail
  const T=2.5;let cd=6;if(u>T)cd=lerp(6,11.8,eOut(prog(u,T,.7)));
  let e8=[1.6,14];if(u>T+.7){const k=eOut(prog(u,T+.7,1.6));e8=k<.45?[lerp(1.6,20,k/.45),lerp(14,34,k/.45)]:[lerp(20,-20,(k-.45)/.55),lerp(34,58,(k-.45)/.55)]}
  const draw8=()=>{const q=p(e8[0],e8[1],1.125),r=1.125*400/e8[1];return ballR(q[0],q[1],r,8,u>T+.7?(u-T-.7)*9:0)};
  const drawCue=()=>{const q=p(0,cd,1.125),r=1.125*400/cd;return ballR(q[0],q[1],r,0)};
  s+=cd>e8[1]?drawCue()+draw8():draw8()+drawCue();
  // cue stick coming up from the bottom
  if(u<T+.15){const pull=prog(u,1.6,.6),th=prog(u,T-.12,.12);const td=4.8-eOut(pull)*1.2*(1-eInOut(th));const tip=p(0,td,1.125),butt=p(0,1.2,3.2);
    s+=`<g ${F}><path d="M${f1(tip[0]-6)} ${f1(tip[1])} L${f1(tip[0]+6)} ${f1(tip[1])} L${f1(butt[0]+60)} ${f1(butt[1])} L${f1(butt[0]-60)} ${f1(butt[1])}Z" fill="#e8d3a8"/><rect x="${f1(tip[0]-7)}" y="${f1(tip[1]-4)}" width="14" height="10" fill="#4a7fc1"/></g>`}
  s+=plate(430)+header()+headline(['ON THE 8.'],u,.15,140,440);
  s+=tag(["THE REGULAR'S",'SHOT.'],1015,1180,u-.9,{align:'right',out:u-3.0,rot:2}).svg;
  return s}
// overhead: the 8 banks off the rail
function sceneD2(u){const k=eOut(clamp(u/2.0)),o=along([OB,RAILP,POCK],.05+k*.75);
  let inner=ball(CBAFTER[0],CBAFTER[1],0)+ball(o[0],o[1],8);
  const seats=[[240,1180,90],[850,1150,-90],[855,700,-100],[230,820,80],[220,1400,70],[860,1420,-80],[250,620,100]];const who=[REG,EXTRA[1],EXTRA[2],EXTRA[3],EXTRA[0],{...EXTRA[2],top:'#7a2e2e'},{...EXTRA[1],top:'#2c6e6a'}];
  let ppl=topPerson(CB0[0]-dC[0]*470,CB0[1]-dC[1]*470,-12,NEW);seats.forEach((p,i)=>ppl+=topPerson(p[0],p[1],p[2],who[i]));
  const cam={z:.02+.04*u,x:0,y:0};
  return `<rect width="1080" height="1920" fill="${C.ground}"/>`+layer(.9,cam,tableTop(inner))+layer(1.1,cam,ppl)+header()+headline(['ON THE 8.'],u,-1,140,440)}
// POV 2: inside the pocket, the 8 rolls straight at the camera
function scenePOV2(u){const HZ=1010,p=persp(HZ,1.7,400);let s=`<rect width="1080" height="1920" fill="${C.wall}"/>`;
  s+=`<ellipse cx="540" cy="700" rx="640" ry="420" fill="${LAMP}" opacity=".18"/>`;
  s+=blurCrowd(HZ,u,[[180,1000,.95,1],[380,985,1.0,0],[540,990,.9,5],[720,985,1.0,2],[910,1000,.95,3]]);
  const fl=p(-25,90),fr=p(25,90);
  s+=`<rect x="0" y="${f1(HZ-8)}" width="1080" height="14" fill="${RAIL}"/><rect x="0" y="${f1(fl[1])}" width="1080" height="${f1(1920-fl[1])}" fill="${FELT}"/>`;
  s+=`<path d="M0 ${HZ+4} L1080 ${HZ+4} L1080 ${HZ+60} L0 ${HZ+60}Z" fill="#000" opacity=".12"/>`;
  // pocket jaws framing the bottom corners
  const k=clamp(u/1.9),d=lerp(34,1.0,1-Math.pow(1-k,1.6));
  const q=p(Math.sin(u*1.3)*.4,d,1.125),r=1.125*400/d;
  s+=ballR(q[0],q[1],r,8,(d-1.0)*.5);
  s+=`<g ${F}><path fill-rule="evenodd" d="M-20 -20 H1100 V1940 H-20Z M-60 1180 a600 820 0 1 0 1200 0 a600 820 0 1 0 -1200 0Z" fill="#17110d" opacity=".93"/></g>`;
  if(u>1.9)s+=`<rect width="1080" height="1920" fill="#0b0b0b" opacity="${clamp((u-1.9)/.08)}"/>`;
  if(u<1.9)s+=plate(430)+header()+headline(['ON THE 8.'],u,-1,140,440);
  return s}
// overhead celebration
function sceneD4(u){const jump=eOut(clamp(u/.25))*(1-eInOut(prog(u,1.8,.9))*.7);const sh=u<.5?(1-u/.5)*14:0;const cam={z:.05,x:Math.sin(u*47)*sh,y:Math.cos(u*39)*sh};
  const seats=[[240,1180,90],[850,1150,-90],[855,700,-100],[230,820,80],[220,1400,70],[860,1420,-80],[250,620,100]];const who=[REG,EXTRA[1],EXTRA[2],EXTRA[3],EXTRA[0],{...EXTRA[2],top:'#7a2e2e'},{...EXTRA[1],top:'#2c6e6a'}];
  let ppl=topPerson(CB0[0]-dC[0]*470,CB0[1]-dC[1]*470,-12,NEW,jump);seats.forEach((p,i)=>ppl+=topPerson(p[0],p[1],p[2],who[i],jump*(.8+.2*(i%2))));
  let s=`<rect width="1080" height="1920" fill="${C.ground}"/>`+layer(.9,cam,tableTop(ball(CBAFTER[0],CBAFTER[1],0)))+layer(1.1,cam,ppl);
  if(u<.35)s+=`<rect width="1080" height="1920" fill="#fff" opacity="${(.6*(1-u/.35)).toFixed(3)}"/>`;
  s+=headline(["THAT'S GAME."],u,.05,140,440);
  s+=tag(['THE WHOLE ROOM','SCREAMED.'],1020,640,u-.35,{align:'right',rot:2.5,size:48}).svg;
  return s}
function sceneE(u){const cam={z:.05*eInOut(clamp(u/4.6)),x:0,y:0};const up=eOut(prog(u,.3,.3))*(.7+.3*Math.sin(u*5));
  let s=`<rect width="1080" height="1920" fill="${C.ground}"/>`;
  s+=layer(.55,cam,roomWall(u+20));
  s+=layer(.8,cam,lampSide(540,880)+stand(300,1330,.95,{...REG,cue:true},u)+stand(780,1330,.95,EXTRA[1],u)+stand(540,1335,1.0,{...NEW,armsUp:up},u)+stand(660,1330,.92,{...EXTRA[3],armsUp:up*.6},u)+tableSide(540,1170,600));
  s+=headline(['MEET','THE CLOSER.'],u,.5,136,388);
  const [nx,ny]=toScreen(.8,cam,560,980);
  const tg=tag(['WALKED IN','AN HOUR AGO.'],1020,620,u-1.4,{align:'right',rot:2});
  s+=arrow(tg.box.x+30,tg.box.y+tg.box.h+6,nx+30,ny-20,eOut(prog(u,1.6,.3)),.3);s+=tg.svg;
  return s}
function sceneF(u){const cam={z:.06*eInOut(clamp(u/4.8)),x:0,y:0};
  let s=`<rect width="1080" height="1920" fill="${C.ground}"/>`;
  s+=layer(.55,cam,roomWall(u+40));
  s+=layer(.8,cam,lampSide(640,880)+stand(560,1335,.9,REG,u)+stand(720,1330,.98,{...NEW,cue:true,wave:eOut(prog(u,1.0,.3))},u)+tableSide(640,1170,560));
  s+=layer(1.15,cam,stand(860,1880,2.0,STR,u));
  s+=headline(['NEXT','WEDNESDAY.'],u,.5,128,388);
  const [rx,ry]=toScreen(.8,cam,800,1010);
  const tg=tag(["THE CLOSER'S","TURN TO WAVE."],60,830,u-1.4,{rot:-2});
  s+=arrow(tg.box.x+tg.box.w*.7,tg.box.y+tg.box.h+6,rx-10,ry+10,eOut(prog(u,1.6,.3)),-.3);s+=tg.svg;
  return s}
function sceneG(u){const cam={z:.04*eInOut(clamp(u/6)),x:0,y:0};
  let inner=`<path d="M468 786 L612 786 L540 910Z" fill="none" stroke="#e8d3a8" stroke-width="5" stroke-linejoin="round" opacity=".75"/>`+RACK.map(b=>ball(b.x,b.y,b.n)).join('')+ball(540,1300,0);
  let s=`<rect width="1080" height="1920" fill="${C.ground}"/>`;
  s+=`<g transform="translate(540 1080) scale(.8) translate(-540 -1020)">${layer(.9,cam,tableTop(inner))}</g>`;
  s+=headline(['COME ALONE.'],u,.5,136,420);
  if(u>.9)s+=`<text x="62" y="500" opacity="${clamp((u-.9)/.3)}" font-family="Oswald" font-weight="600" font-size="50" fill="${FELTDK}">LEAVE WITH A NICKNAME.</text>`;
  if(u>1.4){const o=clamp((u-1.4)/.3);s+=`<g opacity="${o}"><text x="62" y="566" font-family="Barlow" font-weight="600" font-size="28" letter-spacing="4" fill="${C.ink}">POOL NIGHT · WEDNESDAYS FROM 6 PM</text>
<text x="62" y="606" font-family="Barlow" font-weight="600" font-size="28" letter-spacing="4" fill="${C.muted}">WALK-INS WELCOME · NO SIGN-UP</text></g>`}
  s+=tag(['NOTHING TO WIN','BUT THE GAME.'],1020,1180,u-2.0,{align:'right',size:40,rot:2}).svg;
  return s}

const L='POOL NIGHT · WEDNESDAYS';
const SCENES=[{d:4.4,f:sceneA},{d:6.4,f:sceneB,label:L},{d:8.0,f:sceneC,label:L},{d:4.4,f:scenePOV1,label:'ONE LEFT'},{d:1.8,f:sceneD2,cut:1},{d:2.2,f:scenePOV2,cut:1},{d:3.0,f:sceneD4,cut:1},{d:4.6,f:sceneE,label:L},{d:4.8,f:sceneF,label:'ONE WEEK LATER'},{d:6.0,f:sceneG,label:L}];
let acc=0;for(const sc of SCENES){sc.t0=acc;acc+=sc.d}
const DURATION=acc;
(function(){const S=i=>SCENES[i].t0;
  cue(.05,'door');cue(.1,'wind');
  cue(S(1)+2.0,'click');cue(S(1)+2.25,'clack');cue(S(1)+2.365,'rail');cue(S(1)+3.35,'drop');
  cue(S(2)+1.6,'click');cue(S(2)+1.75,'break');for(const b of RUN)if(b.n!==8){if(b.drop>=2.9)cue(S(2)+b.drop-.05,'tap');cue(S(2)+b.drop+.18,'drop')}
  cue(S(3)+2.5,'click');cue(S(3)+3.2,'clack');cue(S(4)+.55,'rail');cue(S(5)+.2,'roll');cue(S(5)+1.9,'drop');cue(S(6),'roar');
  cue(S(7)+.3,'cheer');cue(S(8)+.05,'door');cue(S(8)+.1,'wind');
  for(let j=1;j<SCENES.length;j++)if(!SCENES[j].cut)cue(S(j),'whoosh');
  cue(S(9)+.3,'rack')})();
function frameSVG(t){clipN=0;let i=SCENES.length-1;for(let j=0;j<SCENES.length;j++)if(t<SCENES[j].t0+SCENES[j].d){i=j;break}
  const sc=SCENES[i];let s=sc.f(t-sc.t0);if(!/Pinyon/.test(s.slice(-2000)))s+=header();
  for(let j=1;j<SCENES.length;j++){const b=SCENES[j].t0;if(!SCENES[j].cut&&t>b-.5&&t<b+.5)s+=wipe(t-(b-.5),SCENES[j].label)}
  return s}
window.renderFrame=t=>{document.getElementById('stage').innerHTML=frameSVG(t)};
window.DURATION=DURATION;window.AUDIO=AUDIO;
window.ready=(async()=>{await Promise.all([document.fonts.load('600 40px Oswald'),document.fonts.load('700 40px Oswald'),document.fonts.load('600 40px Barlow'),document.fonts.load('40px Pinyon')]);
  const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const im=g.createImageData(540,960);const r=rng(42);
  for(let i=0;i<im.data.length;i+=4){const v=180+r()*75;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}g.putImageData(im,0,0);
  document.getElementById('grain').setAttribute('href',cv.toDataURL());window.renderFrame(0);return DURATION})();
