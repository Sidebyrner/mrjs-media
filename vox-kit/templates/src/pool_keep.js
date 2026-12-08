// ---------- Pool Night palette (proposed): paper ground, felt green hero, brass lamp ----------
C.ground='#ece6d9';const FELT='#2f7d4f',FELTDK='#1f5e3a',RAIL='#5a341c',LAMP='#e0b864';
const NEW={top:'#2f5a45',pants:'#2b3445',hair:'#3b2414',beanie:'#e0a32b',skin:'#d9a27c'};
const REG={top:'#9b2f2a',pants:'#3a3a3a',hair:'#a8a8a8',skin:'#f1c9a5'};
const STR={top:'#2f5d8a',pants:'#1f2a3a',hair:'#1e1611',hood:true,skin:'#8d5a3b'};
const EXTRA=[{top:'#6b5a8a',pants:'#3a3a3a',hair:'#1e1611',skin:'#5e3a26'},{top:'#c27c2e',pants:'#2b3445',hair:'#b08a4e',skin:'#f1c9a5'},{top:'#4a4a4a',pants:'#4a3b2c',hair:'#6b4423',skin:'#b97a56'},{top:'#2c6e6a',pants:'#1f2a3a',hair:'#2a2a2a',skin:'#d9a27c'}];
function wipe(k,label){const H2=2700,top=lerp(1990,-H2-70,eInOut(k)),cy=top+H2/2;
  return `<g ${FL}><path d="${tornRect(-40,top,1160,H2,77,16,40)}" fill="${FELTDK}"/></g>
<text x="540" y="${f1(cy+20)}" text-anchor="middle" font-family="Pinyon" font-size="170" fill="${LAMP}">Mr. J's</text>
<text x="540" y="${f1(cy+120)}" text-anchor="middle" font-family="Barlow" font-weight="600" font-size="30" letter-spacing="9" fill="${C.cream}">${label}</text>`}
const AUDIO=[];function cue(t,type){AUDIO.push([+t.toFixed(3),type])}

// ---------- standing person, back view, no face (local: feet at 0, head top ~ -330) ----------
function stand(x,feet,s,o,t=0){const sk=o.skin||'#d9a27c',slv=shade(o.top,-.18);let wave=o.wave||0,up=o.armsUp||0;
  const bob=up*-10;let arms='';
  // left arm (down, or up when cheering)
  const lA=up>0?[[-60,-245],[-96,-310+0*up],[-88,-385]]:[[-60,-245],[-74,-195],[-72,-150]];
  const L=up>0?lA.map((p,i)=>i?[lerp([-74,-195,-72,-150][0],p[0],up),p[1]]:p):lA;
  const la=up>0?[[-60,-245],[lerp(-74,-100,up),lerp(-195,-305,up)],[lerp(-72,-92,up),lerp(-150,-390,up)]]:lA;
  arms+=`<path d="M${la[0][0]} ${la[0][1]} L${f1(la[1][0])} ${f1(la[1][1])} L${f1(la[2][0])} ${f1(la[2][1])}" fill="none" stroke="${slv}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(la[2][0])}" cy="${f1(la[2][1])}" r="13" fill="${sk}"/>`;
  // right arm: wave, up, or down
  let ra;if(wave>0){const sw=Math.sin(t*9)*22*wave;ra=[[60,-245],[lerp(74,104,wave),lerp(-195,-300,wave)],[lerp(72,108,wave)+sw,lerp(-150,-385,wave)]]}
  else if(up>0)ra=[[60,-245],[lerp(74,100,up),lerp(-195,-305,up)],[lerp(72,92,up),lerp(-150,-390,up)]];
  else ra=[[60,-245],[74,-195],[72,-150]];
  arms+=`<path d="M${ra[0][0]} ${ra[0][1]} L${f1(ra[1][0])} ${f1(ra[1][1])} L${f1(ra[2][0])} ${f1(ra[2][1])}" fill="none" stroke="${slv}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(ra[2][0])}" cy="${f1(ra[2][1])}" r="13" fill="${sk}"/>`;
  const cueStick=o.cue?`<path d="M-100 -6 L-92 -400" stroke="#3b2416" stroke-width="9" stroke-linecap="round"/><path d="M-96 -200 L-92 -400" stroke="#e8d3a8" stroke-width="6" stroke-linecap="round"/>`:'';
  let head=`<circle cx="0" cy="-292" r="37" fill="${o.hair}"/>`;
  if(o.beanie)head+=`<path d="M-39 -292 Q-38 -338 0 -340 Q38 -338 39 -292 Z" fill="${o.beanie}"/><rect x="-40" y="-300" width="80" height="16" rx="6" fill="${shade(o.beanie,-.2)}"/><circle cx="0" cy="-342" r="9" fill="${o.beanie}"/>`;
  if(o.hood)head=`<path d="M-48 -250 Q-52 -330 0 -336 Q52 -330 48 -250Z" fill="${shade(o.top,-.12)}"/><circle cx="0" cy="-292" r="33" fill="${o.hair}"/><path d="M-40 -252 Q0 -236 40 -252" stroke="${shade(o.top,-.25)}" stroke-width="10" fill="none"/>`;
  return `<g transform="translate(${f1(x)} ${f1(feet+bob)}) scale(${s})"><g ${F}>
<rect x="-30" y="-150" width="25" height="148" rx="9" fill="${o.pants}"/><rect x="5" y="-150" width="25" height="148" rx="9" fill="${o.pants}"/>
<ellipse cx="-18" cy="0" rx="22" ry="9" fill="#1a1a1a"/><ellipse cx="18" cy="0" rx="22" ry="9" fill="#1a1a1a"/>
${cueStick}<path d="M-64 -255 Q-70 -200 -54 -138 L54 -138 Q70 -200 64 -255 Q0 -270 -64 -255Z" fill="${o.top}"/>
<rect x="-12" y="-272" width="24" height="24" fill="${shade(sk,-.12)}"/>${arms}${head}</g></g>`}

