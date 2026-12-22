const THEME={id:'woodland',name:'Christmas Snowfall Quiet Wood',title:'The Quiet Wood',sound:'wood',
  sky:{c0:[.14,.28,.38],c1:[.03,.10,.19],c2:[.008,.025,.075],aA:[.25,1,.7],aB:[.35,.55,1],aurora:.45,stars:1,moon:{on:1,x:-.28,y:.6}},
  card:{accent:['#d6ecdd','#7fb89a'],backing:'rgba(5,16,18,.64)',kicker:'Deep in the winter wood',headline:'Merry Christmas',title:['#f2fff6','#a8dcc2']},
  greeting:{msg:'Wishing you a quiet, starlit Christmas, with soft snow underfoot and a lantern to light the way home.'}};
function deer(c,x,y,s,kind){c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';
  const body=kind==='fawn'?'#6a5444':'#7a6250',belly='#d8c8b0';c.strokeStyle='#3a2c22';c.lineWidth=.045;
  [[-.34,-.42,-.38,0],[-.22,-.4,-.2,0],[.24,-.4,.22,0],[.36,-.44,.4,0]].forEach(l=>{c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke();});
  c.fillStyle=lg(c,0,-.9,0,-.3,[[0,body],[1,belly]]);c.beginPath();c.ellipse(0,-.62,.5,.24,0,0,6.3);c.fill();
  c.fillStyle='#f2e8da';c.beginPath();c.ellipse(-.48,-.64,.07,.1,0,0,6.3);c.fill();
  c.strokeStyle=body;c.lineWidth=.17;c.beginPath();c.moveTo(.36,-.72);c.lineTo(kind==='drink'?.62:.55,kind==='drink'?-.28:-1.12);c.stroke();
  const hx=kind==='drink'?.68:.6,hy=kind==='drink'?-.16:-1.18;c.fillStyle=body;c.beginPath();c.ellipse(hx,hy,.17,.1,kind==='drink'?1.1:.35,0,6.3);c.fill();
  c.fillStyle='#14100c';c.beginPath();c.arc(hx+(kind==='drink'?.12:.17),hy+(kind==='drink'?.07:.02),.025,0,6.3);c.fill();
  c.fillStyle=body;poly(c,[[hx-.12,hy-.07],[hx-.24,hy-.22],[hx-.04,hy-.1]]);c.fill();poly(c,[[hx-.02,hy-.1],[hx+.04,hy-.28],[hx+.1,hy-.08]]);c.fill();
  c.fillStyle='rgba(180,210,255,.28)';c.beginPath();c.ellipse(0,-.8,.46,.07,0,0,6.3);c.fill();c.restore();}
