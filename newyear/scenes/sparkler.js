const THEME={id:'sparkler',name:'A sparkler writes 2027',title:'Happy New Year',sound:'syne',falls:'none',
  sky:{c0:[.2,.2,.42],c1:[.05,.07,.22],c2:[.012,.018,.075],aA:[.3,.75,.8],aB:[.45,.35,.95],aurora:.22,stars:1.1,moon:{on:0,x:.5,y:.6}},
  card:{accent:['#ffdf9a','#d8923a'],solid:'#141a3c',headline:'Happy New Year'},
  ui:{hint:'Draw in the air with your finger.',shut:'Back to the sparkler'},
  greeting:{msg:'Wishing you a bright and sparkling 2027.'}};
function cabin(b,lights,x,y,s){b.save();b.translate(x,y);b.scale(s,s);b.fillStyle='#4a2c1c';b.fillRect(-.5,-.5,1,.5);b.fillStyle='rgba(0,0,0,.28)';for(let k=1;k<6;k++)b.fillRect(-.5,-.5+k*.085,1,.012);b.fillStyle='#38231a';b.fillRect(.2,-1.02,.14,.35);
  [-.28,.24].forEach(k=>{b.fillStyle=rg(b,k,-.27,.2,[[0,'#fff3b8'],[1,'#ffa53c']]);b.fillRect(k-.12,-.38,.24,.22);b.strokeStyle='#2a180e';b.lineWidth=.025;b.strokeRect(k-.12,-.38,.24,.22);b.beginPath();b.moveTo(k,-.38);b.lineTo(k,-.16);b.stroke();});b.fillStyle='#8a2a24';b.fillRect(-.07,-.34,.16,.34);
  poly(b,[[-.66,-.46],[0,-.98],[.66,-.46]]);b.fillStyle='#e6eeff';b.fill();poly(b,[[-.5,-.47],[0,-.86],[.5,-.47]]);b.fillStyle='#5a3624';b.fill();b.fillStyle='#f4f8ff';b.fillRect(.18,-1.05,.18,.05);b.restore();
  lights.push({x:x-.28*s,y:y-.27*s,kind:2,size:.9*s,col:[1,.62,.25],ph:1,rate:1},{x:x+.24*s,y:y-.27*s,kind:2,size:.9*s,col:[1,.62,.25],ph:3,rate:1},{x:x+.27*s,y:y-1.05*s,smoke:true,scale:.7});}
function mitten(c){ // the pivot is the burning tip
  line(c,.004,'#8d8f9c',0,0,.03,.15);line(c,.0055,'#ff9a3a',0,0,.006,.03);
  c.lineCap='butt';const g=lg(c,0,.22,0,.6,[[0,'#2c4a94'],[.4,'#22397a'],[1,'rgba(20,30,70,0)']]);c.strokeStyle=g;c.lineWidth=.07;c.beginPath();c.moveTo(.052,.225);c.quadraticCurveTo(.075,.4,.13,.62);c.stroke();
  c.save();c.translate(.04,.178);c.rotate(-.16);oval(c,0,0,.034,.043,lg(c,-.03,0,.03,0,[[0,'#ff5a55'],[1,'#b01826']]));oval(c,-.031,.004,.014,.024,'#e23a40',.5);c.fillStyle='#fff';[[0,-.016],[-.012,0],[.012,0],[0,.016]].forEach(p=>{c.beginPath();c.arc(p[0],p[1],.0042,0,6.3);c.fill();});box(c,-.037,.03,.074,.026,.011,'#f6f3ea');c.restore();}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(41),lights=[],big=hw>.6,wl=.115;
  ridges(b,hw,[{y:-.03,a:.2,f:1.7,s:9,c:['#39497f','#26336a'],cap:'rgba(214,226,255,.75)'},{y:.03,a:.11,f:2.9,s:4,c:['#2c3a70','#1d2858'],cap:'rgba(200,215,250,.45)'}]);
  plain(b,hw,.075,.008,2.6,1,'#8594cc','#aebbe6');forest(b,hw,R,.09,.045,.085,['#0f1a44','#0b1438'],.45);
  cabin(b,lights,big?-.5:-.235,.108,.1);
  // the frozen lake
  b.fillStyle=lg(b,0,wl,0,.3,[[0,'#6f86cc'],[.3,'#3a4d94'],[1,'#1a2558']]);b.fillRect(-hw-.1,wl,2*hw+.2,1);b.fillStyle='#e4ecff';b.fillRect(-hw-.1,wl-.003,2*hw+.2,.005);
  pool(b,big?-.5:-.235,wl+.03,.13,'255,170,80',.4);for(let k=0;k<26;k++){let x=(R()*2-1)*hw,y=wl+.01+R()*.16;b.strokeStyle=`rgba(225,236,255,${.1+R()*.22})`;b.lineWidth=.0013;b.beginPath();b.moveTo(x,y);for(let j=0;j<3;j++){x+=(R()-.35)*.08;y+=(R()-.45)*.014;b.lineTo(x,y);}b.stroke();}
  bank(f,hw,R,.275,'#d3def8','#7f90cc');pineBig(f,-hw+.01,.3,big?.62:.36,'#0a1234','#0e1840','rgba(205,220,250,.8)');pineBig(f,hw-.005,.3,big?.7:.42,'#0a1234','#0e1840','rgba(205,220,250,.8)');
  const actors=[],h=big?.29:Math.min(.29,(2*hw-.1)/2.72),gap=big?.225:h*.7,x=-(gap*3+h*.62)/2,y=big?-.45:-.47,pen=sparkler({text:'2027',x,y,h,gap,speed:big?.75:.55,rest:[big?.42:.2,-.06]});
  actors.push({x:-.21*(big?1.6:1),y:.3,s:.19,box:[-.5,-1.6,.5,.05],draw:c=>{line(c,.03,'#5a3a22',.2,-.66,.42,-.92);line(c,.03,'#5a3a22',-.2,-.66,-.42,-.82);snowman(c);box(c,-.19,-.82,.38,.08,.04,'#e23a48');box(c,.06,-.8,.08,.24,.03,'#e23a48');partyHat(c,0,-1.09,.3,'#8a5cff','#ffd84a',-.08);},sway:.03,rate:2.2,snd:'pat',say:['Not too close, please. I am mostly water.','My resolution is to see March.','Happy New Year!']});
  actors.push({x:big?-.6:.02,y:.297,s:.075,box:[-.8,-1.6,.65,.05],draw:c=>{robin(c,0,0,1);partyHat(c,.2,-1.08,.24,'#ffcf3f','#e8364a',.1);},bob:.004,rate:5,snd:'chirp',say:['Tweet! That is a 2, that is a 0...','I can see my house from here.','Write my name next!']});
  const hand={x:0,y:0,s:1,box:[-.05,-.02,.2,.62],hit:[0,.12,.09,.3],draw:mitten,jump:0,snd:'fizz',say:['Mind your eyebrows.','Nearly spelled it wrong last year.','Put it in the bucket of water after!']};actors.push(hand);
  let me=null;
  return {back,front,lights,actors,fx:{front:true,water:[wl+.004,big?.24:.27,.5],step(dt,t){pen.step(dt,t,fingerAt());me=me||fxActor(mitten);if(me){me.x=pen.tip[0];me.y=pen.tip[1];}}}};
}