// ---------- side-view room: wall, clock, TVs, pool table, lamp ----------
function clock(cx,cy,h,m){const ha=(h%12+m/60)/12*6.283-1.5708,ma=m/60*6.283-1.5708;
  return `<g ${F}><circle cx="${cx}" cy="${cy}" r="48" fill="${C.cream}"/></g><circle cx="${cx}" cy="${cy}" r="42" fill="none" stroke="#1a1a1a" stroke-width="3"/>
${[...Array(12).keys()].map(i=>{const a=i/12*6.283;return `<rect x="${f1(cx+Math.cos(a)*36-2)}" y="${f1(cy+Math.sin(a)*36-2)}" width="4" height="4" fill="#1a1a1a"/>`}).join('')}
<path d="M${cx} ${cy} L${f1(cx+Math.cos(ha)*22)} ${f1(cy+Math.sin(ha)*22)}" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
<path d="M${cx} ${cy} L${f1(cx+Math.cos(ma)*34)} ${f1(cy+Math.sin(ma)*34)}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`}
function roomWall(u){return `<g ${FL}><rect x="-200" y="600" width="1480" height="740" fill="${C.wall}"/></g><rect x="-200" y="600" width="1480" height="10" fill="${C.brass}"/>
<g ${FL}><rect x="-200" y="1330" width="1480" height="800" fill="${C.floor}"/></g>
${tv(100,650,270,148,(x,y,w,h)=>court(x,y,w,h,u,4,false))}${tv(710,650,270,148,(x,y,w,h)=>rink(x,y,w,h,u,2))}${clock(540,724,6,2)}`}
function tableSide(cx,top,len){const x0=cx-len/2;return `<g ${F}><path d="M${x0+20} ${top} L${x0+len-20} ${top} L${x0+len} ${top+22} L${x0} ${top+22}Z" fill="${FELT}"/>
<rect x="${x0-8}" y="${top+20}" width="${len+16}" height="26" rx="6" fill="${RAIL}"/><rect x="${x0+14}" y="${top+46}" width="${len-28}" height="58" fill="#4a2c18"/>
<rect x="${x0+30}" y="${top+100}" width="30" height="${1330-top-100}" fill="#3e2414"/><rect x="${x0+len-60}" y="${top+100}" width="30" height="${1330-top-100}" fill="#3e2414"/>
<rect x="${cx-40}" y="${top+60}" width="80" height="26" rx="4" fill="#8a8f94"/><rect x="${cx-26}" y="${top+66}" width="52" height="8" fill="#2a2a2a"/></g>`}
function lampSide(cx,y,glow=1){let sh='';for(const dx of [-150,0,150])sh+=`<path d="M${cx+dx-48} ${y+62} L${cx+dx+48} ${y+62} L${cx+dx+26} ${y+22} L${cx+dx-26} ${y+22}Z" fill="${FELTDK}"/><rect x="${cx+dx-50}" y="${y+60}" width="100" height="6" fill="${LAMP}"/>`;
  let bulbs='';for(const dx of [-150,0,150])bulbs+=`<ellipse cx="${cx+dx}" cy="${y+68}" rx="18" ry="7" fill="#fff6d0"/>`;
  return `<path d="M${cx-180} 610 L${cx-180} ${y} M${cx+180} 610 L${cx+180} ${y}" stroke="#1a1a1a" stroke-width="4"/>
<path d="M${cx-230} ${y+66} L${cx+230} ${y+66} L${cx+290} ${y+290} L${cx-290} ${y+290}Z" fill="${LAMP}" opacity="${(.13*glow).toFixed(3)}"/>
<g ${F}><rect x="${cx-220}" y="${y}" width="440" height="24" rx="6" fill="${RAIL}"/><rect x="${cx-220}" y="${y+18}" width="440" height="6" fill="${LAMP}"/>${sh}</g>${bulbs}`}
// ---------- overhead table ----------
const TB={x0:330,y0:600,x1:750,y1:1440},BR=11;
const POCKETS=[[330,600],[750,600],[330,1020],[750,1020],[330,1440],[750,1440]];
const BC={1:'#e3b21c',2:'#1f4596',3:'#c8261b',4:'#5b2a86',5:'#e0701e',6:'#0f4528',7:'#7a1e1e',8:'#151413'};
function ball(x,y,n,s=1,op=1){if(s<=0.02)return'';const r=BR*s;let b;
  if(n===0)b=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#f6f3ea"/>`;
  else if(n<=8)b=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${BC[n]}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.45)}" fill="#f6f3ea"/>${n===8?`<text x="${f1(x)}" y="${f1(y+r*.32)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${f1(r*.85)}" fill="#151413">8</text>`:''}`;
  else b=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#f6f3ea"/><rect x="${f1(x-r)}" y="${f1(y-r*.5)}" width="${f1(2*r)}" height="${f1(r)}" fill="${BC[n-8]}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="#f6f3ea" stroke-width="${f1(r*.22)}"/>`;
  return `<g opacity="${op}" filter="url(#ballsh)">${b}<circle cx="${f1(x-r*.35)}" cy="${f1(y-r*.4)}" r="${f1(r*.22)}" fill="#fff" opacity=".7"/></g>`}
