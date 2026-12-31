const THEME={id:'london',name:'Fireworks over London',title:'Happy New Year',sound:'auld',falls:'none',
  sky:{c0:[.17,.13,.3],c1:[.045,.05,.17],c2:[.01,.015,.06],aA:[.4,.5,.9],aB:[.5,.4,.95],aurora:0,stars:.7,moon:{on:0,x:-.4,y:.62}},
  card:{accent:['#ffe08a','#d99a2b'],solid:'#10163a',headline:'Happy New Year'},
  ui:{hint:'Tap the sky to set off a firework.',shut:'Back to the fireworks'},
  greeting:{msg:'Wishing you a very happy New Year, with a sky full of good things in 2027.'}};
const STONE=[[0,'#5a3c1e'],[.45,'#e0b062'],[1,'#6b4824']];
function windows(b,R,x,y,w,h,p,col){b.fillStyle=col;for(let j=0;j<h/.0105-1;j++)for(let i=0;i<w/.0085-1;i++)if(R()<p)b.fillRect(x+.003+i*.0085,y+.005+j*.0105,.0042,.0055);}
function parliament(b,R,x0,x1,base){const h=.085,n=Math.round((x1-x0)/.026),s=(x1-x0)/n;
  b.fillStyle=lg(b,0,base-h,0,base,[[0,'#6e4a26'],[1,'#d8a658']]);b.fillRect(x0,base-h,x1-x0,h);
  for(let k=0;k<=n;k++){const x=x0+k*s;b.fillStyle='#a87a3e';b.fillRect(x-.003,base-h-.012,.006,h+.012);poly(b,[[x-.004,base-h-.011],[x,base-h-.028],[x+.004,base-h-.011]]);b.fill();
    if(k<n){for(let j=0;j<3;j++){b.fillStyle=R()<.72?'#ffe3a0':'#4a3018';for(let i=0;i<2;i++){b.beginPath();b.roundRect(x+s*(.22+i*.32),base-h+.01+j*.025,s*.22,.017,[.003,.003,0,0]);b.fill();}}}}
  b.fillStyle='#2a2c4a';poly(b,[[x0,base-h],[x0+.01,base-h-.01],[x1-.01,base-h-.01],[x1,base-h]]);b.fill();}
function bigBen(b,lights,x,base,h){const w=h*.112,Y=k=>base-h*k,rect=(k,W,a,z)=>{b.fillStyle=lg(b,x-W/2,0,x+W/2,0,STONE);b.fillRect(x-W/2,Y(z),W,h*(z-a));};
  rect(0,w,0,.62);b.fillStyle=lg(b,0,Y(.62),0,Y(0),[[0,'rgba(40,20,20,.25)'],[1,'rgba(255,225,150,.3)']]);b.fillRect(x-w/2,Y(.62),w,h*.62);
  b.fillStyle='rgba(70,42,16,.6)';for(let i=1;i<6;i++)b.fillRect(x-w/2+i*w/6-.0008,Y(.61),.0016,h*.61);for(let j=0;j<8;j++){b.fillStyle='rgba(70,42,16,.55)';b.fillRect(x-w/2,Y(.08+j*.07),w,.0022);b.fillStyle='rgba(255,236,170,.5)';b.fillRect(x-w/2,Y(.08+j*.07)+.0022,w,.0012);}
  rect(0,w*1.2,.62,.775);b.fillStyle='#ffdf94';b.fillRect(x-w*.64,Y(.63),w*1.28,.003);b.fillRect(x-w*.64,Y(.78),w*1.28,.003);
  const cy=Y(.698),r=w*.47;b.fillStyle='#3a2a18';b.beginPath();b.arc(x,cy,r*1.12,0,6.3);b.fill();b.fillStyle=rg(b,x,cy,r,[[0,'#fffdf0'],[.8,'#fff2c4'],[1,'#ffd985']]);b.beginPath();b.arc(x,cy,r,0,6.3);b.fill();
  for(let k=0;k<12;k++){const a=k*Math.PI/6;line(b,.0014,'#2a2238',x+Math.cos(a)*r*.78,cy+Math.sin(a)*r*.78,x+Math.cos(a)*r*.92,cy+Math.sin(a)*r*.92);}
  line(b,.0032,'#1c1830',x,cy,x,cy-r*.5);line(b,.002,'#1c1830',x,cy+r*.1,x,cy-r*.8);   // midnight, on the dot
  lights.push({x,y:cy,kind:2,size:.2,col:[.8,.65,.32],ph:1,rate:1});
  rect(0,w*1.02,.775,.825);b.fillStyle='#ffe9ac';for(let i=0;i<5;i++){b.beginPath();b.roundRect(x-w*.42+i*w*.18,Y(.818),w*.11,h*.036,[.003,.003,0,0]);b.fill();}
  const roof=lg(b,x-w*.6,0,x+w*.6,0,[[0,'#1c2344'],[.45,'#58658e'],[1,'#1a2040']]);b.fillStyle=roof;poly(b,[[x-w*.6,Y(.825)],[x+w*.6,Y(.825)],[x+w*.27,Y(.892)],[x-w*.27,Y(.892)]]);b.fill();
  rect(0,w*.5,.892,.918);b.fillStyle='#fff0b8';for(let i=0;i<3;i++)b.fillRect(x-w*.19+i*w*.145,Y(.914),w*.09,h*.019);lights.push({x,y:Y(.905),kind:2,size:.08,col:[.9,.75,.35],ph:2,rate:1});
  b.fillStyle=roof;poly(b,[[x-w*.3,Y(.918)],[x+w*.3,Y(.918)],[x,Y(1)]]);b.fill();line(b,.002,'#ffdf94',x,Y(.995),x,Y(1.025));
  b.fillStyle='#c8964c';[-1,1].forEach(k=>{poly(b,[[x+k*w*.62-.004,Y(.775)],[x+k*w*.62,Y(.84)],[x+k*w*.62+.004,Y(.775)]]);b.fill();});}
