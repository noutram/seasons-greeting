
/* ---------- shared painting helpers (Canvas2D, design units: 1 = screen height, origin on horizon, y down) ---------- */
const HORIZON_NDC=-0.38;
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function noise1(x){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);const h=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};return h(i)*(1-u)+h(i+1)*u;}
function ridge(x,f,s){let v=0,a=.55,fr=f;for(let k=0;k<4;k++){v+=a*(1-Math.abs(2*noise1(x*fr+s+k*7.3)-1));a*=.5;fr*=2.2;}return v;}
const poly=(c,pts)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();};
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g;};
const rg=(c,x,y,r,st)=>{const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach(s=>g.addColorStop(s[0],s[1]));return g;};
function kit(W,H,S){const u=S*H,hor=(1-HORIZON_NDC)/2*H,hw=W/(2*u);
  let made=0;const mk=()=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.isFront=made++>0;c.setTransform(u,0,0,u,W/2,hor);return [cv,c];};
  return {u,hor,hw,mk};}
function ridges(c,hw,list){list.forEach(r=>{const pts=[];for(let x=-hw-.1;x<=hw+.1;x+=.004)pts.push([x,r.y-r.a*ridge(x,r.f,r.s)]);
  c.beginPath();c.moveTo(pts[0][0],.06);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(pts[pts.length-1][0],.06);c.closePath();
  c.fillStyle=lg(c,0,r.y-r.a,0,.05,[[0,r.c[0]],[1,r.c[1]]]);c.fill();
  c.save();c.clip();c.fillStyle=lg(c,0,r.y-r.a,0,r.y-r.a*.35,[[0,r.cap],[1,'rgba(200,220,255,0)']]);c.fillRect(-hw-.1,-1,2*hw+.2,1.2);c.restore();});}
function plain(c,hw,y0,amp,fr,ph,c0,c1){const pts=[];for(let x=-hw-.1;x<=hw+.1;x+=.01)pts.push([x,y0+amp*Math.sin(x*fr+ph)+amp*.5*Math.sin(x*fr*2.3+ph*2)]);
  c.beginPath();c.moveTo(pts[0][0],1);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(pts[pts.length-1][0],1);c.closePath();c.fillStyle=lg(c,0,y0-amp,0,.35,[[0,c0],[1,c1]]);c.fill();}
function forest(c,hw,R,y,hmin,hmax,cols,snowA){for(let x=-hw-.05;x<hw+.05;x+=.012+R()*.012){const h=hmin+R()*(hmax-hmin),yy0=y+R()*.01,w=h*.34;
  for(let t=0;t<3;t++){const yy=yy0-h*(t/3),ww=w*(1-t*.28);poly(c,[[x,yy-h*.42],[x-ww,yy],[x+ww,yy]]);c.fillStyle=t?cols[1]:cols[0];c.fill();}
  c.fillStyle=`rgba(215,230,255,${snowA})`;c.beginPath();c.ellipse(x,yy0-h*.74,w*.28,h*.05,0,0,6.3);c.fill();}}
function pineBig(c,x,by,h,d1,d2,snow){c.fillStyle=d1;c.fillRect(x-.012,by-.05,.024,.06);
  for(let i=0;i<8;i++){const t=i/8,yt=by-h+h*.9*t,yb=yt+h*.2,w=h*(.07+.2*t);poly(c,[[x,yt],[x-w,yb],[x+w,yb]]);c.fillStyle=i%2?d2:d1;c.fill();
    c.fillStyle=snow;c.beginPath();c.moveTo(x,yt);c.lineTo(x-w*.62,yt+(yb-yt)*.62);c.quadraticCurveTo(x-w*.2,yt+(yb-yt)*.5,x,yt+(yb-yt)*.42);c.quadraticCurveTo(x+w*.2,yt+(yb-yt)*.5,x+w*.62,yt+(yb-yt)*.62);c.closePath();c.fill();}}
function pool(c,x,y,r,rgb,a){c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg(c,x,y,r,[[0,`rgba(${rgb},${a})`],[.5,`rgba(${rgb},${a*.3})`],[1,`rgba(${rgb},0)`]]);c.fillRect(x-r,y-r,2*r,2*r);c.restore();}
function bank(c,hw,R,y,top,bot){const pts=[];for(let x=-hw-.1;x<=hw+.1;x+=.01)pts.push([x,y+.018*Math.sin(x*2.1+.5)+.007*Math.sin(x*6.3)]);
  c.beginPath();c.moveTo(pts[0][0],1);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(pts[pts.length-1][0],1);c.closePath();c.fillStyle=lg(c,0,y-.02,0,y+.14,[[0,top],[1,bot]]);c.fill();
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=.0035;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
  c.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<60;k++){c.beginPath();c.arc((R()*2-1)*hw,y+R()*.05,.0012+R()*.0016,0,6.3);c.fill();}}
