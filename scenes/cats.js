const THEME={id:'cats',name:'Christmas Snowfall Cats',title:'Christmas Cats',sound:'nap',
  sky:{c0:[.34,.26,.48],c1:[.08,.08,.24],c2:[.015,.02,.075],aA:[.5,.9,.8],aB:[.7,.4,.95],aurora:.2,stars:1,moon:{on:1,x:.42,y:.6}},
  card:{accent:['#ffdcae','#e0985a'],backing:'rgba(26,12,30,.62)',kicker:'Purr-fect wishes',headline:'Merry Christmas',title:['#fff1de','#ffb97a']},
  greeting:{msg:'Wishing you a cosy Christmas: a warm lap, a full bowl, a glowing fire and a purr-fectly lovely new year.'}};
/* cat silhouettes: pose sit | loaf | sleep | stand ; unit height about 1 */
function cat(c,x,y,s,pose,col,o){o=o||{};c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);c.lineCap='round';c.lineJoin='round';c.fillStyle=col;c.strokeStyle=col;
  const head=(hx,hy,r)=>{c.fillStyle=col;c.beginPath();c.ellipse(hx,hy,r*1.12,r,0,0,6.3);c.fill();
    poly(c,[[hx-r*.95,hy-r*.35],[hx-r*.75,hy-r*1.55],[hx-r*.05,hy-r*.8]]);c.fill();poly(c,[[hx+r*.05,hy-r*.8],[hx+r*.75,hy-r*1.55],[hx+r*.95,hy-r*.35]]);c.fill();
    if(o.ear){c.fillStyle=o.ear;poly(c,[[hx-r*.7,hy-r*.5],[hx-r*.65,hy-r*1.2],[hx-r*.25,hy-r*.75]]);c.fill();poly(c,[[hx+r*.25,hy-r*.75],[hx+r*.65,hy-r*1.2],[hx+r*.7,hy-r*.5]]);c.fill();}
    if(o.eye){c.fillStyle=o.eye;c.beginPath();c.ellipse(hx-r*.42,hy-r*.05,r*.2,r*.14,0,0,6.3);c.ellipse(hx+r*.42,hy-r*.05,r*.2,r*.14,0,0,6.3);c.fill();c.fillStyle='#120a06';c.fillRect(hx-r*.44,hy-r*.17,r*.04,r*.24);c.fillRect(hx+r*.4,hy-r*.17,r*.04,r*.24);}
    if(o.muzzle){c.fillStyle=o.muzzle;c.beginPath();c.ellipse(hx,hy+r*.35,r*.42,r*.3,0,0,6.3);c.fill();}
    c.fillStyle=col;};
  const stripes=(x0,y0,x1,y1,n)=>{if(!o.stripe)return;c.strokeStyle=o.stripe;c.lineWidth=.035;for(let k=0;k<n;k++){const t=(k+.5)/n;c.beginPath();c.moveTo(x0+(x1-x0)*t,y0);c.lineTo(x0+(x1-x0)*t+.03,y1);c.stroke();}c.strokeStyle=col;};
  if(pose==='sit'){c.lineWidth=.14;c.beginPath();c.moveTo(-.2,-.05);c.bezierCurveTo(-.8,.02,-.72,-.6,-.4,-.66);c.stroke();
    c.beginPath();c.moveTo(-.3,0);c.bezierCurveTo(-.42,-.42,-.2,-.74,.04,-.76);c.bezierCurveTo(.28,-.74,.34,-.4,.3,0);c.closePath();c.fill();
    stripes(-.24,-.6,.22,-.2,6);if(o.chest){c.fillStyle=o.chest;c.beginPath();c.ellipse(.02,-.36,.1,.3,0,0,6.3);c.fill();}head(.02,-.9,.19);}
  else if(pose==='loaf'){c.lineWidth=.12;c.beginPath();c.moveTo(-.46,-.06);c.bezierCurveTo(-.7,-.04,-.62,.0,-.2,.0);c.stroke();
    c.beginPath();c.ellipse(0,0,.5,.34,0,Math.PI,0);c.closePath();c.fill();stripes(-.3,-.3,.3,-.04,6);head(.38,-.2,.18);}
  else if(pose==='sleep'){c.beginPath();c.ellipse(0,-.17,.52,.2,0,0,6.3);c.fill();stripes(-.36,-.34,.3,-.14,7);
    c.lineWidth=.12;c.beginPath();c.moveTo(-.46,-.1);c.bezierCurveTo(-.2,.04,.3,.05,.5,-.06);c.stroke();
    c.beginPath();c.ellipse(.4,-.14,.17,.14,.3,0,6.3);c.fill();poly(c,[[.3,-.24],[.32,-.37],[.4,-.27]]);c.fill();poly(c,[[.44,-.27],[.52,-.37],[.54,-.22]]);c.fill();}
  else{c.lineWidth=.12;c.beginPath();c.moveTo(-.38,-.46);c.bezierCurveTo(-.7,-.52,-.62,-.9,-.5,-1.0);c.stroke();
    c.lineWidth=.09;[[-.3,-.4,-.3,0],[-.18,-.38,-.14,0],[.2,-.4,.22,0],[.34,-.42,.4,0]].forEach(l=>{c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke();});
    c.beginPath();c.ellipse(0,-.46,.44,.19,.05,0,6.3);c.fill();stripes(-.3,-.62,.3,-.34,7);c.lineWidth=.14;c.beginPath();c.moveTo(.3,-.5);c.lineTo(.5,-.66);c.stroke();head(.56,-.74,.16);}
  c.restore();}
