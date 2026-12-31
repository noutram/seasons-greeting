const THEME={id:'lanterns',name:'Sky lanterns over a mountain lake',title:'Happy New Year',sound:'glow',falls:'none',
  sky:{c0:[.5,.24,.38],c1:[.13,.09,.29],c2:[.02,.025,.11],aA:[.4,.8,.8],aB:[.6,.4,.95],aurora:0,stars:1,moon:{on:1,x:.42,y:.5}},
  card:{accent:['#ffd38f','#dd7d3a'],solid:'#241a40',headline:'Happy New Year'},
  ui:{hint:'Tap the sky to send up a lantern.',shut:'Back to the lanterns'},
  greeting:{msg:'One lantern, one wish: that 2027 is kind to you.'}};
function lantern(c){ // unit height about 1, centred on the flame's glow
  const p=()=>{c.beginPath();c.moveTo(-.24,.42);c.quadraticCurveTo(-.46,-.02,-.34,-.36);c.quadraticCurveTo(-.2,-.54,0,-.54);c.quadraticCurveTo(.2,-.54,.34,-.36);c.quadraticCurveTo(.46,-.02,.24,.42);c.closePath();};
  p();c.fillStyle=lg(c,0,-.54,0,.42,[[0,'#b8441c'],[.45,'#f08a34'],[.8,'#ffc868'],[1,'#fff0b4']]);c.fill();c.save();p();c.clip();c.fillStyle=rg(c,0,.3,.5,[[0,'rgba(255,252,220,.95)'],[1,'rgba(255,200,90,0)']]);c.fillRect(-.6,-.6,1.2,1.2);
  c.strokeStyle='rgba(130,40,16,.35)';c.lineWidth=.014;[-.55,-.2,.2,.55].forEach(k=>{c.beginPath();c.moveTo(k*.4,.44);c.quadraticCurveTo(k*.86,-.05,k*.45,-.54);c.stroke();});c.restore();
  c.strokeStyle='#7a2e14';c.lineWidth=.03;c.beginPath();c.ellipse(0,.42,.24,.045,0,0,6.3);c.stroke();oval(c,0,.4,.07,.05,'#fffbe0');}
/* three friends on the jetty. o: kind, coat, belly, scarf */
function friend(c,o){const [d,l]=o.coat,g=(x,y,rx,ry,a)=>oval(c,x,y,rx,ry,lg(c,x-rx,0,x+rx,0,[[0,l],[1,d]]),a);
  if(o.kind==='fox'){c.fillStyle=lg(c,.1,0,.6,0,[[0,d],[1,l]]);c.beginPath();c.moveTo(.12,-.08);c.bezierCurveTo(.5,.05,.68,-.3,.46,-.62);c.bezierCurveTo(.44,-.35,.3,-.26,.12,-.24);c.fill();c.fillStyle='#fff6ea';c.beginPath();c.moveTo(.46,-.62);c.bezierCurveTo(.57,-.5,.58,-.4,.54,-.34);c.quadraticCurveTo(.47,-.4,.44,-.46);c.fill();}
  if(o.kind==='hare')oval(c,.24,-.12,.07,.065,'#fff');
  g(0,-.27,.25,.27);oval(c,0,-.23,.155,.2,o.belly);[-1,1].forEach(k=>{oval(c,k*.13,-.03,.1,.045,d);oval(c,k*.17,-.32,.05,.13,d,k*-.45);});
  if(o.kind==='bear')[-1,1].forEach(k=>{g(k*.16,-.83,.075,.075);oval(c,k*.16,-.825,.04,.04,o.belly);});
  if(o.kind==='fox')[-1,1].forEach(k=>{poly(c,[[k*.22,-.72],[k*.2,-1],[k*.05,-.82]]);c.fillStyle=d;c.fill();poly(c,[[k*.185,-.76],[k*.18,-.92],[k*.09,-.81]]);c.fillStyle='#3a1c18';c.fill();});
  if(o.kind==='hare')[-1,1].forEach(k=>{g(k*.085,-1,.055,.2,k*.13);oval(c,k*.085,-.99,.028,.145,'#f2b8b8',k*.13);});
  g(0,-.66,.215,.19);
  if(o.kind==='fox'){[-1,1].forEach(k=>oval(c,k*.12,-.6,.095,.09,'#fff6ea',k*.4));oval(c,0,-.585,.075,.06,'#fff6ea');}else oval(c,0,-.595,o.kind==='bear'?.1:.08,.07,o.belly);
  [-1,1].forEach(k=>{oval(c,k*.085,-.7,.026,.032,'#15101c');oval(c,k*.085+.008,-.715,.01,.01,'#ffe9b0');});oval(c,0,-.63,.032,.023,'#1c1420');c.strokeStyle='#1c1420';c.lineWidth=.012;[-1,1].forEach(k=>{c.beginPath();c.arc(k*.025,-.595,.025,.2,2.9);c.stroke();});
  box(c,-.2,-.51,.4,.085,.04,o.scarf);box(c,.05,-.48,.085,.21,.03,o.scarf);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(.05,-.33,.085,.018);}
