const THEME={id:'santa',name:'Santa is stuck',title:'A Slight Delay',sound:'tiptoe',
  sky:{c0:[.3,.34,.55],c1:[.07,.1,.28],c2:[.012,.02,.085],aA:[.4,.9,.8],aB:[.5,.4,.95],aurora:0,stars:1,moon:{on:1,x:-.45,y:.6}},
  card:{accent:['#ffd9a0','#d8553f'],solid:'#2c1018',headline:'Merry Christmas'},
  greeting:{msg:'Your presents are on the way. They are currently behind Santa, who is currently behind forty-one mince pies.'}};
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(12),lights=[],actors=[];
  ridges(b,hw,[{y:-.02,a:.09,f:2.4,s:3,c:['#40548a','#26346a'],cap:'rgba(220,232,255,.65)'}]);plain(b,hw,.04,.005,3,1,'#7f95cc','#a8bae4');forest(b,hw,R,.06,.04,.07,['#101c42','#0d1838'],.55);plain(b,hw,.1,.01,2.3,2.2,'#94a8d8','#c2d2f2');
  pool(b,0,.16,.55,'255,170,80',.3);
  // cottage
  const hx=.0,hw2=.215,gy=.17,ey=.0,py=-.175;
  b.fillStyle=lg(b,-hw2,0,hw2,0,[[0,'#a85a40'],[1,'#74362c']]);b.fillRect(hx-hw2,ey,2*hw2,gy-ey);b.strokeStyle='rgba(50,14,10,.3)';b.lineWidth=.0015;for(let j=0;j<12;j++){const y=ey+j*.0145;b.beginPath();b.moveTo(-hw2,y);b.lineTo(hw2,y);b.stroke();for(let i=0;i<14;i++){const x=-hw2+(i+(j%2)*.5)*.032;b.beginPath();b.moveTo(x,y);b.lineTo(x,y+.0145);b.stroke();}}
  const roof=c=>{c.fillStyle=lg(c,0,py,0,ey,[[0,'#ffffff'],[1,'#c4d4f4']]);c.beginPath();c.moveTo(-hw2-.04,ey+.012);c.lineTo(-.1,py);c.lineTo(.1,py);c.lineTo(hw2+.04,ey+.012);for(let k=0;k<=22;k++){const x=hw2+.04-(2*hw2+.08)*k/22;c.lineTo(x,ey+.012+(k%2?.016+.01*Math.sin(k*3):.004));}c.closePath();c.fill();};roof(b);
  // windows and door
  const win=x=>{b.fillStyle=rg(b,x,.09,.06,[[0,'#fff3c0'],[.6,'#ffc561'],[1,'#ff9a38']]);b.fillRect(x-.042,.045,.084,.07);b.strokeStyle='#fff4e0';b.lineWidth=.006;b.strokeRect(x-.042,.045,.084,.07);b.lineWidth=.003;b.beginPath();b.moveTo(x,.045);b.lineTo(x,.115);b.moveTo(x-.042,.08);b.lineTo(x+.042,.08);b.stroke();box(b,x-.05,.114,.1,.011,.004,'#fff');lights.push({x,y:.08,kind:2,size:.26,col:[.9,.55,.22],ph:x*9,rate:1});};win(-.135);win(.135);
  b.fillStyle='#1f6a44';b.beginPath();b.moveTo(-.04,gy);b.lineTo(-.04,.07);b.arc(0,.07,.04,Math.PI,0);b.lineTo(.04,gy);b.closePath();b.fill();b.strokeStyle='#fff4e0';b.lineWidth=.005;b.stroke();b.strokeStyle='#0f3a22';b.lineWidth=.012;b.beginPath();b.arc(0,.085,.02,0,6.3);b.stroke();b.fillStyle='#e02c3a';poly(b,[[0,.105],[-.012,.098],[-.012,.114]]);b.fill();poly(b,[[0,.105],[.012,.098],[.012,.114]]);b.fill();oval(b,.026,.125,.004,.004,'#ffd870');
  stringLights(b,lights,R,-hw2-.03,ey+.014,hw2+.03,ey+.014,.012,16,[[1,.2,.2],[1,.8,.25],[.3,.7,1],[.4,1,.5]],.017);
  // a trail of sooty dust, then the legs, then the chimney in front of them
  const cy=py-.075,cw=.062;
  const leg=(x,ph,say)=>actors.push({x,y:cy+.02,s:.2,box:[-.45,-1.05,.45,.2],hit:[-.2,-1,.2,.1],back:true,snd:'mmmf',sway:.24,rate:5.4,ph,kick:.4,jump:.02,say,draw:c=>{
    line(c,.23,'#c81e2c',0,.1,0,-.55);line(c,.05,'rgba(255,255,255,.16)',-.06,.05,-.06,-.5);box(c,-.16,-.66,.32,.14,.07,'#fff');box(c,-.115,-.86,.23,.24,.03,'#1a1a24');c.fillStyle='#1a1a24';c.beginPath();c.ellipse(.07,-.89,.21,.095,0,0,6.3);c.fill();box(c,-.14,-1.0,.41,.045,.02,'#3a3a4c');}});
  const moan=['Mmmf! MMMF!','It was only forty mince pies.','Can somebody push?','Tell nobody about this.','I can see a stocking from here.'];leg(-.026,0,moan);leg(.03,2.7,moan);
  f.fillStyle=lg(f,-cw,0,cw,0,[[0,'#b4614a'],[1,'#6f3228']]);f.fillRect(-cw,cy,2*cw,.1);f.strokeStyle='rgba(50,14,10,.4)';f.lineWidth=.002;for(let j=0;j<7;j++){const y=cy+j*.0145;f.beginPath();f.moveTo(-cw,y);f.lineTo(cw,y);f.stroke();for(let i=0;i<5;i++){const x=-cw+(i+(j%2)*.5)*.028;f.beginPath();f.moveTo(x,y);f.lineTo(x,Math.min(y+.0145,cy+.1));f.stroke();}}
  box(f,-cw-.012,cy-.004,2*cw+.024,.02,.004,'#8a4436');f.fillStyle='#fff';f.beginPath();f.moveTo(-cw-.016,cy);f.quadraticCurveTo(-cw,cy-.022,-.03,cy-.012);f.quadraticCurveTo(0,cy-.004,.03,cy-.013);f.quadraticCurveTo(cw,cy-.022,cw+.016,cy);f.quadraticCurveTo(.03,cy+.012,0,cy+.006);f.quadraticCurveTo(-.04,cy+.013,-cw-.016,cy);f.fill();
  oval(f,0,cy+.103,cw+.02,.012,'#f4f8ff');
  // the rescue party
  actors.push({x:-.165,y:.262,s:.2,box:[-.5,-1.32,.5,.04],draw:c=>reindeer(c,{mug:1,look:1}),snd:'snort',say:['Every. Single. Year.','I did say use the door.','I\'m on my break.'],sway:.018,rate:1.4,jump:.03});
  actors.push({x:.12,y:.268,s:.19,box:[-.55,-1.65,.82,.04],hit:[-.3,-1.2,.6,0],draw:c=>{line(c,.035,'#7a5230',.3,-.35,.36,-1.1);sign(c,.37,-1.1,.78,.5,['SANTA','STUCK','DAY 3'],{post:0});elf(c,{look:-1});},snd:'squeak',say:['We\'ve tried butter.','Has anyone got a very big shoehorn?','Technically this is a chimney problem.'],sway:.035,rate:2.4,ph:1});
  if(hw>.5){actors.push({x:-.45,y:.25,s:.19,box:[-.5,-1.32,.5,.04],draw:c=>reindeer(c,{look:1}),snd:'snort',say:['Not it.'],sway:.02,rate:1.2,ph:2});xmasTree(f,lights,R,.45,.27,.4,{garlands:3});}
  gift(f,-.045,.285,.05,.036,'#2a5ab0','#f4f4ff');gift(f,-.015,.29,.034,.022,'#2a8a54','#f0d060');
  bank(f,hw,R,.295,'#e4ecfb','#98aede');
  const sp=Math.max(.4,Math.min(1,hw/.85));if(hw>.4){pineBig(f,-hw+.045,.31,.7*sp+.1,'#081230','#0c183a','rgba(215,228,250,.8)');pineBig(f,hw-.02,.31,.8*sp+.1,'#081230','#0c183a','rgba(215,228,250,.8)');}
  return {back,front,lights,actors};
}