function hut(b,lights,R,x,by,w,h){b.fillStyle=lg(b,x-w/2,0,x+w/2,0,[[0,'#2a1c14'],[.5,'#3e2a1c'],[1,'#2a1c14']]);b.fillRect(x-w/2,by-h,w,h);
  b.strokeStyle='rgba(0,0,0,.4)';b.lineWidth=.0016;for(let r=0;r<h/.012;r++){b.beginPath();b.moveTo(x-w/2,by-h+r*.012);b.lineTo(x+w/2,by-h+r*.012);b.stroke();}
  b.fillStyle='#1a1410';poly(b,[[x-w/2-.02,by-h+.004],[x,by-h-w*.5],[x+w/2+.02,by-h+.004]]);b.fill();
  b.fillStyle=lg(b,0,by-h-w*.5,0,by-h,[[0,'#f6faff'],[1,'#c6d6f4']]);b.beginPath();b.moveTo(x-w/2-.026,by-h+.01);b.lineTo(x,by-h-w*.54);b.lineTo(x+w/2+.026,by-h+.01);for(let j=0;j<=8;j++)b.lineTo(x+w/2+.026-(w+.052)*j/8,by-h+.01+(j%2?.01:.002));b.closePath();b.fill();
  const wx=x-w*.32,wy=by-h*.7,ww=w*.3,wh=h*.4;b.fillStyle=rg(b,wx+ww/2,wy+wh/2,ww,[[0,'#fff1b8'],[.6,'#ffc561'],[1,'#ff8f2e']]);b.fillRect(wx,wy,ww,wh);b.strokeStyle='#1a0e08';b.lineWidth=.004;b.strokeRect(wx,wy,ww,wh);b.beginPath();b.moveTo(wx+ww/2,wy);b.lineTo(wx+ww/2,wy+wh);b.stroke();
  b.fillStyle='#e6efff';b.fillRect(wx-.004,wy+wh,ww+.008,.006);lights.push({x:wx+ww/2,y:wy+wh/2,kind:2,size:.22,col:[1,.62,.25],ph:1,rate:1});
  b.fillStyle='#22160e';b.beginPath();b.roundRect(x+w*.1,by-h*.62,w*.24,h*.62,.004);b.fill();b.fillStyle='rgba(255,180,90,.3)';b.fillRect(x+w*.1,by-.004,w*.24,.006);
  b.fillStyle='#3a2414';b.fillRect(x+w*.22,by-h-w*.44,.016,.04);lights.push({x:x+w*.22+.008,y:by-h-w*.44,smoke:true,scale:.8});
  b.fillStyle='#2a1c10';for(let k=0;k<5;k++)b.fillRect(x-w/2-.03,by-.012-k*.009,.03,.008);b.fillStyle='rgba(240,246,255,.85)';b.fillRect(x-w/2-.032,by-.012-4*.009-.004,.034,.005);
  stringLights(b,lights,R,x-w/2-.01,by-h+.01,x+w/2+.01,by-h+.01,.012,8,[[1,.8,.4],[1,.6,.3],[1,.95,.7]],.011);}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(41),lights=[];
  const sp=Math.max(.5,Math.min(1,hw/.85)),X=v=>v*sp;
  ridges(b,hw,[{y:-.03,a:.13,f:2.0,s:5,c:['#30506e','#1b3350'],cap:'rgba(210,232,252,.7)'},{y:.0,a:.08,f:3.3,s:17,c:['#243f5c','#142a44'],cap:'rgba(190,215,240,.5)'}]);
  const mist=(y,a)=>{b.fillStyle=lg(b,0,y-.05,0,y+.05,[[0,'rgba(190,215,240,0)'],[.5,`rgba(190,215,240,${a})`],[1,'rgba(190,215,240,0)']]);b.fillRect(-hw-.1,y-.05,2*hw+.2,.1);};
  forest(b,hw,R,.03,.05,.1,['#0d2036','#0a1a2e'],.55);mist(.025,.22);forest(b,hw,R,.065,.045,.09,['#0b1c30','#081626'],.5);mist(.07,.18);
  plain(b,hw,.09,.01,2.3,2.2,'#7e9cc4','#a8c2e2');
  // the frozen pond with the moon on it
  const px=X(.1),py=.165,prx=.34*Math.max(.55,sp),pry=.034;
  b.fillStyle=lg(b,px-prx,0,px+prx,0,[[0,'#6a88b4'],[.5,'#a6c4e4'],[1,'#6a88b4']]);b.beginPath();b.ellipse(px,py,prx,pry,0,0,6.3);b.fill();
  b.save();b.beginPath();b.ellipse(px,py,prx,pry,0,0,6.3);b.clip();b.fillStyle=rg(b,px-prx*.3,py,prx*.6,[[0,'rgba(255,255,255,.7)'],[1,'rgba(255,255,255,0)']]);b.fillRect(px-prx,py-pry,2*prx,2*pry);
  b.strokeStyle='rgba(255,255,255,.4)';b.lineWidth=.0015;for(let k=0;k<12;k++){const xx=px+(R()*2-1)*prx*.8,yy=py+(R()*2-1)*pry*.7;b.beginPath();b.moveTo(xx,yy);b.lineTo(xx+(R()-.5)*.1,yy+(R()-.5)*.012);b.stroke();}b.restore();
  b.strokeStyle='rgba(240,248,255,.9)';b.lineWidth=.007;b.beginPath();b.ellipse(px,py,prx+.004,pry+.003,0,0,6.3);b.stroke();
  // deer at the water's edge
  deer(b,px-prx*.62,py+.012,.1,'drink');deer(b,px-prx*.35,py+.016,.07,'fawn');
  if(hw>.5)deer(b,px+prx*.8,py+.014,.09,'stand');
  // the little hut with a lantern path
  const hx=X(-.52);hut(b,lights,R,hx,.16,.2,.1);
  for(let k=0;k<6;k++){const t=k/5,x=hx+.14+t*(px-hx-.3),y=.185+t*.045;b.fillStyle='#2a1c10';b.fillRect(x-.002,y-.04,.004,.04);b.fillStyle='#ffd27a';b.fillRect(x-.007,y-.056,.014,.017);lights.push({x,y:y-.047,kind:2,size:.16,col:[1,.6,.25],ph:R()*6,rate:1},{x,y:y-.047,kind:0,size:.009,col:[1,.9,.6],ph:R()*6,rate:.8});}
  pool(b,hx,.19,.4,'255,170,70',.22);
  // fairy lights through the snowy firs
  [[X(.55),.17,.3],[X(.7),.19,.36]].forEach((t,i)=>{pineBig(b,t[0],t[1],t[2],'#07142a','#0b1d36','rgba(215,230,250,.8)');
    for(let k=0;k<20;k++){const tt=R(),y=t[1]-t[2]*(.12+.74*tt),w=t[2]*(.05+.16*tt)*.8;lights.push({x:t[0]+(R()*2-1)*w,y,kind:0,size:.011,col:[[1,.8,.4],[1,.95,.75],[.6,.8,1]][k%3],ph:R()*6,rate:1.2+R()*2.5});}});
  for(let k=0;k<40;k++)lights.push({x:(R()*2-1)*hw,y:.06+R()*.12,kind:0,size:.005,col:[.7,1,.5],ph:R()*6.3,rate:.3+R()*.6});
  bank(f,hw,R,.28,'#dfeaf8','#8ea8d4');
  // big foreground pines hung with lights
  const big=(x,hh)=>{pineBig(f,x,.3,hh,'#07121f','#0a1a2c','rgba(215,230,250,.82)');for(let k=0;k<26;k++){const tt=R(),y=.3-hh*(.12+.74*tt),w=hh*(.07+.2*tt)*.85;lights.push({x:x+(R()*2-1)*w,y,kind:0,size:.014,col:[[1,.8,.4],[1,.3,.3],[.4,.8,1],[.5,1,.6]][k%4],ph:R()*6,rate:1.2+R()*2.5});}};
  big(-hw+.07,.75*sp+.15);big(hw-.04,.85*sp+.15);
  return {back,front,lights};
}