function paw(c,x,y,s,a){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='rgba(120,140,190,.55)';c.beginPath();c.ellipse(0,0,s,s*.8,0,0,6.3);c.fill();[[-1.1,-1.2],[-.4,-1.7],[.4,-1.7],[1.1,-1.2]].forEach(p=>{c.beginPath();c.ellipse(p[0]*s*.6,p[1]*s*.6,s*.32,s*.4,0,0,6.3);c.fill();});c.restore();}
/* a painted cat that answers when tapped */
const MEW=['Miaow!','Mrrow?','Miaow. Is it dinner time?','Mew.','Miaow, please.'];let mews=0,actors=[];
function answers(x,y,s,hit){const n=mews++%5;actors.push({x,y,s,box:[-.1,-.1,.1,.1],hit,draw(){},snd:'cat'+n,jump:0,back:true,say:[MEW[n],'Purrrr.',MEW[(n+2)%5]]});}
function home(b,lights,R,x,by,w,h,wall,roof,pose,k){const x0=x-w/2;
  b.fillStyle=wall;b.fillRect(x0,by-h,w,h);b.fillStyle=lg(b,x0,0,x0+w,0,[[0,'rgba(255,255,255,.07)'],[1,'rgba(0,0,30,.4)']]);b.fillRect(x0,by-h,w,h);
  b.strokeStyle='rgba(0,0,0,.18)';b.lineWidth=.0012;for(let r=0;r<h/.012;r++){const y=by-h+r*.012;b.beginPath();b.moveTo(x0,y);b.lineTo(x0+w,y);b.stroke();}
  const ry=by-h;b.fillStyle=roof;poly(b,[[x0-.014,ry+.002],[x,ry-w*.36],[x0+w+.014,ry+.002]]);b.fill();
  b.fillStyle=lg(b,0,ry-w*.36,0,ry,[[0,'#f6faff'],[1,'#c6d6f4']]);b.beginPath();b.moveTo(x0-.02,ry+.006);b.lineTo(x,ry-w*.385);b.lineTo(x0+w+.02,ry+.006);
  for(let j=0;j<=10;j++){b.lineTo(x0+w+.02-(w+.04)*j/10,ry+.006+(j%2?.01:.002));}b.closePath();b.fill();
  b.fillStyle='#3a2420';b.fillRect(x+w*.22,ry-w*.3,.025,.05);b.fillStyle='#eef4ff';b.fillRect(x+w*.22-.003,ry-w*.3-.006,.031,.01);if(k%2===0)lights.push({x:x+w*.22+.012,y:ry-w*.3-.008,smoke:true,scale:.8});
  // bay window with a cat
  const wx=x0+w*.08,ww=w*.5,wh=h*.4,wy=by-h*.62;b.save();b.beginPath();b.rect(wx,wy,ww,wh);b.clip();
  b.fillStyle=rg(b,wx+ww*.5,wy+wh*.7,ww*.9,[[0,'#fff1b8'],[.55,'#ffc561'],[1,'#ff8f2e']]);b.fillRect(wx,wy,ww,wh);
  const cc=['#2a1a18','#1c1a24','#241e16'][k%3];cat(b,wx+ww*(pose==='loaf'?.5:.4),wy+wh-.002,wh*.62,pose,cc,{});
  if(k%3===1){b.fillStyle='#14502e';poly(b,[[wx+ww*.82,wy+wh*.18],[wx+ww*.66,wy+wh],[wx+ww*.98,wy+wh]]);b.fill();for(let j=0;j<5;j++){b.fillStyle=['#ff4040','#ffd24a','#5ab0ff'][j%3];b.beginPath();b.arc(wx+ww*(.74+(j%3)*.08),wy+wh*(.4+j*.11),.003,0,6.3);b.fill();}}
  b.restore();b.strokeStyle='#201410';b.lineWidth=.005;b.strokeRect(wx,wy,ww,wh);b.lineWidth=.0035;b.beginPath();b.moveTo(wx+ww/2,wy);b.lineTo(wx+ww/2,wy+wh);b.stroke();
  b.fillStyle='#e6efff';b.fillRect(wx-.008,wy+wh,ww+.016,.009);
  answers(wx+ww/2,wy+wh,1,[-ww/2,-wh,ww/2,0]);lights.push({x:wx+ww/2,y:wy+wh/2,kind:2,size:.3,col:[1,.62,.25],ph:R()*6,rate:1});
  // upstairs window
  const ux=x0+w*.18,uy=ry+h*.12,uw=w*.26,uh=h*.26;b.fillStyle=R()<.7?rg(b,ux+uw/2,uy+uh/2,uw,[[0,'#fff1b8'],[1,'#ff9433']]):'#171a32';b.fillRect(ux,uy,uw,uh);b.strokeStyle='#201410';b.lineWidth=.004;b.strokeRect(ux,uy,uw,uh);b.fillStyle='#e6efff';b.fillRect(ux-.005,uy+uh,uw+.01,.006);
  // door
  const dx=x0+w*.68,dw=w*.2,dy=by-h*.55;b.fillStyle=['#2a5a46','#8a2230','#2a3c7a'][k%3];b.beginPath();b.moveTo(dx,by);b.lineTo(dx,dy+dw*.5);b.arc(dx+dw/2,dy+dw*.5,dw/2,Math.PI,0);b.lineTo(dx+dw,by);b.closePath();b.fill();
  b.strokeStyle='#14502e';b.lineWidth=.005;b.beginPath();b.arc(dx+dw/2,dy+dw*.55,.011,0,6.3);b.stroke();b.fillStyle='#d3202f';b.beginPath();b.arc(dx+dw/2,dy+dw*.55+.011,.003,0,6.3);b.fill();
  b.fillStyle='rgba(255,180,90,.28)';b.beginPath();b.ellipse(dx+dw/2,by+.004,dw*.9,.012,0,0,6.3);b.fill();
  stringLights(b,lights,R,x0-.01,ry+.004,x0+w+.01,ry+.004,.01,9,[[1,.3,.3],[1,.85,.4],[.4,.8,1],[.4,1,.6]],.012);}