function londonEye(b,lights,x,cy,r,base){line(b,.007,'#8f9ccc',x,cy,x-r*.42,base);line(b,.007,'#8f9ccc',x,cy,x+r*.42,base);line(b,.0025,'#6c79ac',x,cy,x+r*.7,base);
  for(let k=0;k<32;k++){const a=k/32*6.2832;line(b,.0011,'rgba(190,210,255,.42)',x,cy,x+Math.cos(a)*r,cy+Math.sin(a)*r);}
  [[1,.005,'#d8e4ff'],[.945,.0025,'#93a4da']].forEach(([k,w,c])=>{b.strokeStyle=c;b.lineWidth=w;b.beginPath();b.arc(x,cy,r*k,0,6.3);b.stroke();});oval(b,x,cy,.011,.011,'#e6eeff');
  for(let k=0;k<32;k++){const a=k/32*6.2832,X=x+Math.cos(a)*r*1.055,Y=cy+Math.sin(a)*r*1.055;oval(b,X,Y,.0075,.0055,'#cfe2ff',a);lights.push({x:X,y:Y,kind:0,size:.034,col:k%2?[1,.25,.6]:[.35,.55,1],ph:k*.59,rate:3.2});}}
function lamp(f,lights,x,top,foot){f.fillStyle='#11142c';f.fillRect(x-.0045,top,.009,foot-top);f.fillRect(x-.014,foot-.014,.028,.014);f.fillRect(x-.0085,foot-.06,.017,.05);f.fillRect(x-.01,top-.002,.02,.006);oval(f,x,top-.018,.018,.018,rg(f,x-.004,top-.022,.022,[[0,'#fffbe6'],[1,'#ffd27a']]));f.fillStyle='#11142c';poly(f,[[x-.008,top-.034],[x,top-.05],[x+.008,top-.034]]);f.fill();
  lights.push({x,y:top-.018,front:true,kind:2,size:.26,col:[.8,.55,.25],ph:x*9,rate:1});}
