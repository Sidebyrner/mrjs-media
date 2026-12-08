
// ---------- core ----------
const C={ground:'#e6e6e3',ink:'#151413',red:'#c8261b',blue:'#1f4596',cream:'#f7f2e8',muted:'#5a554d',
  brass:'#e0b864',amber:'#e09a2b',wall:'#3a332e',wood:'#9a6236',woodDk:'#5a341c',floor:'#2e2925'};
const SKIN=['#f1c9a5','#d9a27c','#b97a56','#8d5a3b','#5e3a26'];
const TOPS=['#2f5d8a','#7a2e2e','#3d6b4a','#6b5a8a','#c27c2e','#4a4a4a','#2c6e6a','#8a6d3b'];
const HAIR=['#1e1611','#3b2414','#6b4423','#b08a4e','#2a2a2a','#8c8c8c'];
const PANTS=['#2b3445','#3a3a3a','#4a3b2c','#1f2a3a'];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,k)=>a+(b-a)*k;
const eOut=k=>1-Math.pow(1-k,3);
const eInOut=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const eBack=k=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const prog=(u,a,d)=>clamp((u-a)/d);
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h};
const F='filter="url(#cut)"', FL='filter="url(#cutlite)"';
const MK='fill="none" stroke="#c8261b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';
const mctx=document.createElement('canvas').getContext('2d');
const tw=(t,f)=>{mctx.font=f;return mctx.measureText(t).width};
const f1=n=>n.toFixed(1);

function tornRect(x,y,w,h,seed,j=5,step=24){const r=rng(seed);const p=[];
  for(let i=0;i<w;i+=step)p.push([x+i,y+(r()-.5)*j*2]);
  for(let i=0;i<h;i+=step)p.push([x+w+(r()-.5)*j*2,y+i]);
  for(let i=0;i<w;i+=step)p.push([x+w-i,y+h+(r()-.5)*j*2]);
  for(let i=0;i<h;i+=step)p.push([x+(r()-.5)*j*2,y+h-i]);
  return 'M'+p.map(q=>f1(q[0])+' '+f1(q[1])).join('L')+'Z'}

// camera layer with parallax
function layer(p,cam,inner){const s=1+cam.z*p;return `<g transform="translate(${f1(540+cam.x*p)} ${f1(960+cam.y*p)}) scale(${s.toFixed(4)}) translate(-540 -960)">${inner}</g>`}
function toScreen(p,cam,x,y){const s=1+cam.z*p;return [540+cam.x*p+(x-540)*s,960+cam.y*p+(y-960)*s]}

// ---------- marker notes ----------
function draw(d,k){return k<=0?'':`<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-k).toFixed(4)}" ${MK}/>`}
function underline(x0,x1,y,k,seed){const r=rng(seed);let d=`M${x0} ${y+3}`;const n=6;for(let i=1;i<=n;i++){const x=lerp(x0,x1,i/n);d+=` Q${f1(x-(x1-x0)/n/2)} ${f1(y+(r()-.5)*10)} ${f1(x)} ${f1(y+(r()-.5)*6)}`}return draw(d,k)}
function scribble(cx,cy,rx,ry,k,seed,op=1){if(k<=0||op<=0)return'';const r=rng(seed);const pts=[];const n=60;for(let i=0;i<=n;i++){const a=-2.3+i/n*Math.PI*2*1.13;const w=1+(r()-.5)*.03+i/n*.07;pts.push(f1(cx+Math.cos(a)*rx*w)+' '+f1(cy+Math.sin(a)*ry*w))}return `<g opacity="${op}">${draw('M'+pts.join('L'),k)}</g>`}
function arrow(sx,sy,ex,ey,k,bend=.22,op=1){if(k<=0||op<=0)return'';const mx=(sx+ex)/2,my=(sy+ey)/2,dx=ex-sx,dy=ey-sy;const cx=mx-dy*bend,cy=my+dx*bend;
  let s=draw(`M${f1(sx)} ${f1(sy)} Q${f1(cx)} ${f1(cy)} ${f1(ex)} ${f1(ey)}`,k);
  if(k>=1){const ang=Math.atan2(ey-cy,ex-cx);for(const g of [-1,1]){const a=ang+Math.PI+g*.5;s+=`<path d="M${f1(ex)} ${f1(ey)} L${f1(ex+Math.cos(a)*30)} ${f1(ey+Math.sin(a)*30)}" ${MK}/>`}}
  return `<g opacity="${op}">${s}</g>`}