function tableTop(inner){let d='';for(const [px,py] of [[440,583],[540,583],[640,583],[440,1457],[540,1457],[640,1457],[313,760],[313,880],[313,1160],[313,1280],[767,760],[767,880],[767,1160],[767,1280]])d+=`<circle cx="${px}" cy="${py}" r="4" fill="${C.cream}"/>`;
  return `<g ${F}><rect x="294" y="564" width="492" height="912" rx="22" fill="${RAIL}"/></g>
<rect x="${TB.x0-10}" y="${TB.y0-10}" width="440" height="860" fill="${FELTDK}"/><rect x="${TB.x0}" y="${TB.y0}" width="420" height="840" fill="${FELT}"/>
<circle cx="540" cy="1230" r="3" fill="#fff" opacity=".5"/><rect x="${TB.x0}" y="1230" width="420" height="1.5" fill="#fff" opacity=".15"/>
${POCKETS.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="21" fill="#0d0d0d"/>`).join('')}${d}
<ellipse cx="540" cy="1020" rx="260" ry="470" fill="${LAMP}" opacity=".07"/>${inner}`}
function topPerson(x,y,ang,o,jump=0){const s=1.25+.16*jump,sk=o.skin||'#d9a27c',slv=shade(o.top,-.18);
  const head=o.beanie?`<circle r="22" fill="${o.beanie}"/><circle r="13" fill="${shade(o.beanie,-.15)}"/><circle r="6" fill="${o.beanie}"/>`:o.hood?`<circle r="24" fill="${shade(o.top,-.12)}"/><circle r="15" fill="${o.hair}"/>`:`<circle r="21" fill="${o.hair}"/>`;
  const armY=-8-jump*30;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${ang}) scale(${s.toFixed(3)})"><g ${F}>
<ellipse cx="-46" cy="${f1(armY)}" rx="13" ry="${f1(26+jump*14)}" fill="${slv}"/><ellipse cx="46" cy="${f1(armY)}" rx="13" ry="${f1(26+jump*14)}" fill="${slv}"/>
${jump>.05?`<circle cx="-46" cy="${f1(armY-30-jump*10)}" r="11" fill="${sk}"/><circle cx="46" cy="${f1(armY-30-jump*10)}" r="11" fill="${sk}"/>`:''}
<ellipse cx="0" cy="4" rx="52" ry="25" fill="${o.top}"/>${head}</g></g>`}
function stick(cx,cy,dx,dy,gap){const tx=cx-dx*(BR+gap),ty=cy-dy*(BR+gap),bx=tx-dx*560,by=ty-dy*560,mx=tx-dx*280,my=ty-dy*280;
  return `<g ${F}><path d="M${f1(tx)} ${f1(ty)} L${f1(bx)} ${f1(by)}" stroke="#3b2416" stroke-width="13" stroke-linecap="round"/><path d="M${f1(tx)} ${f1(ty)} L${f1(mx)} ${f1(my)}" stroke="#e8d3a8" stroke-width="8" stroke-linecap="round"/><circle cx="${f1(tx)}" cy="${f1(ty)}" r="4.5" fill="#4a7fc1"/></g>`}