function paintScene(W,H,S,wide){
  mews=0;actors=[];const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(88),lights=[];
  const by=.15;
  ridges(b,hw,[{y:-.02,a:.1,f:2.2,s:9,c:['#4c4c82','#2e2e5c'],cap:'rgba(225,230,255,.65)'}]);
  plain(b,hw,.04,.005,3,1,'#7c86ba','#a0a8d6');forest(b,hw,R,.06,.03,.05,['#171b44','#11153c'],.5);plain(b,hw,.09,.01,2.3,2.2,'#8e98ca','#b4bee4');
  pool(b,0,by-.02,.8,'255,170,80',.2);
  const wall=['#6e3b3a','#4b5a7e','#7a6a52','#4b6b5c','#6a4a6e','#5a5a6a'],poses=['sit','loaf','sleep','sit','loaf','sleep'];
  for(let k=0;k<6;k++){const x=(k-2.5)*.3;if(Math.abs(x)>hw+.2)continue;home(b,lights,R,x,by,.27,.17,wall[k],['#2d2a3e','#2a2438','#33283a'][k%3],poses[(k+2)%6],k);}
  // garden wall, ginger cat and a gas lamp
  const wx0=-.24,wx1=-.02;b.fillStyle=lg(b,0,.17,0,.22,[[0,'#7a7e92'],[1,'#4a4e62']]);b.fillRect(wx0,.17,wx1-wx0,.045);b.fillStyle='rgba(250,252,255,.95)';b.beginPath();b.ellipse((wx0+wx1)/2,.168,(wx1-wx0)/2+.005,.007,0,0,6.3);b.fill();
  b.strokeStyle='rgba(0,0,0,.25)';b.lineWidth=.0015;for(let k=0;k<8;k++){b.beginPath();b.moveTo(wx0+k*.0275,.175);b.lineTo(wx0+k*.0275,.215);b.stroke();}
  cat(b,-.1,.17,.085,'sit','#d9772c',{stripe:'#a8541a',chest:'#f2e6d4',eye:'#c8f080',ear:'#e8a090',flip:false});answers(-.1,.17,.085,[-.7,-1.25,.4,.05]);lights.push({x:-.108,y:.098,kind:0,size:.006,col:[.8,1,.5],ph:1,rate:.5},{x:-.092,y:.098,kind:0,size:.006,col:[.8,1,.5],ph:1.2,rate:.5});
  const lx=-.2;b.fillStyle='#16182a';b.fillRect(lx-.004,.0,.008,.17);b.fillRect(lx-.012,.165,.024,.01);b.fillStyle='#ffe9a8';b.fillRect(lx-.01,-.03,.02,.03);b.fillStyle='#16182a';poly(b,[[lx-.016,-.03],[lx,-.05],[lx+.016,-.03]]);b.fill();
  lights.push({x:lx,y:-.015,kind:2,size:.4,col:[.7,.45,.18],ph:2,rate:1},{x:lx,y:-.015,kind:0,size:.016,col:[1,.9,.6],ph:1,rate:.7});pool(b,lx,.17,.3,'255,170,70',.3);
  // paw prints through the snow
  for(let k=0;k<14;k++){const x=-.62+k*.035,y=.255-k*.0045;paw(b,x,y+(k%2?.006:-.006),.0042,.2+(k%2)*.3);}
  // spare cats for wide screens
  if(hw>.5){cat(b,-.56,.205,.075,'loaf','#8a7a66',{stripe:'#5a4c3c',eye:'#d8e870'});cat(b,.62,.205,.08,'sit','#26242e',{eye:'#e8f090'});answers(-.56,.205,.075,[-.65,-.55,.65,0]);answers(.62,.205,.08,[-.7,-1.25,.4,0]);}
  // tree with a curious tabby and presents
  xmasTree(f,lights,R,.17,.188,.36,{garlands:3,star:true});
  gift(f,.095,.199,.044,.03,'#b0222e','#f0d060');gift(f,.142,.202,.036,.023,'#2a5ab0','#f4f4ff');gift(f,.215,.2,.046,.027,'#2a8a54','#f0d060');
  cat(f,.01,.196,.115,'stand','#8a7860',{stripe:'#4e4234',muzzle:'#f2eadc',eye:'#d8f070'});answers(.01,.196,.115,[-.7,-1.1,.8,.05]);
  f.strokeStyle='#d3202f';f.lineWidth=.003;f.beginPath();f.moveTo(-.01,.197);f.bezierCurveTo(-.04,.211,-.08,.201,-.11,.207);f.stroke();
  if(hw>.5){f.fillStyle='#7a3030';f.beginPath();f.ellipse(.42,.215,.07,.02,0,0,6.3);f.fill();f.fillStyle='#b04040';f.beginPath();f.ellipse(.42,.208,.062,.014,0,0,6.3);f.fill();cat(f,.42,.208,.09,'sleep','#e8e0d0',{stripe:'#c8b8a0'});answers(.42,.208,.09,[-.6,-.45,.65,.05]);lights.push({x:.42,y:.18,smoke:false,kind:2,size:.18,col:[.5,.28,.12],ph:2,rate:1});}
  bank(f,hw,R,.3,'#dfe8f8','#8c9ccc');
  pineBig(f,-hw+.045,.31,.7*Math.max(.5,Math.min(1,hw/.85))+.1,'#0a0e24','#0e1430','rgba(215,228,250,.8)');pineBig(f,hw-.02,.31,.8*Math.max(.5,Math.min(1,hw/.85))+.1,'#0a0e24','#0e1430','rgba(215,228,250,.8)');
  return {back,front,lights,actors};
}