// torn cream tag; returns {svg,box}
function tag(lines,x,y,u,o={}){const size=o.size||46,pad=24,lh=size*1.16;
  const w=Math.max(...lines.map(s=>tw(s,`600 ${size}px Oswald`)))+pad*2,h=lines.length*lh+pad*1.1;
  if(o.align==='right')x-=w;
  const box={x,y,w,h};const a=clamp(u/.35);if(a<=0)return{svg:'',box};
  let op=clamp(a*3);if(o.out!=null&&o.out>0)op*=lerp(1,o.dim||0,clamp(o.out/.35));
  if(op<=0.001)return{svg:'',box};
  const s=lerp(.55,1,eBack(a)),cx=x+w/2,cy=y+h/2;
  let t='';lines.forEach((ln,i)=>{t+=`<text x="${f1(x+pad)}" y="${f1(y+pad*.55+lh*(i+1)-size*.2)}" font-family="Oswald" font-weight="600" font-size="${size}" fill="${C.ink}" letter-spacing=".5">${ln}</text>`});
  return{box,svg:`<g opacity="${op.toFixed(3)}" transform="translate(${f1(cx)} ${f1(cy)}) rotate(${o.rot||-1.5}) scale(${s.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})"><g ${F}><path d="${tornRect(x,y,w,h,hash(lines.join()),4,22)}" fill="${C.cream}"/></g>${t}</g>`}}
function headline(lines,u,t0,size,y0,color=C.ink){let s='';lines.forEach((ln,i)=>{const k=prog(u,t0+i*.18,.28);if(k<=0)return;const sc=lerp(1.45,1,eOut(k)),y=y0+i*size*1.02;
  s+=`<text x="60" y="${y}" transform="translate(60 ${y}) scale(${sc.toFixed(4)}) translate(-60 ${-y})" opacity="${clamp(k*2)}" font-family="Oswald" font-weight="700" font-size="${size}" fill="${color}">${ln}</text>`});return s}
function header(){return `<text x="60" y="196" font-family="Pinyon" font-size="84" fill="${C.ink}">Mr. J's</text>
<text x="1020" y="150" text-anchor="end" font-family="Barlow" font-weight="600" font-size="22" letter-spacing="5" fill="${C.muted}">2859 COOLIDGE HWY</text>
<text x="1020" y="184" text-anchor="end" font-family="Barlow" font-weight="600" font-size="22" letter-spacing="5" fill="${C.muted}">BERKLEY, MI · 21+</text>`}

// ---------- TV screens (generic, no team or league marks) ----------
function dots(x,y,w,h,t,cA,cB,seed,n=5,r=.05,box=[.12,.15,.76,.65]){const R=rng(seed);let s='';for(let i=0;i<n*2;i++){const bx=x+w*(box[0]+box[2]*R()),by=y+h*(box[1]+box[3]*R()),ph=R()*6.28,sp=.6+R()*.9;
  s+=`<circle cx="${f1(bx+Math.sin(t*sp+ph)*w*.06)}" cy="${f1(by+Math.cos(t*sp*.8+ph)*h*.05)}" r="${f1(h*r)}" fill="${i<n?cA:cB}" stroke="#fff" stroke-width="${f1(h*.01)}"/>`}return s}