function stringLights(c,lights,R,x0,y0,x1,y1,sag,n,cols,size){c.strokeStyle='rgba(20,14,10,.8)';c.lineWidth=.0022;c.beginPath();
  for(let k=0;k<=40;k++){const t=k/40,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+Math.sin(t*Math.PI)*sag;k?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  for(let k=0;k<=n;k++){const t=k/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+Math.sin(t*Math.PI)*sag+.004;lights.push({x,y,front:c.isFront,kind:0,size:size||.016,col:cols[k%cols.length],ph:R()*6.3,rate:1.2+R()*2.6});}}
function gift(c,x,y,w,h,col,rib){c.fillStyle=lg(c,x,0,x+w,0,[[0,col],[1,'#00000066']]);c.fillRect(x,y-h,w,h);
  c.fillStyle='rgba(255,230,190,.28)';poly(c,[[x,y-h],[x+w,y-h],[x+w+.014,y-h-.012],[x+.014,y-h-.012]]);c.fill();
  c.fillStyle=rib;c.fillRect(x+w/2-.004,y-h,.008,h);c.fillRect(x,y-h/2-.004,w,.008);
  c.beginPath();c.ellipse(x+w/2-.008,y-h-.006,.009,.006,.5,0,6.3);c.ellipse(x+w/2+.008,y-h-.006,.009,.006,-.5,0,6.3);c.fill();
  c.fillStyle='rgba(235,243,255,.85)';c.fillRect(x+w*.1,y-h-.003,w*.35,.004);}
/* A decorated fir. o: {pal:[[r,g,b]..], bauble:[css..], garlands:3, star:true} */
function xmasTree(c,lights,R,tx,base,h,o){o=o||{};const top=base-h,n=6;const pal=o.pal||[[1,.12,.12],[1,.75,.15],[.2,.55,1],[.35,1,.5],[1,.3,.85],[1,.95,.8]];
  c.fillStyle='rgba(20,40,90,.4)';c.beginPath();c.ellipse(tx,base+.004,h*.3,.014,0,0,6.3);c.fill();c.fillStyle='#3a2314';c.fillRect(tx-.012*h/.64,base-.05*h,.024*h/.64,.05*h+.004);
  for(let i=0;i<n;i++){const yt=top+h*.80*i/n,yb=Math.min(yt+h*.30,base-.03*h),hwi=h*(.075+.19*i/(n-1)),m=9;
    const path=()=>{c.beginPath();c.moveTo(tx,yt);c.quadraticCurveTo(tx-hwi*.4,yt+(yb-yt)*.6,tx-hwi,yb);
      for(let j=1;j<=m;j++){const x1=tx-hwi+2*hwi*j/m,xm=tx-hwi+2*hwi*(j-.5)/m;c.quadraticCurveTo(xm,yb-h*.03,x1,yb+(j<m?h*.012*Math.sin(j*2.1):0));}
      c.quadraticCurveTo(tx+hwi*.4,yt+(yb-yt)*.6,tx,yt);c.closePath();};
    path();c.fillStyle=lg(c,tx-hwi,0,tx+hwi,0,o.green||[[0,'#04201a'],[.55,'#0b3a2a'],[1,'#14543c']]);c.fill();
    c.save();path();c.clip();c.fillStyle=lg(c,0,yt,0,yb,[[0,'rgba(120,200,160,.10)'],[1,'rgba(0,10,10,.45)']]);c.fillRect(tx-hwi,yt,2*hwi,yb-yt);
    for(let k=0;k<Math.floor(420*h/.64);k++){const px=tx+(R()*2-1)*hwi,py=yt+R()*(yb-yt);const side=px<tx?-1:1,l=(.008+R()*.014)*h/.64,a=Math.PI/2+side*(.5+R()*.5);
      c.strokeStyle=`rgba(${60+R()*60|0},${130+R()*70|0},${90+R()*40|0},${.16+R()*.3})`;c.lineWidth=.0011;c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);c.stroke();}
    c.restore();
    c.strokeStyle='rgba(225,238,255,.5)';c.lineWidth=.005*h/.64;c.lineCap='round';
    c.beginPath();c.moveTo(tx-.002,yt+.004);c.quadraticCurveTo(tx-hwi*.4,yt+(yb-yt)*.6,tx-hwi*.97,yb-.006);c.stroke();
    c.beginPath();c.moveTo(tx+.002,yt+.004);c.quadraticCurveTo(tx+hwi*.4,yt+(yb-yt)*.6,tx+hwi*.97,yb-.006);c.stroke();
    for(let j=0;j<=m;j++){const x1=tx-hwi+2*hwi*j/m;c.fillStyle='rgba(235,243,255,.8)';c.beginPath();c.ellipse(x1,yb-h*.004,h*.016,h*.007,0,0,6.3);c.fill();}}
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg(c,tx,top+h*.55,h*.5,[[0,'rgba(255,150,60,.16)'],[1,'rgba(255,120,40,0)']]);c.fillRect(tx-h*.5,top,h,h);c.restore();
  let bi=0;const gl_=o.garlands||3;
  for(let g=0;g<gl_;g++){const ph0=g*2.1,turns=5+g;let pen=false;c.strokeStyle=o.rope||'rgba(255,205,110,.9)';c.lineWidth=.0032*h/.64;c.beginPath();
    for(let s=0;s<=1.0001;s+=.004){const ph=ph0+s*turns*6.2832,hwy=h*(.03+.185*s),x=tx+hwy*Math.sin(ph),y=top+h*.07+s*h*.86+Math.cos(ph)*h*.012;
      if(Math.cos(ph)>0){pen?c.lineTo(x,y):c.moveTo(x,y);pen=true;}else pen=false;}
    c.stroke();
    for(let s=.02;s<1;s+=.0075*(.64/h)*.9){const ph=ph0+s*turns*6.2832;if(Math.cos(ph)<.1)continue;const hwy=h*(.03+.185*s);
      lights.push({x:tx+hwy*Math.sin(ph),y:top+h*.07+s*h*.86+Math.cos(ph)*h*.012,front:c.isFront,kind:0,size:.015*Math.max(.7,h/.64),col:pal[bi++%pal.length],ph:R()*6.3,rate:1.2+R()*3});}}
  const bc=o.bauble||['#d01f34','#e8b32c','#2a7bd6','#8e44ad','#1fa56a','#e2e8f5'];
  for(let k=0;k<Math.floor(22*h/.64);k++){const s=.12+R()*.8,hwy=h*(.03+.2*s),x=tx+(R()*2-1)*hwy*.85,y=top+h*.1+s*h*.82,r=(.0085+R()*.0075)*h/.64,col=bc[k%bc.length];
    c.fillStyle=rg(c,x-r*.35,y-r*.4,r*1.6,[[0,'#ffffff'],[.2,col],[1,'#10151f']]);c.beginPath();c.arc(x,y,r,0,6.3);c.fill();
    c.fillStyle='#d9b45a';c.fillRect(x-r*.22,y-r*1.18,r*.44,r*.3);c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(x-r*.35,y-r*.4,r*.18,0,6.3);c.fill();}
  if(o.star!==false){const sy=top-.004*h/.64,sx=tx,sr=.03*h/.64;c.beginPath();for(let k=0;k<10;k++){const r=k%2?sr*.42:sr,a=-Math.PI/2+k*Math.PI/5;c.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r);}c.closePath();
    c.fillStyle=rg(c,sx,sy,sr,[[0,'#fff6c8'],[1,'#f2b632']]);c.fill();lights.push({x:sx,y:sy,front:c.isFront,kind:1,size:.22*h/.64,col:[1,.85,.45],ph:0,rate:.9});}}

