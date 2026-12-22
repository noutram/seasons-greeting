const THEME={id:'hottub',name:'Snowmen in a hot tub',title:'Snowmen\u2019s Spa Night',sound:'spa',
  sky:{c0:[.2,.42,.52],c1:[.05,.14,.3],c2:[.01,.03,.1],aA:[.2,1,.75],aB:[.4,.5,1],aurora:.75,stars:1,moon:{on:1,x:-.5,y:.66}},
  card:{accent:['#bff0f0','#4aa8b8'],solid:'#0c2434',headline:'Merry Christmas'},
  greeting:{msg:'Wishing you a warm and relaxing Christmas. But not too warm. Ask Gerald.'}};
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(64),lights=[],actors=[];
  ridges(b,hw,[{y:-.02,a:.17,f:1.9,s:71,c:['#4f82a4','#28507a'],cap:'rgba(230,245,255,.85)'},{y:.02,a:.08,f:3.4,s:15,c:['#33608a','#1c3e64'],cap:'rgba(200,225,245,.55)'}]);
  plain(b,hw,.035,.005,3,1,'#86aed0','#b0d0e8');forest(b,hw,R,.06,.05,.09,['#0c2440','#0a1e38'],.55);plain(b,hw,.1,.008,2.3,2.2,'#9cbedc','#d0e4f4');pool(b,0,.1,.5,'255,180,90',.3);
  // two posts and a string of bulbs over the deck
  [-.25,.25].forEach(x=>{box(b,x-.006,-.2,.012,.36,.003,'#4a3020');oval(b,x,-.2,.014,.006,'#fff');});stringLights(b,lights,R,-.25,-.19,.25,-.19,.07,13,[[1,.8,.4],[1,.9,.6]],.026);
  if(hw>.5){stringLights(b,lights,R,-.25,-.19,-.75,-.24,.07,12,[[1,.8,.4],[1,.9,.6]],.026);stringLights(b,lights,R,.25,-.19,.75,-.24,.07,12,[[1,.8,.4],[1,.9,.6]],.026);}
  b.fillStyle=lg(b,0,.14,0,.29,[[0,'#8a6040'],[1,'#5c3c26']]);poly(b,[[-.26,.14],[.26,.14],[.33,.29],[-.33,.29]]);b.fill();b.strokeStyle='rgba(40,20,10,.5)';b.lineWidth=.002;for(let k=0;k<=12;k++){const t=k/12*2-1;b.beginPath();b.moveTo(t*.26,.14);b.lineTo(t*.33,.29);b.stroke();}
  // the tub: rim and water behind, staves in front, bathers in between
  const ty=.105,rx=.225,ry=.042;oval(b,0,ty,rx+.014,ry+.008,'#7a4c2a');oval(b,0,ty,rx,ry,rg(b,0,ty,rx,[[0,'#c8fff4'],[.6,'#5ad0d0'],[1,'#2a8aa0']]));lights.push({x:0,y:ty,kind:2,size:.5,col:[.12,.42,.42],ph:1,rate:1});
  f.fillStyle=lg(f,-rx,0,rx,0,[[0,'#6a4020'],[.35,'#b4783e'],[1,'#5a3418']]);f.beginPath();f.moveTo(-rx-.014,ty);f.ellipse(0,ty,rx+.014,ry+.008,0,Math.PI,0,true);f.lineTo(rx-.008,.225);f.ellipse(0,.225,rx-.008,ry,0,0,Math.PI);f.closePath();f.fill();
  f.save();f.clip();f.strokeStyle='rgba(50,24,8,.5)';f.lineWidth=.0025;for(let k=-9;k<=9;k++){const x=rx*Math.sin(k*Math.PI/19);f.beginPath();f.moveTo(x*1.06,ty);f.lineTo(x*.97,.28);f.stroke();}[.165,.225].forEach(y=>{f.strokeStyle='#c8ccd8';f.lineWidth=.008;f.beginPath();f.ellipse(0,y,rx+.004,ry+.004,0,0,Math.PI);f.stroke();});f.restore();
  // a crescent of water shows over the near rim, with bubbles
  f.fillStyle='rgba(150,240,232,.9)';f.beginPath();f.ellipse(0,ty,rx,ry,0,0,Math.PI);f.ellipse(0,ty-.004,rx,ry*.5,0,Math.PI,0,true);f.fill();for(let k=0;k<70;k++){const a=R()*Math.PI,q=.6+R()*.36;oval(f,Math.cos(a)*rx*q,ty+Math.sin(a)*ry*q,.003+R()*.004,.002+R()*.003,'rgba(255,255,255,.85)');}
  f.strokeStyle='#c98a4c';f.lineWidth=.008;f.beginPath();f.ellipse(0,ty,rx+.008,ry+.005,0,0,Math.PI);f.stroke();
  [-.15,-.05,.06,.16].forEach((x,i)=>lights.push({x,y:.08,smoke:true,scale:2.1+(i%2)*.5}));
  const B=(x,y,s,deco,say,m)=>actors.push({x,y,s,box:[-.62,-1.55,.62,-.2],hit:[-.25,-1.2,.25,-.4],back:true,say,snd:'sigh',rate:1.8,sway:.04,bob:.004,jump:.03,draw:c=>{snowman(c,{bust:1});deco(c);},...m});
  B(-.135,.195,.19,c=>{box(c,-.17,-1.05,.15,.09,.04,'#101018');box(c,.02,-1.05,.15,.09,.04,'#101018');line(c,.02,'#101018',-.1,-1.03,.1,-1.03);box(c,-.19,-1.17,.38,.06,.03,'#d4453c');line(c,.03,'#5a3a22',-.2,-.68,-.42,-.86);
    c.fillStyle='rgba(255,170,90,.95)';poly(c,[[-.52,-1.08],[-.34,-1.08],[-.43,-.93]]);c.fill();line(c,.02,'#e8f4ff',-.43,-.93,-.43,-.84);oval(c,-.36,-1.1,.04,.04,'#e02c3a');line(c,.014,'#ff6ab0',-.45,-1.08,-.5,-1.2);},['Is it me, or is it getting shorter in here?','I feel ten pounds lighter.'],{});
  B(.14,.195,.19,c=>{c.fillStyle='#8ad0a0';c.beginPath();c.ellipse(0,-1.08,.17,.1,0,Math.PI,0);c.fill();[-.07,.07].forEach(k=>oval(c,k,-1.0,.055,.055,'#9ad86a'));[-.07,.07].forEach(k=>oval(c,k,-1.0,.022,.022,'#e8f8d0'));line(c,.03,'#5a3a22',.2,-.68,.4,-.8);box(c,.34,-1.0,.13,.2,.02,'#f4f4ff');box(c,.36,-.96,.09,.05,.01,'#7a4a2a');},['The sign said ten minutes. That was Tuesday.','My carrot has gone all bendy.'],{ph:2});
  // Gerald
  actors.push({x:.0,y:.112,s:.2,box:[-.45,-.62,.45,.12],hit:[-.3,-.55,.3,.1],back:true,sway:.09,bob:.012,rate:2.1,ph:1,jump:.05,snd:'bubble',say:['Gerald? ...Gerald?','I regret nothing.','Just resting my everything.'],draw:c=>{
    oval(c,0,.02,.3,.07,'rgba(255,255,255,.9)');oval(c,.04,-.02,.2,.09,'#eef6ff');oval(c,-.05,-.04,.024,.028,'#14161f');oval(c,.07,-.05,.024,.028,'#14161f');c.fillStyle='#f08a24';poly(c,[[.0,-.02],[.24,.03],[.0,.045]]);c.fill();
    c.save();c.translate(.0,-.09);c.rotate(-.12);box(c,-.22,-.03,.44,.05,.02,'#1c1c2a');box(c,-.14,-.33,.28,.32,.02,'#1c1c2a');c.fillStyle='#d4212f';c.fillRect(-.14,-.1,.28,.06);c.restore();}});
  // duck, thermometer sign and slippers
  actors.push({x:.07,y:.128,s:.075,box:[-.6,-1.1,.7,.1],slide:.05,snd:'quack',sway:.12,rate:1.5,jump:.04,say:['Quack.','Quack. (He knows what he did.)'],draw:c=>{oval(c,0,-.28,.42,.27,'#ffd23a');oval(c,-.1,-.32,.2,.13,'#f0b41c',-.2);oval(c,.22,-.68,.24,.23,'#ffd23a');c.fillStyle='#f28a24';poly(c,[[.42,-.74],[.66,-.64],[.42,-.58]]);c.fill();oval(c,.3,-.74,.045,.05,'#14161f');}});
  actors.push({x:-.215,y:.285,s:.17,box:[-.55,-1.0,.6,.05],hit:[-.45,-.95,.45,0],snd:'knock',say:['Health and safety gone mad.','Rule 2: no carrots in the filter.'],draw:c=>{line(c,.045,'#7a5230',0,0,0,-.5);sign(c,0,-.38,.94,.54,['MAX STAY:','10 MINUTES','(SNOWMEN: 0)'],{post:0});},sway:.012,rate:1});
  actors.push({x:.2,y:.285,s:.15,box:[-.5,-1.2,.5,.05],draw:c=>penguin(c,{look:-1,scarf:'#e0455a'}),snd:'squawk',say:['I\'m the lifeguard. I can\'t look.','Towel, sir? Mop, sir?'],sway:.04,rate:2});
  bank(f,hw,R,.3,'#e8f4fd','#94bada');
  if(hw>.4){const sp=Math.max(.4,Math.min(1,hw/.85));pineBig(f,-hw+.045,.31,.7*sp+.1,'#071a30','#0b2440','rgba(215,235,250,.8)');pineBig(f,hw-.02,.31,.8*sp+.1,'#071a30','#0b2440','rgba(215,235,250,.8)');}
  return {back,front,lights,actors};
}