function rink(x,y,w,h,t,seed){const lw=w*.012;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eef4f8"/>
<rect x="${f1(x+w/2-lw/2)}" y="${y}" width="${f1(lw)}" height="${h}" fill="#c8322a"/>
<rect x="${f1(x+w*.33)}" y="${y}" width="${f1(lw)}" height="${h}" fill="#2b54a6"/><rect x="${f1(x+w*.67)}" y="${y}" width="${f1(lw)}" height="${h}" fill="#2b54a6"/>
<circle cx="${f1(x+w/2)}" cy="${f1(y+h/2)}" r="${f1(h*.17)}" fill="none" stroke="#2b54a6" stroke-width="${f1(w*.005)}"/>
${[[.15,.3],[.15,.7],[.85,.3],[.85,.7]].map(p=>`<circle cx="${f1(x+w*p[0])}" cy="${f1(y+h*p[1])}" r="${f1(h*.11)}" fill="none" stroke="#c8322a" stroke-width="${f1(w*.004)}"/>`).join('')}
<rect x="${f1(x+w*.04)}" y="${f1(y+h*.38)}" width="${f1(w*.02)}" height="${f1(h*.24)}" fill="#c8322a" opacity=".6"/><rect x="${f1(x+w*.94)}" y="${f1(y+h*.38)}" width="${f1(w*.02)}" height="${f1(h*.24)}" fill="#c8322a" opacity=".6"/>
${dots(x,y,w,h,t,'#b8322a','#1f3f7a',seed,5,.045)}
<circle cx="${f1(x+w*(.5+.3*Math.sin(t*1.3+seed)))}" cy="${f1(y+h*(.5+.22*Math.sin(t*2.1)))}" r="${f1(h*.02)}" fill="#111"/>`}
function court(x,y,w,h,t,seed,college){const fl=college?'#e4bd7e':'#d39a5a',pt=college?'#3f6db3':'#8e2b22',lw=f1(w*.005);let pl='';for(let i=1;i<10;i++)pl+=`<rect x="${x}" y="${f1(y+h*i/10)}" width="${w}" height="1.5" fill="#000" opacity=".06"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fl}"/>${pl}
<rect x="${f1(x+w*.03)}" y="${f1(y+h*.06)}" width="${f1(w*.94)}" height="${f1(h*.88)}" fill="none" stroke="#fff" stroke-width="${lw}"/>
<rect x="${f1(x+w/2-1)}" y="${f1(y+h*.06)}" width="2.5" height="${f1(h*.88)}" fill="#fff"/>
<circle cx="${f1(x+w/2)}" cy="${f1(y+h/2)}" r="${f1(h*.15)}" fill="${pt}" fill-opacity=".5" stroke="#fff" stroke-width="${lw}"/>
<rect x="${f1(x+w*.03)}" y="${f1(y+h*.34)}" width="${f1(w*.17)}" height="${f1(h*.32)}" fill="${pt}" stroke="#fff" stroke-width="${lw}"/>
<rect x="${f1(x+w*.8)}" y="${f1(y+h*.34)}" width="${f1(w*.17)}" height="${f1(h*.32)}" fill="${pt}" stroke="#fff" stroke-width="${lw}"/>
<path d="M${f1(x+w*.03)} ${f1(y+h*.1)} Q${f1(x+w*.42)} ${f1(y+h/2)} ${f1(x+w*.03)} ${f1(y+h*.9)}" fill="none" stroke="#fff" stroke-width="${lw}"/>
<path d="M${f1(x+w*.97)} ${f1(y+h*.1)} Q${f1(x+w*.58)} ${f1(y+h/2)} ${f1(x+w*.97)} ${f1(y+h*.9)}" fill="none" stroke="#fff" stroke-width="${lw}"/>
${dots(x,y,w,h,t,college?'#f2f2f2':'#f2f2f2',college?'#1d1d1d':'#2d4f7a',seed,5,.042)}
<circle cx="${f1(x+w*(.5+.28*Math.sin(t*.9+seed)))}" cy="${f1(y+h*(.45+.12*Math.abs(Math.sin(t*6))))}" r="${f1(h*.026)}" fill="#e06a1b" stroke="#000" stroke-width="1"/>`}
function field(x,y,w,h,t,td){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3c8d3f"/>`;for(let i=0;i<12;i+=2)s+=`<rect x="${f1(x+w*i/12)}" y="${y}" width="${f1(w/12)}" height="${h}" fill="#357f38"/>`;
  s+=`<rect x="${x}" y="${y}" width="${f1(w/12)}" height="${h}" fill="#2b6a2e"/><rect x="${f1(x+w*11/12)}" y="${y}" width="${f1(w/12)}" height="${h}" fill="#2b6a2e"/>`;
  for(let i=1;i<12;i++)s+=`<rect x="${f1(x+w*i/12-1)}" y="${y}" width="2.5" height="${h}" fill="#fff" opacity=".85"/>`;
  for(let i=1;i<60;i++){if(i%5)s+=`<rect x="${f1(x+w*i/60)}" y="${f1(y+h*.38)}" width="1.5" height="${f1(h*.03)}" fill="#fff" opacity=".7"/><rect x="${f1(x+w*i/60)}" y="${f1(y+h*.6)}" width="1.5" height="${f1(h*.03)}" fill="#fff" opacity=".7"/>`}
  const los=x+w*(.62+.03*Math.sin(t*.4));const R=rng(11);
  for(let i=0;i<7;i++){const py=y+h*(.22+i*.09);s+=`<circle cx="${f1(los-w*.03+Math.sin(t*3+i)*2)}" cy="${f1(py)}" r="${f1(h*.03)}" fill="#f0f0f0" stroke="#222" stroke-width="1.5"/>`;
    s+=`<circle cx="${f1(los+w*.03+Math.sin(t*3+i+1)*2)}" cy="${f1(py+h*.02)}" r="${f1(h*.03)}" fill="#d23b2f" stroke="#fff" stroke-width="1.5"/>`}
  s+=`<ellipse cx="${f1(los)}" cy="${f1(y+h*.5)}" rx="${f1(h*.025)}" ry="${f1(h*.016)}" fill="#6b3a1e"/>`;
  if(td>0){const k=eBack(clamp(td/.3)),bh=h*.24,cy=y+h*.5;s+=`<g transform="translate(${f1(x+w/2)} ${f1(cy)}) scale(${k.toFixed(3)}) translate(${f1(-(x+w/2))} ${f1(-cy)})"><rect x="${x}" y="${f1(cy-bh/2)}" width="${w}" height="${f1(bh)}" fill="${C.cream}"/>
  <text x="${f1(x+w/2)}" y="${f1(cy+bh*.3)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${f1(bh*.78)}" fill="${C.red}" letter-spacing="4">TOUCHDOWN</text></g>`}
  return s}
