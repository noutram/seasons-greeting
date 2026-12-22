const THEME={id:'german',name:'Christmas Snowfall Weihnachtsmarkt',title:'Weihnachtsmarkt',sound:'market',
  sky:{c0:[.24,.26,.44],c1:[.06,.08,.22],c2:[.012,.02,.075],aA:[.4,.9,.8],aB:[.6,.4,.95],aurora:.1,stars:1,moon:{on:1,x:.5,y:.62}},
  card:{accent:['#ffe0a0','#c8903a'],backing:'rgba(34,12,10,.64)',kicker:'Weihnachtsmarkt',headline:'Frohe Weihnachten',title:['#fff3d0','#ffc060']},
  greeting:{msg:'Fröhliche Weihnachten und ein glückliches neues Jahr! Mit Glühwein, Lebkuchen und Kerzenschein.'}};
function fachwerk(b,lights,R,x,by,w,h,wall,roofH,k){const x0=x-w/2,beam='#3a2418';
  b.fillStyle=wall;b.fillRect(x0,by-h,w,h);b.fillStyle=lg(b,x0,0,x0+w,0,[[0,'rgba(255,255,255,.06)'],[1,'rgba(0,0,30,.4)']]);b.fillRect(x0,by-h,w,h);
  b.strokeStyle=beam;b.lineWidth=.006;b.strokeRect(x0,by-h,w,h);
  [h*.5].forEach(y=>{b.beginPath();b.moveTo(x0,by-y);b.lineTo(x0+w,by-y);b.stroke();});
  const cols=Math.max(2,Math.round(w/.05)),cw=w/cols;b.lineWidth=.004;
  for(let i=1;i<cols;i++){b.beginPath();b.moveTo(x0+i*cw,by-h);b.lineTo(x0+i*cw,by);b.stroke();}
  for(let r=0;r<2;r++){for(let i=0;i<cols;i+=2){b.beginPath();b.moveTo(x0+i*cw,by-r*h*.5);b.lineTo(x0+(i+1)*cw,by-(r+1)*h*.5);b.stroke();}}
  // windows
  for(let r=0;r<2;r++)for(let i=0;i<cols;i++){if((i+r+k)%2===0)continue;const wx=x0+i*cw+cw*.2,ww=cw*.6,wy=by-(r+1)*h*.5+h*.1,wh=h*.28;
    b.fillStyle=R()<.85?rg(b,wx+ww/2,wy+wh/2,ww,[[0,'#fff1b8'],[.6,'#ffc561'],[1,'#ff8f2e']]):'#171a32';b.fillRect(wx,wy,ww,wh);b.strokeStyle='#1a0e08';b.lineWidth=.0028;b.strokeRect(wx,wy,ww,wh);
    b.fillStyle=['#2a5a46','#8a2230','#2a3c7a'][(i+k)%3];b.fillRect(wx-ww*.2,wy,ww*.18,wh);b.fillRect(wx+ww*1.02,wy,ww*.18,wh);
    lights.push({x:wx+ww/2,y:wy+wh/2,kind:2,size:.1,col:[.6,.36,.12],ph:R()*6,rate:1});}
  b.fillStyle=beam;poly(b,[[x0-.015,by-h+.002],[x,by-h-roofH],[x0+w+.015,by-h+.002]]);b.fill();
  b.fillStyle=lg(b,0,by-h-roofH,0,by-h,[[0,'#f6faff'],[1,'#c6d6f4']]);b.beginPath();b.moveTo(x0-.022,by-h+.008);b.lineTo(x,by-h-roofH-.006);b.lineTo(x0+w+.022,by-h+.008);for(let j=0;j<=8;j++)b.lineTo(x0+w+.022-(w+.044)*j/8,by-h+.008+(j%2?.01:.002));b.closePath();b.fill();
  b.fillStyle=rg(b,x,by-h-roofH*.45,.02,[[0,'#fff1b8'],[1,'#ff9433']]);b.beginPath();b.arc(x,by-h-roofH*.4,.011,0,6.3);b.fill();b.strokeStyle=beam;b.lineWidth=.003;b.stroke();}
