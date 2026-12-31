const THEME={id:'hogmanay',name:'Hogmanay with Highland cows',title:'Happy Hogmanay',sound:'skye',wind:.9,
  sky:{c0:[.2,.24,.4],c1:[.04,.09,.2],c2:[.01,.02,.07],aA:[.25,.95,.6],aB:[.35,.45,.95],aurora:.6,stars:1,moon:{on:0,x:.4,y:.6}},
  card:{accent:['#ffd994','#c9772e'],solid:'#14233a',headline:'Happy New Year'},
  ui:{hint:'Swipe to stir the snow. Tap the cows.',shut:'Back to the cows'},
  greeting:{msg:'Lang may yer lum reek! Wishing you good company, a warm fire and a very happy 2027.'}};
/* woven cloth: bands both ways over whatever shape is clipped */
function tartan(c,x,y,w,h,k,base,a,b){c.fillStyle=base;c.fillRect(x,y,w,h);for(let i=0;i*k<w;i++){c.fillStyle=a;c.fillRect(x+i*k,y,k*.42,h);c.fillStyle=b;c.fillRect(x+i*k+k*.68,y,k*.09,h);}for(let i=0;i*k<h;i++){c.fillStyle=a;c.fillRect(x,y+i*k,w,k*.42);c.fillStyle=b;c.fillRect(x,y+i*k+k*.68,w,k*.09);}}
/* A Highland cow, mostly fringe. o: coat [dark, mid, light], hat, scarf, seed, calf */
function coo(c,o){const R=mulberry(o.seed||3),[dk,md,lt]=o.coat;
  const hair=(x,y,l,a,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(R()-.5)*.03,y+Math.sin(a)*l*.5,x+Math.cos(a+.25*(R()-.5))*l,y+Math.sin(a)*l);c.stroke();},tint=()=>[dk,md,md,lt][R()*4|0];
  [-.27,-.1,.12,.28].forEach((x,i)=>{box(c,x-.055,-.24,.11,.24,.04,i%3?md:dk);box(c,x-.06,-.05,.12,.05,.02,'#2a1a14');for(let k=0;k<9;k++)hair(x-.05+R()*.1,-.24+R()*.06,.1+R()*.06,1.57,.014,tint());});
  oval(c,0,-.42,.43,.27,rg(c,-.1,-.6,.7,[[0,lt],[.45,md],[1,dk]]));
  for(let k=0;k<260;k++){const a=R()*6.283,r=Math.sqrt(R()),x=Math.cos(a)*r*.4,y=-.43+Math.sin(a)*r*.23;hair(x,y,.09+R()*.08,1.57+x*.9,.011,tint());}
  if(o.scarf){c.save();c.beginPath();c.ellipse(0,-.44,.23,.13,0,0,6.3);c.clip();tartan(c,-.25,-.58,.5,.3,.085,o.scarf[0],o.scarf[1],o.scarf[2]);c.restore();}
  // horns, ears, head
  const horn=k=>{c.beginPath();c.moveTo(k*.1,-.9);c.quadraticCurveTo(k*(o.calf?.24:.42),-.86,k*(o.calf?.25:.54),o.calf?-1:-1.13);c.quadraticCurveTo(k*(o.calf?.19:.38),o.calf?-.93:-.97,k*.12,-.75);c.closePath();c.fillStyle=lg(c,k*.12,0,k*.54,0,[[0,'#d8b981'],[.6,'#fff0cc'],[1,'#4a3628']]);c.fill();};horn(-1);horn(1);
  [-1,1].forEach(k=>{oval(c,k*.25,-.76,.12,.05,md,k*.25);for(let i=0;i<16;i++)hair(k*(.16+R()*.19),-.77+R()*.03,.09+R()*.05,1.57-k*.25,.011,tint());});
  oval(c,0,-.68,.19,.23,lg(c,0,-.9,0,-.45,[[0,md],[1,dk]]));
  oval(c,0,-.53,.145,.105,rg(c,-.03,-.57,.18,[[0,'#f3bfa8'],[1,'#c98674']]));[-1,1].forEach(k=>oval(c,k*.06,-.55,.026,.02,'#6a3a34',k*.4));c.strokeStyle='#7a443c';c.lineWidth=.014;c.beginPath();c.arc(0,-.52,.06,.5,2.64);c.stroke();
  [-1,1].forEach(k=>{oval(c,k*.09,-.69,.032,.036,'#17121a');oval(c,k*.09-.01,-.703,.011,.011,'#fff');});
  for(let k=0;k<95;k++){const x=(R()*2-1)*.17;hair(x*.55,-.9+Math.abs(x)*.25,(.17+R()*.09)*(1-Math.abs(x)*.6)*(o.calf?.8:1),1.57-x*2.6,.0135,tint());}
  if(o.party)partyHat(c,.02,-.89,.24,o.party[0],o.party[1],.1);
  if(o.tammy){oval(c,0,-.93,.2,.075,'#24508c',-.08);c.save();c.beginPath();c.ellipse(0,-.955,.19,.06,-.08,0,6.3);c.clip();tartan(c,-.2,-1.03,.4,.14,.07,'#24508c','#c22a35','#ffe08a');c.restore();oval(c,0,-1.02,.045,.045,'#ffefd0');}}