function doubleDecker(c){box(c,-.5,-.62,1,.56,.05,lg(c,0,-.62,0,0,[[0,'#ee343c'],[1,'#a3161f']]));c.fillStyle='#f0dfb4';c.fillRect(-.5,-.345,1,.025);
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){box(c,-.455+i*.145,-.57+r*.27,.12,.15,.015,'#ffe7a0');if((i*3+r)%4){oval(c,-.395+i*.145,-.45+r*.27,.035,.04,'#54302a');}}
  box(c,.415,-.3,.07,.19,.015,'#ffe7a0');box(c,.27,-.61,.21,.04,.01,'#11131f');sign(c,.375,-.572,.2,.035,['2027'],{post:0,bg:'#11131f',edge:'#11131f',ink:'#ffc83a'});
  [-.29,.29].forEach(x=>{oval(c,x,-.06,.085,.085,'#12131c');oval(c,x,-.06,.038,.038,'#8a8fa8');});oval(c,.49,-.11,.025,.025,'#fffbd8');}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(27),lights=[],big=hw>.6,wl=.105,deck=.058;
  const benX=big?-.36:-.215,benH=big?.5:.46,eyeX=big?.38:.195,eyeR=big?.175:.135,eyeY=wl-eyeR-.075;
  // the far city
  for(let x=-hw-.05;x<hw+.05;){const w=.025+R()*.035,h=.035+R()*.075;b.fillStyle=R()<.5?'#141a40':'#191f4a';b.fillRect(x,wl-h,w,h);windows(b,R,x,wl-h,w,h,.4,'rgba(255,214,130,.75)');x+=w+.002;}
  const shX=big?.12:.012,shH=big?.32:.25;poly(b,[[shX-.034,wl],[shX-.003,wl-shH],[shX+.001,wl-shH+.012],[shX+.004,wl-shH-.004],[shX+.034,wl]]);b.fillStyle=lg(b,shX-.03,0,shX+.03,0,[[0,'#2c3f82'],[.5,'#7f9be0'],[1,'#23326c']]);b.fill();
  b.save();b.clip();for(let j=0;j<26;j++){b.fillStyle=`rgba(255,235,190,${.12+R()*.4})`;b.fillRect(shX-.04+R()*.05,wl-R()*shH*.85,.012+R()*.02,.0022);}b.restore();lights.push({x:shX,y:wl-shH,kind:1,size:.05,col:[.7,.85,1],ph:0,rate:1.4});
  const spX=big?-.1:-.09,sp=big?1.25:.95;b.save();b.translate(spX,wl);b.scale(sp,sp);b.fillStyle='#8d93bd';b.fillRect(-.055,-.055,.11,.055);b.fillStyle='#aab0d6';b.fillRect(-.024,-.088,.048,.035);b.fillStyle='#5d668f';for(let i=0;i<7;i++)b.fillRect(-.021+i*.0065,-.084,.002,.028);
  b.fillStyle=lg(b,-.026,0,.026,0,[[0,'#6d78aa'],[.4,'#d6dcf6'],[1,'#5c6698']]);b.beginPath();b.ellipse(0,-.088,.026,.036,0,Math.PI,0);b.fill();b.fillRect(-.005,-.136,.01,.014);line(b,.002,'#ffdf94',0,-.135,0,-.155);line(b,.002,'#ffdf94',-.005,-.149,.005,-.149);[-.046,.046].forEach(x=>{b.fillStyle='#9aa1cb';b.fillRect(x-.008,-.085,.016,.04);poly(b,[[x-.008,-.085],[x,-.103],[x+.008,-.085]]);b.fill();});b.restore();
  if(big){const g=.235;b.fillStyle=lg(b,g-.03,0,g+.03,0,[[0,'#26386f'],[.4,'#6f8bd0'],[1,'#1e2b5c']]);b.beginPath();b.moveTo(g-.022,wl);b.bezierCurveTo(g-.042,wl-.1,g-.02,wl-.19,g,wl-.2);b.bezierCurveTo(g+.02,wl-.19,g+.042,wl-.1,g+.022,wl);b.fill();b.save();b.clip();b.strokeStyle='rgba(200,220,255,.45)';b.lineWidth=.0015;for(let k=-8;k<18;k++){b.beginPath();b.moveTo(g-.05,wl-k*.02);b.lineTo(g+.05,wl-k*.02-.06);b.moveTo(g+.05,wl-k*.02);b.lineTo(g-.05,wl-k*.02-.06);b.stroke();}b.restore();}
  pool(b,0,wl,Math.max(.5,hw),'255,150,80',.16);
  parliament(b,R,-hw-.06,benX-.02,wl);if(big){const v=-.74;b.fillStyle=lg(b,v-.04,0,v+.04,0,STONE);b.fillRect(v-.036,wl-.28,.072,.28);b.fillStyle='rgba(60,34,14,.7)';for(let j=0;j<5;j++)for(let i=0;i<3;i++)b.fillRect(v-.026+i*.02,wl-.26+j*.045,.011,.032);[-1,1].forEach(k=>{b.fillStyle='#c8964c';poly(b,[[v+k*.033-.007,wl-.275],[v+k*.033,wl-.32],[v+k*.033+.007,wl-.275]]);b.fill();});}
  bigBen(b,lights,benX,wl,benH);londonEye(b,lights,eyeX,eyeY,eyeR,wl);
  // Westminster Bridge
  b.fillStyle='#1f4a42';b.fillRect(-hw-.1,deck,2*hw+.2,wl-deck+.004);const span=.125;for(let k=-Math.ceil(hw/span)-1;k<=hw/span+1;k++){const x=k*span;b.fillStyle='#0a1030';b.beginPath();b.ellipse(x,wl+.004,span*.43,wl-deck-.012,0,Math.PI,0);b.fill();b.strokeStyle='#4f9482';b.lineWidth=.002;b.stroke();
    b.fillStyle='#6b7290';b.fillRect(x+span/2-.007,deck-.002,.014,wl-deck+.008);b.fillStyle='#142c30';b.fillRect(x+span/2-.0012,deck-.034,.0024,.034);oval(b,x+span/2,deck-.036,.0048,.0048,'#fff2c0');lights.push({x:x+span/2,y:deck-.036,kind:2,size:.07,col:[.9,.65,.3],ph:k,rate:1});}
  b.fillStyle='#6fb09c';b.fillRect(-hw-.1,deck-.003,2*hw+.2,.004);
  // the Thames, holding the city's lights
  b.fillStyle=lg(b,0,wl,0,.3,[[0,'#17245c'],[.4,'#0d1640'],[1,'#070b24']]);b.fillRect(-hw-.1,wl+.003,2*hw+.2,1);
  const gleam=(x,w,rgb,a,l)=>{for(let k=0;k<l/.0052;k++){const y=wl+.007+k*.0052,q=1-k*.0052/l,s=w*(.45+.75*R());b.fillStyle=`rgba(${rgb},${a*q*(.4+.6*R())})`;b.fillRect(x-s/2+(R()-.5)*w*.35,y,s,.0026);}};
  gleam(benX,.062,'255,200,110',.75,.14);gleam(benX-.1,.17,'255,180,90',.4,.05);gleam(eyeX,eyeR*1.7,'170,130,255',.38,.13);gleam(shX,.03,'150,185,255',.5,.09);for(let k=-Math.ceil(hw/span)-1;k<=hw/span+1;k++)gleam(k*span+span/2,.012,'255,220,150',.6,.07);
  for(let k=0;k<130;k++){const y=wl+.01+R()*.17;b.fillStyle=`rgba(150,175,255,${.05+R()*.11})`;b.fillRect((R()*2-1)*hw,y,.012+R()*.05*(y-wl)/.1,.0014);}
  // the South Bank, with a good view
  const top=.262;f.fillStyle=lg(f,0,top,0,.42,[[0,'#3c4474'],[.25,'#262c54'],[1,'#0b0e22']]);f.fillRect(-hw-.1,top,2*hw+.2,1);f.fillStyle='#7b85bd';f.fillRect(-hw-.1,top-.004,2*hw+.2,.009);f.fillStyle='rgba(8,10,28,.55)';for(let r=0;r<4;r++){f.fillRect(-hw-.1,top+.03+r*.032,2*hw+.2,.0016);for(let x=-hw-.1+(r%2)*.045;x<hw+.1;x+=.09)f.fillRect(x,top+.03+r*.032-(r?.032:.024),.0016,r?.032:.024);}
  const lx=hw-.045;lamp(f,lights,-lx,.075,top);lamp(f,lights,lx,.075,top);stringLights(f,lights,R,-lx+.006,.09,lx-.006,.09,.05,Math.round(hw*36),[[1,.3,.3],[1,.8,.3],[.35,.6,1],[.4,1,.5],[1,.4,.8]],.02);
  const m=big?1.9:1,actors=[];
  actors.push({x:0,y:deck,s:.115,box:[-.56,-.68,.56,.05],draw:doubleDecker,back:true,drive:[-hw-.12,hw+.12,.045,.55*2*hw],bob:.0008,rate:9,jump:.02,snd:'horn',say:['Night bus to 2027. Any more fares?','Hold tight please!','Three of us will be along in a minute.']});
  actors.push({x:benX,y:wl,s:1,box:[-.034,-benH,.034,-.06],draw(){},back:true,jump:0,snd:'bigben',say:['Bong!','It is always midnight somewhere.','Quarter past? Never heard of it.']});
  const hat=(o,p,q)=>c=>{penguin(c,o);partyHat(c,0,-.95,.3,p,q,.08);};
  actors.push({x:-.2*m,y:.283,s:.155,box:[-.45,-1.45,.45,.05],draw:hat({scarf:'#d0243a',look:.6},'#ffcf3f','#e8364a'),sway:.05,rate:3.1,snd:'squeak',say:['Ooooh!','Is it midnight yet?','I have kept the same resolution since 1998.']});
  actors.push({x:-.075*m,y:.286,s:.135,box:[-.45,-1.45,.45,.05],draw:hat({bow:true,look:-.5},'#ff5fa8','#fff'),sway:.06,rate:3.7,ph:2,snd:'squeak',say:['Aaaah!','I only came for the snacks.','Happy New Year, you lovely thing!']});
  actors.push({x:.175*m,y:.286,s:.17,box:[-.6,-1.3,.55,.03],draw:c=>{sprout(c,{shout:true,look:-.4});partyHat(c,.02,-.79,.26,'#35a7ff','#ffe25a',-.1);},sway:.04,bob:.006,rate:4.2,ph:1,snd:'heckle',say:['I survived Christmas!','Nobody ate me. Best year ever.','New year, same sprout.']});
  const show=fireworks({hw,ground:wl-.03,low:-.33,high:big?-.56:-.62}),jets=wheelJets(eyeX,eyeY,eyeR*1.06);
  return {back,front,lights,actors,fx:{behind:true,water:[wl+.004,big?.3:.24,1],step(dt,t){jets(t);show.step(t);},tap(t,x,y){if(y>wl)return false;show.tap(t,x,y);return true;}}};
}