function scrOff(x,y,w,h){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c1c1e"/>`}
function scrStatic(x,y,w,h,t){const r=rng(Math.floor(t*30)*7+3);let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#6a6a6a"/>`;for(let i=0;i<16;i++)s+=`<rect x="${x}" y="${f1(y+r()*h)}" width="${w}" height="${f1(2+r()*h*.07)}" fill="${r()>.5?'#e6e6e6':'#222'}" opacity=".75"/>`;return s}
function lowerThird(x,y,w,h,txt,pos='bottom'){const fh=h*.13,size=fh*.64,bw=tw(txt,`600 ${size}px Oswald`)+fh*1.1,by=pos==='bottom'?y+h-fh-h*.06:y+h*.06,bx=x+w*.04;
  return `<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(bw)}" height="${f1(fh)}" fill="${C.cream}"/><rect x="${f1(bx)}" y="${f1(by)}" width="${f1(fh*.28)}" height="${f1(fh)}" fill="${C.red}"/>
<text x="${f1(bx+fh*.5)}" y="${f1(by+fh*.74)}" font-family="Oswald" font-weight="600" font-size="${f1(size)}" fill="${C.ink}">${txt}</text>`}
let clipN=0;
function tv(x,y,w,h,screen){const b=Math.max(7,w*.025),id='c'+(clipN++);const ix=x+b,iy=y+b,iw=w-2*b,ih=h-2*b;
  return `<rect x="${f1(x+w*.3)}" y="${f1(y-40)}" width="10" height="44" fill="#1a1a1a"/><rect x="${f1(x+w*.7-10)}" y="${f1(y-40)}" width="10" height="44" fill="#1a1a1a"/>
<g ${F}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#111"/></g>
<clipPath id="${id}"><rect x="${f1(ix)}" y="${f1(iy)}" width="${f1(iw)}" height="${f1(ih)}"/></clipPath>
<g clip-path="url(#${id})">${screen(ix,iy,iw,ih)}</g>
<path d="M${f1(ix)} ${f1(iy)} L${f1(ix+iw*.32)} ${f1(iy)} L${f1(ix)} ${f1(iy+ih*.55)}Z" fill="#fff" opacity=".07"/>`}

// ---------- bar set (7 px per inch: bar top 1150, seat 1234, footrail 1366, floor 1444) ----------
function wall(y0=560){return `<g ${FL}><rect x="-200" y="${y0}" width="1480" height="${1160-y0}" fill="${C.wall}"/></g><rect x="-200" y="${y0}" width="1480" height="10" fill="${C.brass}"/>`}
function wallFull(y0){return `<g ${FL}><rect x="-200" y="${y0}" width="1480" height="${2200-y0}" fill="${C.wall}"/></g><rect x="-200" y="${y0}" width="1480" height="10" fill="${C.brass}"/>`}
function backbar(){let s='';for(const sy of [985,1078]){s+=`<rect x="30" y="${sy}" width="1020" height="12" fill="${C.brass}"/>`;const R=rng(sy);let bx=50,g='';
  while(bx<1010){const bw=26+R()*14,bh=56+R()*40,col=pick(R,['#e09a2b','#3d6b4a','#c9d6d0','#7a2e2e','#a8611c']);
    g+=`<rect x="${f1(bx)}" y="${f1(sy-bh)}" width="${f1(bw)}" height="${f1(bh)}" rx="4" fill="${col}"/><rect x="${f1(bx+bw/2-5)}" y="${f1(sy-bh-22)}" width="10" height="24" fill="${col}"/><rect x="${f1(bx+bw/2-6)}" y="${f1(sy-bh-28)}" width="12" height="8" fill="#222"/>`;bx+=bw+10+R()*16}
  s+=`<g ${F}>${g}</g>`}return s}
function counter(){let p='';for(let x=-60;x<1200;x+=180)p+=`<rect x="${x}" y="1186" width="6" height="170" fill="#000" opacity=".18"/>`;
  return `<g ${FL}><rect x="-200" y="1450" width="1480" height="700" fill="${C.floor}"/></g>
<g ${FL}><rect x="-200" y="1174" width="1480" height="276" fill="${C.woodDk}"/></g>${p}
<g ${F}><rect x="-200" y="1144" width="1480" height="32" rx="6" fill="${C.wood}"/></g>
<g ${F}><rect x="-200" y="1360" width="1480" height="12" rx="6" fill="${C.brass}"/></g>`}
function stool(x){return `<g ${F}><rect x="${x-7}" y="1240" width="14" height="196" fill="#2b2b2b"/><ellipse cx="${x}" cy="1366" rx="34" ry="7" fill="none" stroke="#2b2b2b" stroke-width="6"/><ellipse cx="${x}" cy="1440" rx="46" ry="9" fill="#2b2b2b"/><rect x="${x-58}" y="1228" width="116" height="18" rx="6" fill="#7a1712"/><ellipse cx="${x}" cy="1229" rx="58" ry="12" fill="${C.red}"/></g>`}
function customer(x,seed,t,cheer=0){const R=rng(seed);const top=pick(R,TOPS),skin=pick(R,SKIN),hair=pick(R,HAIR),pants=pick(R,PANTS),slv=shade(top,-.18);
  const bob=Math.sin(t*1.7+seed)*2.5-cheer*14,sh=1029+bob;
  const legs=`<g ${F}><rect x="${x-32}" y="1236" width="24" height="128" rx="8" fill="${pants}"/><rect x="${x+8}" y="1236" width="24" height="128" rx="8" fill="${pants}"/><ellipse cx="${x-20}" cy="1366" rx="20" ry="9" fill="#1a1a1a"/><ellipse cx="${x+20}" cy="1366" rx="20" ry="9" fill="#1a1a1a"/></g>`;
  let arms='';for(const g of [-1,1]){const shx=x+g*70,ey=lerp(1118,sh-55,cheer),ex=x+g*lerp(98,112,cheer),hx=x+g*lerp(92,96,cheer),hy=lerp(1150,sh-150,cheer);
    arms+=`<path d="M${shx} ${f1(sh+14)} L${f1(ex)} ${f1(ey)}" stroke="${slv}" stroke-width="34" stroke-linecap="round"/>`;
    if(cheer>.05)arms+=`<path d="M${f1(ex)} ${f1(ey)} L${f1(hx)} ${f1(hy)}" stroke="${skin}" stroke-width="24" stroke-linecap="round"/><circle cx="${f1(hx)}" cy="${f1(hy)}" r="15" fill="${skin}"/>`}
  const torso=`<g ${F}>${cheer>.05?'':arms}<rect x="${x-62}" y="1192" width="124" height="48" rx="14" fill="${pants}"/>
<path d="M${x-76} ${f1(sh)} Q${x-84} ${f1(sh+95)} ${x-62} 1206 L${x+62} 1206 Q${x+84} ${f1(sh+95)} ${x+76} ${f1(sh)} Q${x} ${f1(sh-16)} ${x-76} ${f1(sh)}Z" fill="${top}"/>
${cheer>.05?arms:''}<rect x="${x-14}" y="${f1(sh-40)}" width="28" height="44" fill="${shade(skin,-.12)}"/>
<ellipse cx="${x-39}" cy="${f1(sh-50)}" rx="8" ry="12" fill="${skin}"/><ellipse cx="${x+39}" cy="${f1(sh-50)}" rx="8" ry="12" fill="${skin}"/>
<circle cx="${x}" cy="${f1(sh-54)}" r="40" fill="${hair}"/></g>`;
  return legs+stool(x)+torso}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.round(clamp(k<0?v*(1+k):v+(255-v)*k,0,255));return '#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
function bartender(cx,t,pose,click=0){const sk='#b97a56';let arm='';
  if(pose==='remote'){const jerk=Math.sin(clamp(click)*Math.PI)*8;const ex=cx-150,ey=850-jerk,hx=cx-178,hy=770-jerk*1.5;
    arm=`<path d="M${cx-74} 925 L${ex} ${f1(ey)}" stroke="#1a1a1a" stroke-width="40" stroke-linecap="round"/><path d="M${ex} ${f1(ey)} L${hx} ${f1(hy)}" stroke="${sk}" stroke-width="28" stroke-linecap="round"/>
<g transform="rotate(-28 ${hx} ${f1(hy)})"><rect x="${hx-11}" y="${f1(hy-48)}" width="22" height="64" rx="6" fill="#222"/>${click>0&&click<1?`<circle cx="${hx}" cy="${f1(hy-40)}" r="5" fill="#ff3b2f"/>`:''}</g><circle cx="${hx}" cy="${f1(hy)}" r="18" fill="${sk}"/>`}
  else{const hx=cx+120+Math.sin(t*3.2)*34;arm=`<path d="M${cx+74} 925 L${cx+120} 1040" stroke="#1a1a1a" stroke-width="40" stroke-linecap="round"/><path d="M${cx+120} 1040 L${f1(hx)} 1128" stroke="${sk}" stroke-width="28" stroke-linecap="round"/><rect x="${f1(hx-30)}" y="1118" width="64" height="24" rx="6" fill="${C.red}"/>`}
  return `<g ${F}><path d="M${cx-86} 910 Q${cx-96} 1040 ${cx-78} 1160 L${cx+78} 1160 Q${cx+96} 1040 ${cx+86} 910 Q${cx} 892 ${cx-86} 910Z" fill="#1a1a1a"/>
<rect x="${cx-62}" y="1010" width="124" height="150" rx="8" fill="${C.cream}"/><path d="M${cx-58} 1012 L${cx-40} 914 M${cx+58} 1012 L${cx+40} 914" stroke="${C.cream}" stroke-width="9"/>
<rect x="${cx-16}" y="862" width="32" height="50" fill="${shade(sk,-.12)}"/>
<path d="M${cx+46} 900 L${cx+80} 906 L${cx+74} 1002 L${cx+50} 998Z" fill="${C.red}"/>
<circle cx="${cx}" cy="842" r="46" fill="${sk}"/><path d="M${cx-47} 836 Q${cx-44} 786 ${cx} 790 Q${cx+46} 786 ${cx+47} 836 Q${cx+30} 808 ${cx} 812 Q${cx-28} 806 ${cx-47} 836Z" fill="#2b1d14"/>
<circle cx="${cx-16}" cy="842" r="4.5" fill="#1a1a1a"/><circle cx="${cx+16}" cy="842" r="4.5" fill="#1a1a1a"/><path d="M${cx-14} 862 Q${cx} 872 ${cx+14} 862" fill="none" stroke="#5a2a1a" stroke-width="3.5" stroke-linecap="round"/>
${arm}</g>`}
function pizza(x,y){let p='';const R=rng(5);for(let i=0;i<9;i++){const a=R()*6.28,d=R()*.8;p+=`<ellipse cx="${f1(x+Math.cos(a)*d*56)}" cy="${f1(y+Math.sin(a)*d*9)}" rx="9" ry="3.5" fill="#a8321f"/>`}
  return `<g ${F}><ellipse cx="${x}" cy="${y+4}" rx="82" ry="17" fill="#bfc3c7"/><ellipse cx="${x}" cy="${y}" rx="72" ry="14" fill="#d99a4e"/><ellipse cx="${x}" cy="${y-1}" rx="62" ry="11" fill="#f3cf6a"/>${p}</g>`}
function wipe(k,label){const H2=2700,top=lerp(1990,-H2-70,eInOut(k)),cy=top+H2/2;
  return `<g ${FL}><path d="${tornRect(-40,top,1160,H2,77,16,40)}" fill="${C.red}"/></g>
<text x="540" y="${f1(cy+20)}" text-anchor="middle" font-family="Pinyon" font-size="170" fill="${C.cream}">Mr. J's</text>
<text x="540" y="${f1(cy+120)}" text-anchor="middle" font-family="Barlow" font-weight="600" font-size="30" letter-spacing="9" fill="${C.cream}">${label}</text>`}