function piper(c){
  [-.08,.08].forEach(k=>{box(c,k-.035,-.3,.07,.27,.03,'#f3ead6');c.fillStyle='#c22a35';c.fillRect(k-.036,-.285,.072,.02);oval(c,k+(k>0?.02:-.02),-.02,.065,.03,'#15131c');});
  c.save();poly(c,[[-.14,-.56],[.14,-.56],[.2,-.27],[-.2,-.27]]);c.clip();tartan(c,-.21,-.57,.42,.31,.075,'#b3202c','#1f4a36','#ffdf8a');c.fillStyle='rgba(20,0,10,.25)';for(let k=0;k<7;k++)c.fillRect(-.19+k*.06,-.5,.012,.3);c.restore();
  oval(c,0,-.42,.05,.065,'#efe6d4');[-.02,0,.02].forEach(x=>line(c,.01,'#3a2a22',x,-.41,x,-.35));
  poly(c,[[-.14,-.8],[.14,-.8],[.155,-.54],[-.155,-.54]]);c.fillStyle='#1c2a4a';c.fill();c.fillStyle='#ffdf8a';[-.68,-.61].forEach(y=>[-.05,.05].forEach(x=>{c.beginPath();c.arc(x,y,.011,0,6.3);c.fill();}));
  // drones over the shoulder, the bag under the arm, the chanter in both hands
  [[-.2,-1.27],[-.29,-1.17],[-.36,-1.05]].forEach(([x,y])=>{line(c,.028,'#241a1c',-.11,-.72,x,y);line(c,.036,'#f0e6d0',x+(-.11-x)*.05,y+(-.72-y)*.05,x,y);line(c,.036,'#f0e6d0',x+(-.11-x)*.45,y+(-.72-y)*.45,x+(-.11-x)*.4,y+(-.72-y)*.4);});
  c.save();c.beginPath();c.ellipse(-.1,-.63,.155,.1,.35,0,6.3);c.clip();tartan(c,-.27,-.75,.36,.25,.07,'#1f4a36','#24508c','#ffdf8a');c.restore();
  line(c,.075,'#1c2a4a',-.13,-.76,-.22,-.6,-.08,-.54);line(c,.075,'#1c2a4a',.13,-.76,.2,-.6,.09,-.5);line(c,.024,'#241a1c',.0,-.66,.07,-.4);oval(c,.03,-.55,.038,.034,'#f2c4a0');oval(c,.065,-.47,.038,.034,'#f2c4a0');
  oval(c,0,-.92,.125,.13,'#f2c4a0');[-1,1].forEach(k=>oval(c,k*.085,-.885,.05,.045,'#f09a84'));eyes(c,0,-.955,.05,.027,-.3);
  c.fillStyle='#c8571e';c.beginPath();c.moveTo(-.125,-.92);c.quadraticCurveTo(-.13,-.72,0,-.7);c.quadraticCurveTo(.13,-.72,.125,-.92);c.quadraticCurveTo(.06,-.85,0,-.86);c.quadraticCurveTo(-.06,-.85,-.125,-.92);c.fill();oval(c,0,-.835,.028,.02,'#6a2418');line(c,.018,'#241a1c',0,-.835,-.05,-.7);oval(c,0,-.905,.025,.022,'#ea9a80');
  poly(c,[[-.14,-.99],[.14,-.99],[.12,-1.1],[-.1,-1.13]]);c.fillStyle='#16203c';c.fill();for(let k=0;k<9;k++){c.fillStyle=k%2?'#fff':'#c22a35';c.fillRect(-.14+k*.0311,-1.015,.0311,.028);}oval(c,.01,-1.13,.028,.022,'#c22a35');}
