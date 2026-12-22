const THEME={id:'british',name:'Christmas Snowfall British High Street',title:'A British Christmas',sound:'town',
  sky:{c0:[.32,.32,.44],c1:[.07,.09,.22],c2:[.012,.02,.07],aA:[.4,.9,.8],aB:[.5,.4,.95],aurora:.12,stars:1,moon:{on:1,x:-.4,y:.62}},
  card:{accent:['#ffe2a8','#d4a04a'],backing:'rgba(26,10,16,.62)',kicker:'Happy Christmas',headline:'Merry Christmas',title:['#fff0d6','#ffbf6e']},
  greeting:{msg:'Wishing you a proper British Christmas: crackers, carols, a good cup of tea and a snowy walk to the pub.'}};
function shop(b,lights,R,x,by,w,h,brick,k){const x0=x-w/2;
  b.fillStyle=brick;b.fillRect(x0,by-h,w,h);b.fillStyle=lg(b,x0,0,x0+w,0,[[0,'rgba(255,255,255,.06)'],[1,'rgba(0,0,30,.4)']]);b.fillRect(x0,by-h,w,h);
  b.strokeStyle='rgba(0,0,0,.22)';b.lineWidth=.0012;for(let r=0;r<h/.008;r++){const y=by-h+r*.008;b.beginPath();b.moveTo(x0,y);b.lineTo(x0+w,y);b.stroke();for(let c=0;c<w/.016;c++){const xx=x0+c*.016+(r%2)*.008;b.beginPath();b.moveTo(xx,y);b.lineTo(xx,y+.008);b.stroke();}}
  b.fillStyle='#d8d2c0';b.fillRect(x0-.004,by-h-.008,w+.008,.012);
  b.fillStyle='#1c1a26';b.fillRect(x0+w*.1,by-h-.04,.024,.034);b.fillRect(x0+w*.6,by-h-.036,.024,.03);b.fillStyle='#eef4ff';b.fillRect(x0+w*.1-.002,by-h-.044,.028,.006);b.fillRect(x0+w*.6-.002,by-h-.04,.028,.006);
  if(k%2===0)lights.push({x:x0+w*.1+.012,y:by-h-.046,smoke:true,scale:.8});
  // upstairs sash windows
  for(let i=0;i<2;i++){const wx=x0+w*(.14+i*.46),ww=w*.3,wy=by-h+h*.1,wh=h*.28;b.fillStyle=(k+i)%3?rg(b,wx+ww/2,wy+wh/2,ww,[[0,'#fff1b8'],[1,'#ff9433']]):'#171a32';b.fillRect(wx,wy,ww,wh);b.strokeStyle='#e8e4d8';b.lineWidth=.0035;b.strokeRect(wx,wy,ww,wh);b.beginPath();b.moveTo(wx+ww/2,wy);b.lineTo(wx+ww/2,wy+wh);b.moveTo(wx,wy+wh/2);b.lineTo(wx+ww,wy+wh/2);b.stroke();b.fillStyle='#e6efff';b.fillRect(wx-.004,wy+wh,ww+.008,.005);}
  // shopfront
  const sy=by-h*.5,sh=h*.5;b.fillStyle=['#14402e','#1a2c5a','#5a1420','#2a2a32'][k%4];b.fillRect(x0,sy,w,sh);
  const gw=w*.56,gx=x0+w*.06;b.fillStyle=rg(b,gx+gw/2,sy+sh*.6,gw,[[0,'#fff1b8'],[.6,'#ffc561'],[1,'#ff8f2e']]);b.fillRect(gx,sy+sh*.22,gw,sh*.62);b.strokeStyle='#e8d8a0';b.lineWidth=.003;b.strokeRect(gx,sy+sh*.22,gw,sh*.62);
  for(let i=0;i<5;i++){b.fillStyle=['#d02030','#2a8a54','#e8c040','#f4f4ff','#2a5ab0'][(i+k)%5];b.fillRect(gx+.008+i*gw/5.4,sy+sh*.62,gw/7,sh*.2);b.beginPath();b.arc(gx+.012+i*gw/5.4+gw/14,sy+sh*.52,.006,0,6.3);b.fill();}
  b.fillStyle='#e8d8a0';b.fillRect(x0+.004,sy+.004,w-.008,sh*.16);lights.push({x:gx+gw/2,y:sy+sh*.55,kind:2,size:.26,col:[1,.62,.25],ph:R()*6,rate:1});
  const dx=x0+w*.7;b.fillStyle='#1a1410';b.fillRect(dx,sy+sh*.2,w*.22,sh*.8);b.fillStyle='rgba(255,200,120,.35)';b.fillRect(dx+.004,sy+sh*.26,w*.22-.008,sh*.3);
  b.strokeStyle='#14502e';b.lineWidth=.005;b.beginPath();b.arc(dx+w*.11,sy+sh*.44,.009,0,6.3);b.stroke();
  // snow on awning/sills
  b.fillStyle='rgba(245,250,255,.95)';b.fillRect(x0-.004,by-h*.52-.003,w+.008,.005);
  b.fillStyle='rgba(255,180,90,.28)';b.beginPath();b.ellipse(gx+gw/2,by+.004,gw*.7,.012,0,0,6.3);b.fill();}
