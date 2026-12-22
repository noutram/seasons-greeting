const THEME={id:'alpine',name:'Christmas Snowfall Alpine',title:'Alpine Christmas',sound:'alps',
  sky:{c0:[.66,.38,.46],c1:[.2,.14,.36],c2:[.03,.04,.14],aA:[.4,.9,.8],aB:[.6,.4,.95],aurora:.12,stars:1,moon:{on:1,x:.45,y:.64}},
  card:{accent:['#ffd6c0','#d88a70'],backing:'rgba(28,12,26,.62)',kicker:'Hoch in den Alpen',headline:'Merry Christmas',title:['#fff0e6','#ffb8a0']},
  greeting:{msg:'Wishing you a sparkling Christmas high in the mountains: fresh powder, a roaring fire and Glühwein to warm the evening.'}};
function peak(b,R,x,base,w,h,lit,shade,seed){const pts=[];const n=26;
  for(let i=0;i<=n;i++){const t=i/n,xx=x-w/2+w*t,tri=1-Math.abs(2*t-1),sh=Math.pow(tri,1.25),j=(ridge(t*5,2.2,seed)-.5)*.14*Math.min(1,tri*3);pts.push([xx,base-h*Math.max(0,sh+j*tri)]);}
  b.beginPath();b.moveTo(x-w/2,base+.1);pts.forEach(p=>b.lineTo(p[0],p[1]));b.lineTo(x+w/2,base+.1);b.closePath();b.fillStyle=lg(b,0,base-h,0,base,[[0,shade[0]],[1,shade[1]]]);b.fill();
  b.save();b.clip();let ai=0;pts.forEach((p,i)=>{if(p[1]<pts[ai][1])ai=i;});const ap=pts[ai];
  b.fillStyle=lg(b,x-w*.3,ap[1],x,base,[[0,lit[0]],[1,lit[1]]]);b.beginPath();b.moveTo(ap[0],ap[1]);for(let i=ai;i>=0;i--)b.lineTo(pts[i][0],pts[i][1]);b.lineTo(x-w/2,base+.1);b.lineTo(ap[0]+w*.05,base+.1);
  for(let k=0;k<7;k++){b.lineTo(ap[0]+w*(.02+.03*Math.sin(k*2.3)),ap[1]+(base-ap[1])*(1-k/7)+.0);}b.closePath();b.fill();
  b.strokeStyle='rgba(30,30,80,.35)';b.lineWidth=.0022;for(let k=0;k<9;k++){let px=ap[0]+(R()-.5)*w*.1,py=ap[1]+(k+1)*(base-ap[1])*.08;b.beginPath();b.moveTo(px,py);for(let s=0;s<5;s++){px+=(R()-.3)*w*.04;py+=(base-ap[1])*.05;b.lineTo(px,py);}b.stroke();}
  b.fillStyle=lg(b,0,base-h*.4,0,base+.02,[[0,'rgba(210,200,230,0)'],[1,'rgba(220,210,235,.55)']]);b.fillRect(x-w/2,base-h*.4,w,h*.4+.1);b.restore();return ap;}
