const THEME={id:'penguins',name:'Penguin disco',title:'The Penguin Disco',sound:'disco',
  sky:{c0:[.42,.16,.5],c1:[.12,.07,.32],c2:[.02,.02,.1],aA:[.2,1,.8],aB:[1,.3,.8],aurora:.6,stars:1,moon:{on:0,x:.5,y:.62}},
  card:{accent:['#ffc2ea','#d85aa8'],solid:'#26123c',headline:'Merry Christmas'},
  greeting:{msg:'Wishing you a Christmas of terrible dancing, excellent snacks and absolutely no early nights.'}};
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(5),lights=[],actors=[];
  ridges(b,hw,[{y:-.01,a:.13,f:2,s:23,c:['#6a5aa8','#3a3478'],cap:'rgba(235,225,255,.75)'},{y:.02,a:.08,f:3.6,s:51,c:['#4c4690','#2a2a64'],cap:'rgba(220,215,255,.5)'}]);
  plain(b,hw,.04,.005,3,1,'#8f8ad0','#c2bcf0');
  // the glitter ball, hung from nowhere in particular, and its beams
  const by=-.36,br=.085;
  [['255,80,170',-.62],['90,220,255',-.3],['255,220,90',.02],['120,255,160',.34],['190,120,255',.66]].forEach(([col,a])=>{b.save();b.globalCompositeOperation='lighter';b.translate(0,by);b.rotate(a);b.fillStyle=lg(b,0,0,0,.72,[[0,`rgba(${col},.42)`],[1,`rgba(${col},0)`]]);poly(b,[[-.008,.05],[.008,.05],[.1,.72],[-.1,.72]]);b.fill();b.restore();});
  line(b,.003,'#cfd4f0',0,-1.2,0,by-br);
  b.save();b.beginPath();b.arc(0,by,br,0,6.3);b.clip();b.fillStyle='#39406e';b.fillRect(-br,by-br,2*br,2*br);
  for(let j=0;j<12;j++){const p0=-Math.PI/2+j*Math.PI/12,y0=by+br*Math.sin(p0),y1=by+br*Math.sin(p0+Math.PI/12),rw=br*Math.cos(p0+Math.PI/24);
    for(let i=0;i<14;i++){const x0=-rw*Math.cos(i*Math.PI/14),x1=-rw*Math.cos((i+1)*Math.PI/14),v=R();b.fillStyle=v>.86?'#ffffff':['#8fa4e0','#b7c6f4','#6d7cc0','#e8a6e0','#8fe0f0'][R()*5|0];b.fillRect(x0+.0008,y0+.0008,x1-x0-.0016,y1-y0-.0016);}}
  b.fillStyle=rg(b,-.03,by-.035,br*1.5,[[0,'rgba(255,255,255,.45)'],[.5,'rgba(255,255,255,0)'],[1,'rgba(10,5,40,.65)']]);b.fillRect(-br,by-br,2*br,2*br);b.restore();
  [[-.045,-.04],[.03,-.055],[.05,.02],[-.02,.045],[-.06,.015]].forEach((p,i)=>lights.push({x:p[0],y:by+p[1],kind:1,size:.1,col:[[1,.9,1],[.7,.95,1],[1,.8,.95]][i%3],ph:i*1.9,rate:3+i*.7}));
  for(let k=0;k<26;k++){const a=R()*6.3,r=.14+R()*.4;lights.push({x:Math.cos(a)*r,y:by+Math.sin(a)*r*.8,kind:0,size:.022,col:[[1,.4,.8],[.4,.9,1],[1,.9,.4],[.5,1,.6]][k%4],ph:R()*6.3,rate:2+R()*3});}
  // igloo nightclub
  const ig=(x,y,r)=>{oval(b,x,y,r*1.06,r*.12,'rgba(40,30,90,.4)');b.save();b.beginPath();b.arc(x,y,r,Math.PI,0);b.closePath();b.clip();b.fillStyle=rg(b,x-r*.4,y-r*.7,r*1.7,[[0,'#ffffff'],[.6,'#cfd6fa'],[1,'#8c8ed0']]);b.fillRect(x-r,y-r,2*r,r);b.strokeStyle='rgba(100,105,180,.45)';b.lineWidth=.0025;
      for(let j=1;j<6;j++){const yy=y-r*j/6;b.beginPath();b.moveTo(x-r,yy);b.lineTo(x+r,yy);b.stroke();for(let i=-6;i<7;i++){b.beginPath();const xx=x+(i+(j%2)*.5)*r*.24;b.moveTo(xx,yy);b.lineTo(xx,yy+r/6);b.stroke();}}b.restore();
    b.fillStyle='#2a1450';b.beginPath();b.arc(x,y,r*.38,Math.PI,0);b.closePath();b.fill();b.strokeStyle='#ff62b8';b.lineWidth=.006;b.beginPath();b.arc(x,y,r*.4,Math.PI,0);b.stroke();lights.push({x,y:y-r*.15,kind:2,size:.26,col:[.9,.25,.65],ph:1,rate:1});
    for(let k=0;k<=12;k++){const a=Math.PI*(1+k/12);lights.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,kind:0,size:.015,col:[[1,.4,.7],[.4,.9,1],[1,.9,.4]][k%3],ph:k*.8,rate:3});}};
  ig(0,.085,.15);
  const neon=(x,y)=>{b.save();b.translate(x,y);b.scale(.15,.15);sign(b,0,0,1.5,.36,['CLUB BRRR'],{post:0,bg:'#1c0d38',edge:'#ff62b8',ink:'#ffd0f0'});b.restore();lights.push({x,y:y-.027,kind:2,size:.22,col:[.6,.15,.42],ph:2,rate:1});};neon(0,-.075);
  // light-up dance floor in perspective
  const fy0=.105,fy1=.285,rows=6,cols=9,cc=['#ff5cae','#52d8ff','#ffd84a','#7dff9a','#b48aff'];plain(b,hw,.1,.004,2,1,'#b9b4ec','#e4e0ff');
  for(let j=0;j<rows;j++){const t0=j/rows,t1=(j+1)/rows,y0=fy0+(fy1-fy0)*t0**1.3,y1=fy0+(fy1-fy0)*t1**1.3,w0=.2+.13*t0**1.3,w1=.2+.13*t1**1.3;
    for(let i=0;i<cols;i++){const a=i/cols*2-1,z=(i+1)/cols*2-1;b.fillStyle=cc[(i*2+j*3)%5];b.globalAlpha=.55+.4*((i+j)%2);poly(b,[[a*w0,y0],[z*w0,y0],[z*w1,y1],[a*w1,y1]]);b.fill();b.globalAlpha=1;b.strokeStyle='#2a1c5c';b.lineWidth=.002;b.stroke();}}
  for(let k=0;k<5;k++)lights.push({x:(k-2)*.11,y:.17+(k%2)*.05,kind:2,size:.24,col:[[.5,.12,.32],[.1,.35,.45],[.45,.35,.08]][k%3],ph:k*1.3,rate:1});
  // the DJ and decks, up on a snow block
  const bk=[-.62,-.6,.62,.6];
  const dance=(x,y,s,o,say,m)=>actors.push({x,y,s,box:[-.5,-1.35,.5,.06],hit:[-.32,-1.02,.32,0],draw:c=>penguin(c,o),say,rate:6.2,snd:'squawk',...m});
  dance(0,.105,.115,{phones:1,shades:1,l:.9,r:-.9},['This one goes out to all the krill.','Any requests? No.','Wicked. Wicked. Flipper flipper.'],{sway:.07,back:true});
  box(f,-.085,.06,.17,.062,.008,'#1c1836');box(f,-.085,.06,.17,.008,.003,'#ff62b8');[-.045,.045].forEach(k=>{oval(f,k,.09,.024,.02,'#0c0a1c');oval(f,k,.09,.008,.007,'#52d8ff');});
  [-.135,.135].forEach(x=>{box(f,x-.034,.03,.068,.1,.008,'#15122c');oval(f,x,.092,.024,.024,'#3a3464');oval(f,x,.092,.011,.011,'#0c0a1c');oval(f,x,.05,.012,.012,'#3a3464');});
  dance(-.2,.2,.13,{hat:['#2f8fd8','#ffffff'],l:2.4,r:-.4},['I have been practising this since March.','Mind the flippers!'],{sway:.2,bob:.012});
  dance(.205,.195,.13,{santa:1,l:.4,r:-2.4},['Is it getting hot in here? I hope not.','Ho ho hold my drink.'],{sway:.2,bob:.012,ph:1.6});
  dance(-.085,.245,.15,{bow:1,l:2.6,r:-2.6},['Best. Iceberg. Ever.','I only know this one move.'],{sway:.12,bob:.022,ph:.8});
  dance(.09,.25,.15,{shades:1,scarf:'#ffd84a',l:.3,r:-2.7},['Stayin\' a-fish.','I\'m too cool. Literally.'],{sway:.26,bob:.008,ph:2.4});
  if(hw>.5){dance(-.42,.22,.14,{scarf:'#7dff9a',look:1},['I\'m just here for the buffet.'],{sway:.06});dance(.43,.22,.14,{hat:['#ff5cae','#ffd84a'],look:-1},['Is this the queue for the fish?'],{sway:.06,ph:1});}
  bank(f,hw,R,.3,'#e6e2ff','#9a92d6');
  return {back,front,lights,actors};
}