function bus(b,lights,R,x,by,flip){b.save();b.translate(x,by);b.scale(flip?-1:1,1);const w=.36,h=.125;
  b.fillStyle='rgba(20,20,40,.3)';b.beginPath();b.ellipse(0,.002,w*.52,.008,0,0,6.3);b.fill();
  b.fillStyle=lg(b,0,-h,0,0,[[0,'#d8262e'],[1,'#a01820']]);b.beginPath();b.roundRect(-w/2,-h,w,h-.012,.008);b.fill();
  b.fillStyle='#e8d8b0';b.fillRect(-w/2,-h*.5,w,.006);
  for(let r=0;r<2;r++)for(let i=0;i<8;i++){const wx=-w/2+.014+i*.039,wy=-h+.014+r*.052;b.fillStyle=rg(b,wx+.014,wy+.014,.026,[[0,'#fff1b8'],[1,'#ffb050']]);b.fillRect(wx,wy,.03,.03);
    if((i+r)%3===0){b.fillStyle='#2a1a18';b.beginPath();b.arc(wx+.014,wy+.026,.007,Math.PI,0);b.fill();}lights.push({x:x+(flip?-1:1)*(wx+.015),y:by+wy+.015,kind:2,size:.05,col:[.7,.4,.12],ph:R()*6,rate:1});}
  b.fillStyle='#f4eed8';b.fillRect(w/2-.05,-h+.004,.044,.012);b.fillStyle='#1a1a22';b.fillRect(w/2-.046,-h+.006,.036,.008);
  b.fillStyle='#fff4c8';b.beginPath();b.arc(w/2-.003,-.034,.007,0,6.3);b.fill();
  [-.12,.12].forEach(wxx=>{b.fillStyle='#15151c';b.beginPath();b.arc(wxx,-.012,.019,0,6.3);b.fill();b.fillStyle='#4a4a58';b.beginPath();b.arc(wxx,-.012,.009,0,6.3);b.fill();});
  b.fillStyle='rgba(248,252,255,.95)';b.beginPath();b.roundRect(-w/2+.004,-h-.007,w-.008,.012,.005);b.fill();b.restore();
  lights.push({x:x+(flip?-1:1)*.18,y:by-.034,kind:2,size:.18,col:[.9,.8,.5],ph:1,rate:1});}
function phonebox(b,lights,R,x,by,s){b.save();b.translate(x,by);b.scale(s,s);const w=.034,h=.09;
  b.fillStyle=lg(b,-w/2,0,w/2,0,[[0,'#8a1018'],[.5,'#d8262e'],[1,'#7a0e14']]);b.fillRect(-w/2,-h,w,h);
  b.beginPath();b.moveTo(-w/2-.002,-h);b.quadraticCurveTo(0,-h-.022,w/2+.002,-h);b.closePath();b.fill();
  b.fillStyle=rg(b,0,-h*.5,w*.9,[[0,'#fff1b8'],[1,'#ffb050']]);for(let r=0;r<3;r++)for(let c=0;c<2;c++)b.fillRect(-w/2+.003+c*(w-.006)/2+.001,-h+.012+r*.024,(w-.006)/2-.002,.02);
  b.fillStyle='#f4eed8';b.fillRect(-w/2,-h+.001,w,.006);b.fillStyle='rgba(248,252,255,.95)';b.beginPath();b.ellipse(0,-h-.011,w*.42,.005,0,0,6.3);b.fill();b.restore();
  lights.push({x,y:by-.05*s,kind:2,size:.22*s,col:[1,.4,.25],ph:2,rate:1});}