function chalet(b,lights,R,x,by,w,h){const x0=x-w/2;
  b.fillStyle=lg(b,x0,0,x0+w,0,[[0,'#3a2216'],[.5,'#5a3a22'],[1,'#3a2216']]);b.fillRect(x0,by-h,w,h);
  b.strokeStyle='rgba(0,0,0,.35)';b.lineWidth=.0016;for(let r=0;r<h/.011;r++){b.beginPath();b.moveTo(x0,by-h+r*.011);b.lineTo(x0+w,by-h+r*.011);b.stroke();}
  // upper gable
  const gh=w*.34;b.fillStyle='#4a2e1a';poly(b,[[x0+.01,by-h],[x,by-h-gh],[x0+w-.01,by-h]]);b.fill();
  b.fillStyle='#2a1a10';poly(b,[[x0-.05,by-h+.004],[x,by-h-gh-.02],[x0+w+.05,by-h+.004]]);b.fill();
  b.fillStyle=lg(b,0,by-h-gh-.03,0,by-h+.01,[[0,'#f8fbff'],[1,'#c4d4f2']]);b.beginPath();b.moveTo(x0-.06,by-h+.014);b.lineTo(x,by-h-gh-.036);b.lineTo(x0+w+.06,by-h+.014);for(let j=0;j<=12;j++)b.lineTo(x0+w+.06-(w+.12)*j/12,by-h+.014+(j%2?.014:.003));b.closePath();b.fill();
  // gable window with a heart
  b.fillStyle=rg(b,x,by-h-gh*.35,.03,[[0,'#fff1b8'],[1,'#ff9433']]);b.fillRect(x-.016,by-h-gh*.5,.032,.034);b.strokeStyle='#1a0e08';b.lineWidth=.003;b.strokeRect(x-.016,by-h-gh*.5,.032,.034);lights.push({x,y:by-h-gh*.33,kind:2,size:.12,col:[1,.62,.25],ph:1,rate:1});
  // balcony with carved rail
  const bal=by-h*.55;b.fillStyle='#6a4426';b.fillRect(x0-.025,bal,w+.05,.007);b.fillStyle='rgba(245,250,255,.9)';b.fillRect(x0-.025,bal-.004,w+.05,.005);
  b.strokeStyle='#6a4426';b.lineWidth=.003;for(let k=0;k<=18;k++){const xx=x0-.02+(w+.04)*k/18;b.beginPath();b.moveTo(xx,bal);b.lineTo(xx,bal-.026);b.stroke();}b.fillStyle='#6a4426';b.fillRect(x0-.025,bal-.028,w+.05,.004);
  for(let k=0;k<5;k++){const xx=x0+.02+(w-.04)*k/4;b.fillStyle=['#d02030','#e8c040','#d02030'][k%3];b.beginPath();b.arc(xx,bal-.034,.005,0,6.3);b.fill();}
  // windows with shutters
  [[.14,.0],[.62,.0]].forEach(p=>{const wx=x0+w*p[0],ww=w*.22,wy=by-h*.88,wh=h*.3;b.fillStyle=rg(b,wx+ww/2,wy+wh/2,ww,[[0,'#fff1b8'],[.6,'#ffc561'],[1,'#ff8f2e']]);b.fillRect(wx,wy,ww,wh);b.strokeStyle='#1a0e08';b.lineWidth=.003;b.strokeRect(wx,wy,ww,wh);b.beginPath();b.moveTo(wx+ww/2,wy);b.lineTo(wx+ww/2,wy+wh);b.stroke();
    b.fillStyle='#8a2230';b.fillRect(wx-ww*.34,wy,ww*.3,wh);b.fillRect(wx+ww*1.04,wy,ww*.3,wh);b.fillStyle='#f4ead8';[wx-ww*.19,wx+ww*1.19].forEach(hx=>{b.beginPath();b.arc(hx-.002,wy+wh*.36,.004,0,6.3);b.arc(hx+.002,wy+wh*.36,.004,0,6.3);b.fill();poly(b,[[hx-.006,wy+wh*.4],[hx+.006,wy+wh*.4],[hx,wy+wh*.5]]);b.fill();});
    lights.push({x:wx+ww/2,y:wy+wh/2,kind:2,size:.22,col:[1,.62,.25],ph:R()*6,rate:1});});
  // ground floor: big glowing windows and door
  [[.1],[.64]].forEach(p=>{const wx=x0+w*p[0],ww=w*.26,wy=by-h*.38,wh=h*.3;b.fillStyle=rg(b,wx+ww/2,wy+wh/2,ww,[[0,'#fff1b8'],[.6,'#ffc561'],[1,'#ff8f2e']]);b.fillRect(wx,wy,ww,wh);b.strokeStyle='#1a0e08';b.lineWidth=.003;b.strokeRect(wx,wy,ww,wh);b.beginPath();b.moveTo(wx+ww/2,wy);b.lineTo(wx+ww/2,wy+wh);b.moveTo(wx,wy+wh/2);b.lineTo(wx+ww,wy+wh/2);b.stroke();lights.push({x:wx+ww/2,y:wy+wh/2,kind:2,size:.26,col:[1,.62,.25],ph:R()*6,rate:1});});
  const dx=x-w*.07,dw=w*.14;b.fillStyle='#2a160c';b.beginPath();b.roundRect(dx,by-h*.4,dw,h*.4,.004);b.fill();b.strokeStyle='#14502e';b.lineWidth=.005;b.beginPath();b.arc(x,by-h*.3,.011,0,6.3);b.stroke();b.fillStyle='#d3202f';b.beginPath();b.arc(x,by-h*.3+.011,.003,0,6.3);b.fill();
  b.fillStyle='rgba(255,180,90,.3)';b.fillRect(dx-.01,by-.003,dw+.02,.007);
  b.fillStyle='#3a2414';b.fillRect(x0+w*.78,by-h-gh*.8,.02,.05);lights.push({x:x0+w*.78+.01,y:by-h-gh*.8,smoke:true,scale:1});
  stringLights(b,lights,R,x0-.05,by-h+.016,x0+w+.05,by-h+.016,.016,16,[[1,.3,.3],[1,.85,.4],[.4,.8,1],[.4,1,.6]],.013);
  // firewood stack
  for(let r=0;r<4;r++)for(let k=0;k<7-r;k++){b.fillStyle=['#7a5030','#6a4426','#8a6038'][(r+k)%3];b.beginPath();b.arc(x0+.006+k*.011+r*.0055,by-.005-r*.0095,.0052,0,6.3);b.fill();}
  b.fillStyle='rgba(245,250,255,.9)';b.fillRect(x0-.002,by-.045,.08,.006);}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(67),lights=[];
  const sp=Math.max(.55,Math.min(1,hw/.85)),X=v=>v*sp;
  // the range
  peak(b,R,X(-.55),.06,.9,.5,['#f6bccb','#e69aa8'],['#6a62a8','#4a4688'],5);
  peak(b,R,X(.45),.06,.8,.36,['#f2b0c0','#dc92a4'],['#5e5aa0','#433f80'],19);
  peak(b,R,X(-.05),.07,.7,.62,['#f8c8d4','#ec9fb0'],['#5a56a0','#3c3a78'],11);
  peak(b,R,X(.9),.07,.7,.3,['#eeb0c0','#d890a4'],['#585294','#3a3674'],27);
  // low cloud band
  b.fillStyle=lg(b,0,-.02,0,.1,[[0,'rgba(230,200,225,0)'],[.5,'rgba(235,210,230,.42)'],[1,'rgba(235,215,235,0)']]);b.fillRect(-hw-.1,-.02,2*hw+.2,.12);
  plain(b,hw,.075,.008,3,1,'#8a82b8','#b0a8d4');forest(b,hw,R,.095,.035,.07,['#1a1c4a','#14163e'],.55);
  // onion-dome chapel
  const cx=X(-.55),cy=.12;b.fillStyle='#e8dcc8';b.fillRect(cx-.03,cy-.05,.06,.05);b.fillStyle='#e8dcc8';b.fillRect(cx+.03,cy-.1,.02,.1);
  b.fillStyle='#3a5a4a';b.beginPath();b.moveTo(cx+.026,cy-.1);b.bezierCurveTo(cx+.018,cy-.13,cx+.03,cy-.14,cx+.04,cy-.17);b.bezierCurveTo(cx+.05,cy-.14,cx+.062,cy-.13,cx+.054,cy-.1);b.closePath();b.fill();
  b.fillStyle='#d8caa8';poly(b,[[cx-.035,cy-.05],[cx,cy-.082],[cx+.035,cy-.05]]);b.fill();b.fillStyle='#ffd27a';b.fillRect(cx-.01,cy-.036,.01,.02);lights.push({x:cx-.005,y:cy-.026,kind:2,size:.1,col:[.7,.5,.2],ph:1,rate:1});
  plain(b,hw,.14,.01,2.3,2.2,'#a8a0d0','#cfc8e8');
  // the chalet and its tree
  const chx=X(.14);pool(b,chx,.17,.7,'255,160,70',.26);chalet(b,lights,R,chx,.205,.3,.15);
  xmasTree(b,lights,R,chx+.26,.24,.3,{garlands:2,star:true});xmasTree(b,lights,R,chx-.24,.235,.22,{garlands:2,star:true});
  // skis and a sled
  b.strokeStyle='#2a3a8a';b.lineWidth=.004;[[-.17,0],[-.155,0]].forEach(p=>{b.beginPath();b.moveTo(chx+p[0],.235);b.lineTo(chx+p[0]+.014,.17);b.stroke();});b.strokeStyle='#8a2230';b.beginPath();b.moveTo(chx-.2,.235);b.lineTo(chx-.186,.17);b.stroke();
  b.strokeStyle='#5a3a22';b.lineWidth=.004;b.beginPath();b.moveTo(chx+.1,.24);b.lineTo(chx+.17,.24);b.moveTo(chx+.1,.228);b.lineTo(chx+.17,.228);b.stroke();b.fillStyle='#b0222e';b.fillRect(chx+.1,.222,.07,.006);
  // ski tracks down the slope
  b.strokeStyle='rgba(120,130,190,.45)';b.lineWidth=.0022;for(const o of[-.004,.004]){b.beginPath();b.moveTo(X(-.2)+o,.14);b.bezierCurveTo(X(-.3)+o,.2,X(-.05)+o,.22,X(-.2)+o,.3);b.stroke();}
  bank(f,hw,R,.3,'#f0e6f2','#a8a0cc');
  pineBig(f,-hw+.045,.31,.75*sp+.1,'#0c1030','#101638','rgba(225,226,250,.8)');pineBig(f,hw-.02,.31,.85*sp+.1,'#0c1030','#101638','rgba(225,226,250,.8)');
  return {back,front,lights};
}