function castle(b,lights,R,x,y,s){b.save();b.translate(x,y);b.scale(s,s);
  const wall=lg(b,0,-.62,0,-.33,[[0,'#6d6272'],[1,'#c79a6a']]),blk=(X,Y,W,H,teeth)=>{b.fillStyle=wall;b.fillRect(X,Y,W,H);if(teeth)for(let k=0;k<W/.03;k++)if(k%2===0)b.fillRect(X+k*.03,Y-.018,.022,.02);b.fillStyle='rgba(235,242,255,.85)';b.fillRect(X,Y-.004,W,.007);};
  blk(-.38,-.32,.22,.12,1);blk(-.24,-.42,.15,.12,1);blk(-.02,-.47,.16,.14,1);blk(.12,-.4,.17,.12,1);blk(.27,-.33,.13,.09,1);blk(-.1,-.53,.1,.2,1);
  const roof=(X,Y,W,H)=>{poly(b,[[X,Y],[X+W*.12,Y-H],[X+W*.88,Y-H],[X+W,Y]]);b.fillStyle='#dfe8fb';b.fill();};blk(-.22,-.45,.12,.06);roof(-.23,-.45,.14,.045);blk(.14,-.45,.12,.07);roof(.13,-.45,.14,.045);
  b.fillStyle=wall;b.fillRect(.035,-.6,.05,.15);poly(b,[[.03,-.6],[.06,-.68],[.09,-.6]]);b.fillStyle='#3d4a76';b.fill();
  for(let k=0;k<26;k++){const X=-.36+R()*.7,Y=-.3-R()*.05-(Math.abs(X)<.12?R()*.14:0);b.fillStyle='#fff0b0';b.fillRect(X,Y,.009,.016);}
  line(b,.006,'#c9d2f0',-.05,-.53,-.05,-.68);b.fillStyle='#2f62c0';b.fillRect(-.047,-.68,.1,.055);line(b,.008,'#fff',-.047,-.68,.053,-.625);line(b,.008,'#fff',.053,-.68,-.047,-.625);
  const P=[[-.68,.1],[-.56,-.08],[-.5,-.13],[-.45,-.23],[-.38,-.25],[-.27,-.29],[-.13,-.31],[.05,-.33],[.2,-.31],[.33,-.27],[.42,-.25],[.47,-.15],[.58,-.07],[.74,.1]];poly(b,P);b.fillStyle=lg(b,0,-.33,0,.1,[[0,'#565a80'],[.5,'#343960'],[1,'#20274a']]);b.fill();b.save();b.clip();
  for(let k=0;k<110;k++){const X=-.6+R()*1.25,Y=-.32+R()*.4;b.strokeStyle=R()<.55?'rgba(14,18,42,.45)':'rgba(160,170,215,.28)';b.lineWidth=.007;b.beginPath();b.moveTo(X,Y);b.lineTo(X+(R()-.5)*.04,Y+.05+R()*.09);b.stroke();}
  for(let k=0;k<46;k++){const X=-.58+R()*1.2,Y=-.27+R()*.33,w=.015+R()*.03;b.strokeStyle='rgba(222,233,255,.75)';b.lineWidth=.007;b.beginPath();b.moveTo(X-w,Y+.008);b.quadraticCurveTo(X,Y-.007,X+w,Y+.004);b.stroke();}b.restore();
  b.strokeStyle='rgba(235,242,255,.9)';b.lineWidth=.009;b.lineJoin='round';b.beginPath();P.slice(3,11).forEach((p,i)=>i?b.lineTo(...p):b.moveTo(...p));b.stroke();b.restore();
  pool(b,x,y-.36*s,.42*s,'255,160,80',.1);[-.3,-.05,.2].forEach((k,i)=>lights.push({x:x+k*s,y:y-.38*s,kind:2,size:.3*s,col:[.34,.2,.08],ph:i,rate:1}));}