function peak(b,R,x,base,h,w,shade){const L=[],Rr=[],n=9;for(let k=0;k<=n;k++){const t=k/n;L.push([x-w*t+(k&&k<n?(R()-.5)*w*.1:0),base-h*(1-t)]);Rr.push([x+w*.9*t+(k&&k<n?(R()-.5)*w*.1:0),base-h*(1-t)]);}
  poly(b,[...L.slice().reverse(),...Rr.slice(1)]);b.fillStyle=lg(b,x-w,0,x+w,0,[[0,shade[0]],[.5,shade[1]],[1,shade[2]]]);b.fill();
  b.save();b.clip();const mid=[[x,base-h]];for(let k=1;k<=7;k++)mid.push([x+(R()-.45)*w*.13+(k%2?.012:-.012),base-h*(1-k/9)]);
  const edge=[];for(let k=0;k<9;k++)edge.push([x+w*(.75-k*.09),base-h*(k%2?.42:.6)+R()*h*.05]);b.fillStyle=lg(b,0,base-h,0,base-h*.35,[[0,'#ffe4dc'],[1,'rgba(214,176,214,.75)']]);poly(b,[[x,base-h],[x+w,base-h*.5],...edge,...mid.slice(0,5).reverse()]);b.fill();   // the moonlit side
  const e2=[];for(let k=0;k<8;k++)e2.push([x-w*(.6-k*.085),base-h*(k%2?.5:.66)+R()*h*.04]);b.fillStyle='rgba(150,140,205,.8)';poly(b,[[x,base-h],[x-w,base-h*.55],...e2,...mid.slice(0,4).reverse()]);b.fill();b.restore();}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(33),lights=[],actors=[],big=hw>.6,wl=.085;
  ridges(b,hw,[{y:.03,a:.2,f:1.4,s:21,c:['#6a5288','#54407a'],cap:'rgba(255,214,214,.5)'}]);
  const far=['#4a3f78','#5a4c86','#3a3068'],near=['#332c62','#41386f','#272253'];if(big){peak(b,R,-.62,wl,.36,.36,far);peak(b,R,.68,wl,.33,.34,far);}peak(b,R,big?.24:.2,wl,.3,.26,far);peak(b,R,big?-.17:-.13,wl,.42,.34,near);
  ridges(b,hw,[{y:.07,a:.07,f:2.6,s:3,c:['#2c2658','#1e1c48'],cap:'rgba(255,215,220,.28)'}]);forest(b,hw,R,.078,.02,.04,['#15163c','#101130'],.3);
  // the lake: the sky upside down, with the moon laid across it
  b.fillStyle=lg(b,0,wl,0,.32,[[0,'#7a4a78'],[.25,'#3f2f68'],[1,'#12133a']]);b.fillRect(-hw-.1,wl,2*hw+.2,1);b.fillStyle='rgba(255,214,190,.55)';b.fillRect(-hw-.1,wl-.0015,2*hw+.2,.003);
  const mx=.42*hw;for(let k=0;k<44;k++){const y=wl+.006+k*.0046,w=.05+.05*R()+k*.0006;b.fillStyle=`rgba(255,236,214,${.42*(1-k/48)*(.4+.6*R())})`;b.fillRect(mx-w/2+(R()-.5)*.03,y,w,.0022);}
  for(let k=0;k<120;k++){const y=wl+.008+R()*.2;b.fillStyle=`rgba(255,205,205,${.04+R()*.09})`;b.fillRect((R()*2-1)*hw,y,.015+R()*.06,.0013);}
  // a village on the far shore
  for(let k=0;k<(big?11:6);k++){const x=(big?-.66:-.33)+k*.034+R()*.012,s=.011+R()*.005;b.fillStyle='#1b1638';b.fillRect(x-s,wl-s*1.3,2*s,s*1.3);poly(b,[[x-s*1.3,wl-s*1.2],[x,wl-s*2.4],[x+s*1.3,wl-s*1.2]]);b.fillStyle='#e9dcf4';b.fill();b.fillStyle='#ffd88a';b.fillRect(x-s*.5,wl-s*.95,s*.9,s*.6);lights.push({x,y:wl-s*.6,kind:2,size:.06,col:[.9,.5,.2],ph:k,rate:1});b.fillStyle='rgba(255,200,120,.35)';b.fillRect(x-s*.4,wl+.004,s*.8,.024);}
  // the jetty
  const jy=big?.262:.248,jw=big?.46:.3;f.fillStyle='#150f2a';[-1,-.36,.36,1].forEach(k=>{f.fillRect(k*jw-.009,jy-.035,.018,.3);f.fillStyle='#f2e9f8';f.fillRect(k*jw-.01,jy-.038,.02,.006);f.fillStyle='#150f2a';});
  f.fillStyle=lg(f,0,jy,0,jy+.05,[[0,'#7d5a5c'],[1,'#3a2840']]);f.fillRect(-jw-.02,jy,2*jw+.04,.034);f.fillStyle='rgba(20,10,30,.5)';for(let x=-jw;x<jw+.02;x+=.042)f.fillRect(x,jy,.0022,.034);f.fillStyle='rgba(255,220,190,.55)';f.fillRect(-jw-.02,jy-.0015,2*jw+.04,.003);f.fillStyle='rgba(12,9,32,.75)';f.fillRect(-jw,jy+.034,2*jw,.02);
  const m=big?1.7:1;
  actors.push({x:-.175*m,y:jy+.012,s:.2,box:[-.4,-1,.4,.05],draw:c=>friend(c,{kind:'bear',coat:['#5a3a2c','#9a6a48'],belly:'#e2bf96',scarf:'#d8433f'}),sway:.02,bob:.003,rate:1.8,snd:'mmmf',say:['I wished for honey.','I set an alarm and got up for this.','Look at them go.']});
  actors.push({x:.0*m,y:jy+.012,s:.15,box:[-.35,-1.25,.35,.05],draw:c=>friend(c,{kind:'hare',coat:['#8a86a4','#c9c6da'],belly:'#f4f0fa',scarf:'#3fa7a0'}),sway:.035,bob:.006,rate:3.4,ph:1,snd:'squeak',say:['Mine is the highest one!','I wished for more wishes.','Happy New Year, everybunny.']});
  actors.push({x:.165*m,y:jy+.012,s:.18,box:[-.35,-1.06,.7,.07],hit:[-.3,-1,.4,0],draw:c=>friend(c,{kind:'fox',coat:['#c4501c','#f08a3c'],belly:'#fff0dc',scarf:'#5a62c8'}),sway:.025,bob:.004,rate:2.4,ph:2,snd:'chirp',say:['I cannot tell you my wish. It is about chickens.','Shh. Listen.','To 2027, and good friends.']});
  // seven close lanterns have paper sides and something to say. The rest are far away, and only light
  const RR=mulberry(8),wishes=['A year of good news.','More long lunches.','Someone to laugh with.','A really good nap.','Sunshine on the right days.','Old friends, new stories.','Peace, please.','Enough biscuits.'],lamps=[],top=big?-.8:-.95;
  for(let k=0;k<7;k++){const s=(big?.1:.085)*(.75+.5*RR());lamps.push({x:(RR()*2-1)*(hw-.05),y:-.1-RR()*.75,s,v:.028+.012*RR(),ph:RR()*6.3,near:k,vx:0,vy:0});actors.push({x:0,y:0,s,box:[-.5,-.6,.5,.5],lamp:k,draw:lantern,back:true,jump:.02,snd:'bowl',say:[wishes[k],wishes[(k+3)%8]]});}
  for(let k=0;k<(big?64:42);k++){const q=RR();lamps.push({x:(RR()*2-1)*hw,y:wl-.02-Math.pow(RR(),.8)*.95,s:.009+.024*q*q,v:.009+.017*q,ph:RR()*6.3,vx:0,vy:0});}
  const born=lamps.length;let live=null;
  const step=(dt,t)=>{live=live||actorsWith('lamp');const mx=mouse.x*hw,my=((1-mouse.y)-(1-HORIZON_NDC))/2/S;
    for(let i=lamps.length-1;i>=0;i--){const l=lamps[i],depth=Math.min(1,l.s/.09);
      if(mouse.on&&!calm){const dx=l.x-mx,dy=l.y-my,g=Math.exp(-(dx*dx+dy*dy)/.02)*dt*(.4+depth);l.vx+=Math.max(-3,Math.min(3,mouse.vx))*g*.5;l.vy-=Math.max(-3,Math.min(3,mouse.vy))*g*.35;}   // a finger makes a breeze
      const damp=Math.exp(-dt*1.1);l.vx*=damp;l.vy*=damp;l.x+=(l.vx+.007*Math.sin(t*.35+l.ph)*(.3+depth))*dt;l.y+=(l.vy-l.v*(calm?.5:1))*dt;l.age=(l.age||0)+dt;
      if(l.x>hw+.08)l.x=-hw-.08;if(l.x<-hw-.08)l.x=hw+.08;
      if(l.y<top){if(i>=born){lamps.splice(i,1);continue;}l.y=l.near!==undefined?wl+.1:wl-.012;l.x=(Math.random()*2-1)*(hw-.04);l.vx=l.vy=l.age=0;l.born=true;}
      if(l.y>wl+.1)l.y=wl+.1;
      const flick=.86+.14*Math.sin(t*7+l.ph*9)*Math.sin(t*3.1+l.ph),a=(l.born?Math.min(1,l.age*.6):1)*flick,s=l.s;
      if(l.near!==undefined){const A=live[l.near];if(A){A.x=l.x;A.y=l.y;A.rot=.07*Math.sin(t*.8+l.ph)+l.vx*.5;}FX.dot(l.x,l.y+s*.1,s*1.7,1,.42,.13,.3*a);FX.dot(l.x,l.y+s*.33,s*.34,1,.8,.4,.5*a);}
      else{FX.add(l.x,l.y-s*.32,l.x,l.y+s*.34,s*.62,1,.5,.16,.75*a,2*a);FX.dot(l.x,l.y+s*.34,s*.3,1,.85,.5,1.3*a);FX.dot(l.x,l.y,s*2.6,1,.4,.12,.16*a);}}};
  return {back,front,lights,actors,fx:{front:true,water:[wl+.002,.3,.75],step,
    tap(t,x,y){if(lamps.length<born+24)lamps.push({x,y:Math.min(y,wl-.01),s:.036,v:.06,ph:Math.random()*6.3,vx:0,vy:-.05,age:0,born:true});fxSound('release');return true;}}};
}