function robin(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#3a2a1c';c.lineWidth=.04;c.beginPath();c.moveTo(-.1,0);c.lineTo(-.1,-.25);c.moveTo(.08,0);c.lineTo(.08,-.25);c.stroke();
  c.fillStyle='#8a6a43';poly(c,[[-.3,-.5],[-.75,-.62],[-.65,-.78]]);c.fill();c.beginPath();c.ellipse(0,-.55,.4,.34,-.1,0,6.3);c.fill();
  c.fillStyle='#d9501f';c.beginPath();c.ellipse(.17,-.56,.24,.29,.1,0,6.3);c.fill();c.fillStyle='#ece6da';c.beginPath();c.ellipse(.08,-.3,.18,.1,0,0,6.3);c.fill();
  c.fillStyle='#8a6a43';c.beginPath();c.arc(.22,-.92,.2,0,6.3);c.fill();c.fillStyle='#d9501f';c.beginPath();c.ellipse(.3,-.88,.16,.15,.2,0,6.3);c.fill();
  c.fillStyle='#0c0c10';c.beginPath();c.arc(.26,-.96,.035,0,6.3);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(.27,-.97,.01,0,6.3);c.fill();
  c.fillStyle='#2a2018';poly(c,[[.4,-.93],[.58,-.9],[.4,-.86]]);c.fill();c.restore();}