function tenement(b,lights,R,x,by,w,h,col){b.fillStyle=col;b.fillRect(x,by-h,w,h);b.save();for(let i=0;i<2;i++){const g=x+i*w/2;poly(b,[[g,by-h],[g+w*.09,by-h-.012],[g+w*.13,by-h-.012],[g+w*.25,by-h-.034],[g+w*.37,by-h-.012],[g+w*.41,by-h-.012],[g+w*.5,by-h]]);b.fill();}b.restore();b.fillStyle='#e8effd';b.fillRect(x-.002,by-h-.004,w+.004,.006);
  b.fillStyle='#241e30';b.fillRect(x+w*.44,by-h-.045,w*.12,.045);if(R()<.6)lights.push({x:x+w/2,y:by-h-.05,smoke:true,scale:.6});
  for(let j=0;j<Math.floor((h-.012)/.026);j++)for(let i=0;i<4;i++){const X=x+w*(.09+i*.23),Y=by-h+.012+j*.026;b.fillStyle=R()<.68?'#ffd98a':'#1d2140';b.fillRect(X,Y,w*.12,.015);b.fillStyle='rgba(240,246,255,.8)';b.fillRect(X-.001,Y+.015,w*.12+.002,.002);}}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(12),lights=[],actors=[],big=hw>.6;
  ridges(b,hw,[{y:-.01,a:.17,f:1.6,s:14,c:['#3f5080','#26325f'],cap:'rgba(220,232,255,.75)'},{y:.05,a:.09,f:2.8,s:6,c:['#2d3a68','#1c2650'],cap:'rgba(205,220,250,.45)'}]);
  castle(b,lights,R,big?-.12:-.03,.07,big?.72:.56);
  const cols=['#6a5a5c','#7c6656','#5c5468','#80705c'];for(let x=-hw-.06,k=0;x<hw+.05;k++){const w=.085+R()*.025,h=.075+R()*.05+(Math.abs(x)>hw*.6?.035:0);tenement(b,lights,R,x,.135,w,h,cols[k%4]);x+=w+.002;}
  plain(b,hw,.13,.006,2.4,2,'#46558f','#7482b8');
  // the bonfire, and what it lights
  const fx=big?.2:.085,fy=.215;pool(b,fx,fy-.01,.32,'255,120,40',.16);[[-.055,.012,.05,-.02],[.055,.012,-.045,-.022],[-.03,.016,.035,-.05],[.034,.016,-.03,-.055]].forEach(l=>line(b,.012,'#4a2a1a',fx+l[0],fy+l[1],fx+l[2],fy+l[3]));
  for(let k=0;k<3;k++)lights.push({x:fx+(k-1)*.03,y:fy-(k===1?.082:.055),kind:3,size:k===1?.17:.115,col:[k===1?.42:.34,.4,.1],ph:k*1.7,rate:1});lights.push({x:fx,y:fy-.03,kind:2,size:.34,col:[.26,.1,.025],ph:1,rate:1},{x:fx,y:fy-.05,spark:true,scale:1.5});
  stringLights(b,lights,R,-hw-.02,-.0,0,.02,.05,Math.round(hw*22),[[1,.75,.3],[.35,.6,1],[1,.95,.8]],.02);stringLights(b,lights,R,0,.02,hw+.02,-.0,.05,Math.round(hw*22),[[1,.75,.3],[.35,.6,1],[1,.95,.8]],.02);
  const m=big?1.9:1,ginger=['#7d3510','#c05f1f','#ee9a48'],cream=['#8e5f34','#cf9a5c','#f3cf98'],black=['#17131d','#352a34','#665260'];
  actors.push({x:-.2*m,y:.272,s:.225,box:[-.62,-1.2,.62,.03],hit:[-.45,-1.05,.45,0],draw:c=>coo(c,{coat:ginger,seed:5,tammy:true,scarf:['#24508c','#1f4a36','#ffe08a']}),sway:.018,bob:.003,rate:2,snd:'moo',say:['Happy Hoo-moo-nay!','Is there a you behind this fringe? Let me check.','I came for the shortbread.']});
  actors.push({x:(big?.0:.005),y:.292,s:.135,box:[-.5,-1.3,.5,.03],hit:[-.42,-1.1,.42,0],draw:c=>coo(c,{coat:cream,seed:9,calf:true,party:['#ff5fa8','#ffe25a']}),sway:.04,bob:.01,rate:4.4,ph:1,snd:'moolet',say:['I am allowed up till midnight!','Moo year, moo me.','Is that man all right? He is making a noise.']});
  actors.push({x:.215*m,y:.268,s:.235,box:[-.42,-1.33,.3,.02],draw:piper,sway:.03,bob:.005,rate:3.1,ph:2,snd:'sigh',say:['Och, out of puff.','This next one is also Auld Lang Syne.','Aye, it is draughty. Thank you for asking.']});
  if(big)actors.push({x:.72,y:.262,s:.21,box:[-.62,-1.2,.62,.03],hit:[-.45,-1.05,.45,0],draw:c=>coo(c,{coat:black,seed:14,scarf:['#c22a35','#1f4a36','#ffe08a']}),sway:.02,rate:1.7,ph:3,snd:'moo',say:['I am the tall, dark stranger. Let me in first.','No coal. I brought grass.']});
  bank(f,hw,R,.29,'#c3cdec','#6f7fb8');
  return {back,front,lights,actors};
}