function singer(c,x,y,s,coat,scarf,hat,o){o=o||{};c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle=coat;c.beginPath();c.moveTo(-.2,0);c.lineTo(-.13,-.7);c.lineTo(.13,-.7);c.lineTo(.2,0);c.closePath();c.fill();
  c.fillStyle='#1a1418';c.fillRect(-.14,-.02,.12,.03);c.fillRect(.02,-.02,.12,.03);
  c.fillStyle=scarf;c.fillRect(-.14,-.78,.28,.1);c.fillRect(.06,-.7,.07,.3);
  c.fillStyle='#e8c8a8';c.beginPath();c.arc(0,-.9,.13,0,6.3);c.fill();c.fillStyle='#3a1a14';c.beginPath();c.ellipse(.02,-.86,.03,.04,0,0,6.3);c.fill();
  c.fillStyle=hat;c.beginPath();c.arc(0,-.95,.14,Math.PI,0);c.fill();c.fillRect(-.15,-.96,.3,.05);c.fillStyle='#f4f4ff';c.beginPath();c.arc(0,-1.1,.04,0,6.3);c.fill();
  c.fillStyle='#f4eed8';c.save();c.translate(.1,-.55);c.rotate(-.2);c.fillRect(0,0,.14,.18);c.restore();
  if(o.lantern){c.strokeStyle='#3a2a18';c.lineWidth=.02;c.beginPath();c.moveTo(-.12,-.55);c.lineTo(-.28,-.5);c.stroke();c.fillStyle='#ffd27a';c.fillRect(-.34,-.5,.1,.14);}
  c.restore();}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(19),lights=[];
  const by=.17;
  ridges(b,hw,[{y:-.02,a:.1,f:2.3,s:3,c:['#42527e','#2a3860'],cap:'rgba(218,230,252,.65)'}]);
  plain(b,hw,.04,.005,3,1,'#7886b8','#9eaad6');forest(b,hw,R,.065,.03,.055,['#151c44','#10163a'],.5);
  // Georgian steeple behind the street
  const sx=-.12,sy=.06;b.fillStyle='#38406e';b.fillRect(sx-.035,sy-.13,.07,.13);b.fillStyle='#424a7c';b.fillRect(sx-.028,sy-.21,.056,.08);poly(b,[[sx-.032,sy-.21],[sx,sy-.34],[sx+.032,sy-.21]]);b.fillStyle='#343c6a';b.fill();
  b.fillStyle='#f4ecd0';b.beginPath();b.arc(sx,sy-.17,.014,0,6.3);b.fill();lights.push({x:sx,y:sy-.17,kind:2,size:.1,col:[.7,.55,.25],ph:1,rate:1});
  b.fillStyle='rgba(235,242,255,.5)';poly(b,[[sx,sy-.34],[sx+.032,sy-.21],[sx+.012,sy-.21]]);b.fill();
  plain(b,hw,.1,.008,2.3,2.2,'#8896c8','#b0bce2');
  // the high street
  const br=['#7a3a30','#6a4a3a','#5a3a38','#74503a','#66423a'];
  for(let k=0;k<8;k++){const x=(k-3.5)*.255;if(Math.abs(x)>hw+.2)continue;shop(b,lights,R,x,by,.24,.15+(k%3)*.02,br[k%5],k);}
  pool(b,0,by-.03,.8,'255,170,80',.2);
  // bunting
  const bun=(x0,x1,y0,sag)=>{b.strokeStyle='#2a2018';b.lineWidth=.0015;b.beginPath();for(let k=0;k<=30;k++){const t=k/30;const x=x0+(x1-x0)*t,y=y0+Math.sin(t*Math.PI)*sag;k?b.lineTo(x,y):b.moveTo(x,y);}b.stroke();
    for(let k=0;k<22;k++){const t=(k+.5)/22,x=x0+(x1-x0)*t,y=y0+Math.sin(t*Math.PI)*sag;b.fillStyle=['#d02030','#f4f4ff','#2a8a54','#e8c040'][k%4];poly(b,[[x-.008,y],[x+.008,y],[x,y+.02]]);b.fill();}};
  bun(-hw-.05,-.1,-.06,.03);bun(-.1,hw+.05,-.06,.03);
  // red bus, phone box and a gas lamp
  bus(b,lights,R,hw>.5?.5:.06,.255,false);phonebox(b,lights,R,hw>.5?-.22:-.17,.236,1.1);
  const lx=hw>.5?-.04:.2;b.fillStyle='#16182a';b.fillRect(lx-.004,.04,.008,.2);b.fillRect(lx-.012,.23,.024,.01);b.fillStyle='#ffe9a8';b.fillRect(lx-.01,.01,.02,.03);b.fillStyle='#16182a';poly(b,[[lx-.016,.01],[lx,-.01],[lx+.016,.01]]);b.fill();
  lights.push({x:lx,y:.025,kind:2,size:.4,col:[.7,.45,.18],ph:2,rate:1},{x:lx,y:.025,kind:0,size:.016,col:[1,.9,.6],ph:1,rate:.7});pool(b,lx,.24,.3,'255,170,70',.3);
  // carol singers on the pavement
  const sg=hw>.5?-.52:-.05;
  singer(f,sg,.29,.14,'#4a2a3a','#d02030','#2a3c7a',{lantern:true});singer(f,sg+.07,.297,.15,'#2a3c4a','#e8c040','#8a2230');singer(f,sg+.145,.29,.135,'#5a3a2a','#2a8a54','#e8d8c0');singer(f,sg+.2,.3,.1,'#7a2a30','#f4f4ff','#d02030');
  pool(f,sg+.02,.26,.25,'255,180,90',.28);lights.push({x:sg-.036,y:.256,kind:2,size:.12,col:[1,.7,.3],ph:1,rate:1});
  bank(f,hw,R,.335,'#dfe6f6','#8f9ccc');
  const spf=Math.max(.5,Math.min(1,hw/.85));pineBig(f,-hw+.045,.345,.55*spf+.1,'#090d26','#0d1230','rgba(215,228,250,.8)');pineBig(f,hw-.02,.345,.65*spf+.1,'#090d26','#0d1230','rgba(215,228,250,.8)');
  return {back,front,lights};
}