const lenP=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
function along(pts,s){let tot=0;for(let i=1;i<pts.length;i++)tot+=lenP(pts[i-1],pts[i]);let d=s*tot;for(let i=1;i<pts.length;i++){const L=lenP(pts[i-1],pts[i]);if(d<=L||i===pts.length-1){const k=L?clamp(d/L):1;return [lerp(pts[i-1][0],pts[i][0],k),lerp(pts[i-1][1],pts[i][1],k)]}d-=L}}
function partial(pts,k){let tot=0;for(let i=1;i<pts.length;i++)tot+=lenP(pts[i-1],pts[i]);let d=k*tot,out=[pts[0]];for(let i=1;i<pts.length;i++){const L=lenP(pts[i-1],pts[i]);if(d>=L){out.push(pts[i]);d-=L}else{out.push([lerp(pts[i-1][0],pts[i][0],d/L),lerp(pts[i-1][1],pts[i][1],d/L)]);break}}return out}
function plan(pts,k,op=1){if(k<=0||op<=0)return'';const q=partial(pts,k);let s=`<path d="M${q.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}" fill="none" stroke="${C.red}" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/>`;
  if(k>=1){const a=pts[pts.length-2],b=pts[pts.length-1],ang=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const g of [-1,1]){const t=ang+Math.PI+g*.5;s+=`<path d="M${f1(b[0])} ${f1(b[1])} L${f1(b[0]+Math.cos(t)*26)} ${f1(b[1]+Math.sin(t)*26)}" ${MK}/>`}}
  return `<g opacity="${op}">${s}</g>`}

// bank-shot geometry (same shot in B and D)
const CB0=[540,1300],OB=[640,900],RAILP=[739,842],POCK=[338,608],LIP=[347,619];
const dO=(()=>{const v=[RAILP[0]-OB[0],RAILP[1]-OB[1]],L=Math.hypot(...v);return [v[0]/L,v[1]/L]})();
const GHOST=[OB[0]-dO[0]*22,OB[1]-dO[1]*22];
const dC=(()=>{const v=[GHOST[0]-CB0[0],GHOST[1]-CB0[1]],L=Math.hypot(...v);return [v[0]/L,v[1]/L]})();
const CBAFTER=[GHOST[0]-dO[1]*-1*0-.504*70,GHOST[1]-.864*70];
// shot state at local time u: {cue:[x,y], obj:[x,y], objScale, stickGap}
function shot(u,T,end,hang){const st={};
  const pull=prog(u,T-.75,.5),thrust=prog(u,T-.12,.12);st.gap=10+eOut(pull)*70*(1-eInOut(thrust));
  if(u>=T)st.gap=-1;
  st.cue=u<T?CB0:u<T+.25?along([CB0,GHOST],eOut(prog(u,T,.25))*0+prog(u,T,.25)):along([GHOST,CBAFTER],eOut(prog(u,T+.25,.55)));
  const C0=T+.25,dur=end==='lip'?1.3:1.1;const k=prog(u,C0,dur);
  const sObj=end==='lip'?1-Math.pow(1-k,3):1-Math.pow(1-k,2);
  st.obj=along([OB,RAILP,end==='lip'?LIP:POCK],sObj);st.objS=1;
  const arrive=C0+dur;
  if(end==='lip'){if(u>arrive&&u<hang){st.obj=[LIP[0]+Math.sin(u*31)*1.2,LIP[1]+Math.cos(u*27)*1.2]}
    if(u>=hang){const d=prog(u,hang,.22);st.obj=[lerp(LIP[0],330,d),lerp(LIP[1],600,d)];st.objS=1-d*.85}}
  else if(u>=arrive){const d=prog(u,arrive,.2);st.obj=[lerp(POCK[0],330,d),lerp(POCK[1],600,d)];st.objS=1-d*.85}
  st.arrive=arrive;return st}