function star(b,lights,R,x,y,r,col){b.beginPath();for(let k=0;k<16;k++){const rr=k%2?r*.5:r,a=-Math.PI/2+k*Math.PI/8;b.lineTo(x+Math.cos(a)*rr*(k%4===0?1:.78),y+Math.sin(a)*rr*(k%4===0?1:.78));}b.closePath();
  b.fillStyle=rg(b,x,y,r,[[0,'#fffbe0'],[1,col]]);b.fill();b.strokeStyle='#4a3a20';b.lineWidth=.0012;b.stroke();lights.push({x,y,kind:1,size:r*7,col:[1,.9,.5],ph:R()*6,rate:.8},{x,y,kind:2,size:r*9,col:[.8,.55,.2],ph:R()*6,rate:1});}
function stall(f,lights,R,x,by,w,h,k){const x0=x-w/2;
  f.fillStyle='#2a1810';f.fillRect(x0+.004,by-h,.006,h);f.fillRect(x0+w-.01,by-h,.006,h);
  f.fillStyle=rg(f,x,by-h*.45,w*.7,[[0,'#ffd88a'],[.7,'#c8742a'],[1,'#5a2e14']]);f.fillRect(x0+.01,by-h*.82,w-.02,h*.82);
  // goods on the counter
  for(let i=0;i<6;i++){const gx=x0+.02+i*(w-.04)/6;f.fillStyle=['#8a3a28','#d8a050','#c83030','#e8d8b0','#4a6a3a','#e8b838'][(i+k)%6];f.beginPath();f.roundRect(gx,by-h*.4-(i%2)*.006,(w-.04)/7,.014,.003);f.fill();}
  f.fillStyle=lg(f,0,by-h*.3,0,by,[[0,'#6a4426'],[1,'#3a2414']]);f.fillRect(x0-.004,by-h*.28,w+.008,h*.28);f.fillStyle='rgba(255,230,190,.5)';f.fillRect(x0-.004,by-h*.29,w+.008,.004);
  // striped roof
  const n=8,rw=(w+.03)/n,ry=by-h;for(let i=0;i<n;i++){f.fillStyle=i%2?'#f2ead8':'#b8202e';poly(f,[[x0-.015+i*rw,ry],[x0-.015+(i+1)*rw,ry],[x+(i+1-n/2)*rw*.18,ry-.034],[x+(i-n/2)*rw*.18,ry-.034]]);f.fill();}
  f.fillStyle='rgba(245,250,255,.95)';f.beginPath();f.moveTo(x0-.02,ry+.003);f.lineTo(x+w*.12,ry-.044);f.lineTo(x+w*.12+.01,ry-.04);f.lineTo(x0+w+.02,ry+.003);for(let j=0;j<=8;j++)f.lineTo(x0+w+.02-(w+.04)*j/8,ry+.003+(j%2?.008:.001));f.closePath();f.fill();
  for(let i=0;i<5;i++){const gx=x0+.012+i*(w-.024)/4;f.fillStyle=['#c83030','#e8b838','#d8d8e8'][i%3];f.beginPath();f.moveTo(gx,ry+.002);f.lineTo(gx+.008,ry+.026);f.lineTo(gx-.008,ry+.026);f.closePath();f.fill();}
  stringLights(f,lights,R,x0-.01,ry+.006,x0+w+.01,ry+.006,.008,6,[[1,.8,.4],[1,.95,.7]],.011);
  lights.push({x:x-w*.2,y:by-h*.5,smoke:true,scale:.45},{x,y:by-h*.5,kind:2,size:.26,col:[1,.62,.25],ph:R()*6,rate:1});}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(23),lights=[];
  const by=.15;
  ridges(b,hw,[{y:-.015,a:.1,f:2.4,s:31,c:['#3c4a7c','#26325c'],cap:'rgba(215,226,252,.65)'}]);
  plain(b,hw,.04,.005,3,1,'#7684b6','#9ca8d4');forest(b,hw,R,.065,.03,.06,['#141a42','#10163a'],.5);
  // church with a clock tower
  const chx=-.02,cy=.05;b.fillStyle='#38406e';b.fillRect(chx-.07,cy-.12,.14,.12);poly(b,[[chx-.08,cy-.12],[chx,cy-.2],[chx+.08,cy-.12]]);b.fillStyle='#2a3060';b.fill();
  b.fillStyle='#3e4678';b.fillRect(chx+.02,cy-.3,.06,.3);poly(b,[[chx+.012,cy-.3],[chx+.05,cy-.48],[chx+.088,cy-.3]]);b.fillStyle='#343c6c';b.fill();
  b.fillStyle='#f4ecd0';b.beginPath();b.arc(chx+.05,cy-.24,.016,0,6.3);b.fill();b.strokeStyle='#2a2010';b.lineWidth=.002;b.beginPath();b.moveTo(chx+.05,cy-.24);b.lineTo(chx+.05,cy-.252);b.moveTo(chx+.05,cy-.24);b.lineTo(chx+.058,cy-.238);b.stroke();lights.push({x:chx+.05,y:cy-.24,kind:2,size:.1,col:[.7,.55,.25],ph:1,rate:1});
  b.fillStyle='rgba(235,242,255,.55)';poly(b,[[chx+.05,cy-.48],[chx+.088,cy-.3],[chx+.07,cy-.3]]);b.fill();
  [-.05,-.02,.0].forEach((o,i)=>{b.fillStyle='#ffd27a';b.fillRect(chx+o-.012,cy-.08,.008,.03);});lights.push({x:chx-.03,y:cy-.06,kind:2,size:.1,col:[.6,.4,.15],ph:2,rate:1});
  plain(b,hw,.09,.008,2.3,2.2,'#8a96c6','#aeb8de');
  // row of half-timbered houses
  const wall=['#c9b896','#b8a888','#d4c4a4','#c0b090','#d0c0a0'];
  for(let k=0;k<8;k++){const x=(k-3.5)*.25;if(Math.abs(x)>hw+.2||Math.abs(x)<.0)continue;fachwerk(b,lights,R,x,by,.22,.14+(k%3)*.025,wall[k%5],.1+(k%2)*.03,k);}
  pool(b,0,.12,.7,'255,170,80',.22);
  // Herrnhuter stars strung over the square
  stringLights(b,lights,R,-hw-.05,-.05,hw+.05,-.06,.05,0,[[1,.8,.4]],.01);
  for(let k=-3;k<=3;k++){const x=k*.2;if(Math.abs(x)>hw)continue;star(b,lights,R,x,-.02+Math.sin((x+hw)/(2*hw)*Math.PI)*.04,.017+(k%2?.004:0),k%2?'#ffe9a0':'#f2c050');}
  // market stalls
  for(let k=0;k<5;k++){const x=-.5+k*.19+(k>2?.22:0);if(Math.abs(x)>hw+.1||(x>-.05&&x<.28))continue;stall(f,lights,R,x,.255,.15,.088,k);}
  // the big tree
  xmasTree(b,lights,R,.17,.22,.42,{garlands:3,star:true,pal:[[1,.85,.5],[1,.95,.75],[1,.7,.35]],bauble:['#c82030','#e8b32c','#f2ead8','#2a5a46'],rope:'rgba(235,200,120,.9)'});
  // gingerbread hearts hanging by a stall
  const hh=(x,y)=>{f.fillStyle='#7a3e1c';f.beginPath();f.moveTo(x,y+.014);f.bezierCurveTo(x-.02,y-.002,x-.006,y-.016,x,y-.006);f.bezierCurveTo(x+.006,y-.016,x+.02,y-.002,x,y+.014);f.fill();f.strokeStyle='#f4ead8';f.lineWidth=.0015;f.stroke();};
  [-.3,-.26,.38,.42].forEach((x,i)=>{if(Math.abs(x)<hw)hh(x,.205+(i%2)*.006);});
  bank(f,hw,R,.3,'#e0e6f6','#9aa4cc');
  pineBig(f,-hw+.045,.31,.6*Math.max(.5,Math.min(1,hw/.85))+.1,'#0a0e28','#0e1434','rgba(215,228,250,.8)');pineBig(f,hw-.02,.31,.7*Math.max(.5,Math.min(1,hw/.85))+.1,'#0a0e28','#0e1434','rgba(215,228,250,.8)');
  return {back,front,lights};
}
