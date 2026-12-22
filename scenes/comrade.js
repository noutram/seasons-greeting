const THEME={id:'comrade',name:'Comrade Claus',title:'Comrade Claus',sound:'union',
  sky:{c0:[.55,.16,.18],c1:[.2,.05,.13],c2:[.05,.015,.06],aA:[1,.4,.3],aB:[.9,.2,.3],aurora:0,stars:.8,moon:{on:0,x:.4,y:.6}},
  card:{accent:['#ffd84a','#d8902a'],solid:'#5a0e18',headline:'Merry Crisis'},
  greeting:{msg:'Season\u2019s greetings from the workers\u2019 collective of the North Pole. You already have enough stuff. Have a lie down instead.'}};
function claus(c){
  [-.12,.12].forEach(k=>{box(c,k-.08,-.2,.16,.18,.03,'#a81824');box(c,k-.09,-.1,.2,.11,.04,'#17171f');});
  oval(c,0,-.42,.3,.29,lg(c,-.3,0,.3,0,[[0,'#e02c38'],[1,'#a01420']]));box(c,-.045,-.68,.09,.5,.03,'#fff');box(c,-.3,-.38,.6,.075,.02,'#17171f');box(c,-.055,-.395,.11,.1,.02,'#f2c14a');
  line(c,.12,'#d02430',.24,-.56,.4,-.72,.4,-.88);oval(c,.4,-.9,.06,.05,'#fff');oval(c,.4,-.98,.075,.075,'#1d2030');   // raised fist, in a mitten
  line(c,.12,'#d02430',-.24,-.56,-.37,-.42,-.3,-.32);oval(c,-.29,-.31,.06,.06,'#1d2030');
  oval(c,0,-.79,.17,.17,'#f2c4a0');c.fillStyle='#fff';c.beginPath();c.moveTo(-.19,-.8);c.quadraticCurveTo(-.24,-.52,0,-.47);c.quadraticCurveTo(.24,-.52,.19,-.8);c.quadraticCurveTo(.1,-.7,0,-.72);c.quadraticCurveTo(-.1,-.7,-.19,-.8);c.fill();
  oval(c,-.06,-.71,.075,.035,'#f2f4fa',.25);oval(c,.06,-.71,.075,.035,'#f2f4fa',-.25);oval(c,0,-.755,.038,.03,'#e58a78');eyes(c,0,-.82,.065,.036);line(c,.028,'#fff',-.11,-.885,-.03,-.865);line(c,.028,'#fff',.11,-.885,.03,-.865);
  c.fillStyle='#1d2030';c.beginPath();c.ellipse(.03,-.96,.23,.1,-.14,0,6.3);c.fill();box(c,-.17,-.95,.34,.06,.02,'#12141f');c.fillStyle='#ffd84a';c.beginPath();for(let k=0;k<10;k++){const r=k%2?.017:.042,a=-Math.PI/2+k*Math.PI/5;c.lineTo(Math.cos(a)*r,-.97+Math.sin(a)*r);}c.closePath();c.fill();}
function fatCat(c){
  oval(c,0,-.36,.4,.36,lg(c,-.4,0,.4,0,[[0,'#8b8794'],[1,'#575361']]));c.fillStyle='#1c1b28';c.beginPath();c.moveTo(-.14,-.7);c.quadraticCurveTo(-.46,-.55,-.4,-.25);c.quadraticCurveTo(-.3,-.02,-.08,-.03);c.closePath();c.fill();c.beginPath();c.moveTo(.14,-.7);c.quadraticCurveTo(.46,-.55,.4,-.25);c.quadraticCurveTo(.3,-.02,.08,-.03);c.closePath();c.fill();
  oval(c,0,-.34,.17,.29,'#f4f1ea');[-.45,-.33,-.21].forEach(y=>oval(c,0,y,.018,.018,'#1c1b28'));c.fillStyle='#c8202c';poly(c,[[0,-.6],[-.13,-.66],[-.13,-.54]]);c.fill();poly(c,[[0,-.6],[.13,-.66],[.13,-.54]]);c.fill();
  c.fillStyle='#74707e';poly(c,[[-.24,-.9],[-.23,-1.13],[-.06,-.98]]);c.fill();poly(c,[[.24,-.9],[.23,-1.13],[.06,-.98]]);c.fill();oval(c,0,-.82,.27,.2,'#74707e');oval(c,-.07,-.74,.1,.07,'#cdc9d4');oval(c,.07,-.74,.1,.07,'#cdc9d4');c.fillStyle='#e08a98';poly(c,[[-.03,-.8],[.03,-.8],[0,-.765]]);c.fill();
  eyes(c,0,-.86,.105,.05,.3);c.strokeStyle='#ffd84a';c.lineWidth=.02;c.beginPath();c.arc(.105,-.855,.08,0,6.3);c.stroke();line(c,.01,'#ffd84a',.17,-.8,.24,-.6);[-1,1].forEach(k=>[-.02,.03].forEach(d=>line(c,.01,'#e8e6ee',k*.14,-.74+d,k*.33,-.76+d*2)));
  c.save();c.translate(.0,-1.0);c.rotate(.1);box(c,-.23,-.02,.46,.05,.02,'#14131d');box(c,-.15,-.34,.3,.34,.02,'#14131d');c.fillStyle='#c8202c';c.fillRect(-.15,-.09,.3,.06);c.restore();
  oval(c,-.37,-.3,.17,.18,'#b8935a');box(c,-.43,-.53,.12,.08,.03,'#a07c46');sign(c,-.37,-.19,.2,.22,['£'],{post:0,bg:'#b8935a',edge:'#b8935a',ink:'#3c2a10'});oval(c,-.24,-.33,.07,.06,'#74707e');oval(c,.35,-.35,.075,.07,'#74707e');}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(17),lights=[],actors=[];
  // poster sunburst behind the city
  b.save();b.globalCompositeOperation='lighter';for(let k=0;k<22;k++){const a=Math.PI+(k+.15)*Math.PI/22,z=a+Math.PI/44;b.fillStyle=rg(b,0,.05,1.15,[[0,'rgba(255,120,60,.3)'],[1,'rgba(255,60,50,0)']]);poly(b,[[0,.05],[Math.cos(a)*1.6,.05+Math.sin(a)*1.6],[Math.cos(z)*1.6,.05+Math.sin(z)*1.6]]);b.fill();}b.restore();
  for(let x=-hw-.05;x<hw+.05;){const w=.05+R()*.05,h=.1+R()*.2;b.fillStyle='#2c1024';b.fillRect(x,.08-h,w,h);b.fillStyle='rgba(255,190,90,.55)';for(let j=0;j<h/.022-1;j++)for(let i=0;i<w/.014-1;i++)if(R()<.3)b.fillRect(x+.005+i*.014,.088-h+j*.022,.006,.01);b.fillStyle='rgba(255,235,240,.75)';b.fillRect(x-.002,.078-h,w+.004,.006);x+=w+.004;}
  plain(b,hw,.08,.004,2.3,2.2,'#d8b4c0','#f4e0e4');
  // the department store
  const sw=.44,sy=-.15,by=.15;b.fillStyle=lg(b,-sw/2,0,sw/2,0,[[0,'#6e6478'],[.5,'#8c8296'],[1,'#544a60']]);b.fillRect(-sw/2,sy,sw,by-sy);box(b,-sw/2-.012,sy-.014,sw+.024,.022,.004,'#f6eef4');
  b.save();b.translate(0,sy-.022);b.scale(.2,.2);[-.7,.7].forEach(x=>line(b,.03,'#2a2030',x,.1,x,-.2));sign(b,0,0,1.95,.5,['BUY MORE STUFF'],{post:0,bg:'#1c0c1e',edge:'#ffd84a',ink:'#ffe9a0'});b.restore();for(let k=0;k<=14;k++){const x=-.195+k*.0279;lights.push({x,y:sy-.125,kind:0,size:.016,col:[1,.8,.3],ph:k*.9,rate:4},{x,y:sy-.02,kind:0,size:.016,col:[1,.8,.3],ph:k*.9+3,rate:4});}
  const pane=(x,y,w,h,lines,o)=>{b.fillStyle=rg(b,x,y+h/2,w*.7,[[0,'#ffe9b0'],[1,'#e09a48']]);b.fillRect(x-w/2,y,w,h);b.strokeStyle='#2a2030';b.lineWidth=.005;b.strokeRect(x-w/2,y,w,h);if(lines){b.save();b.translate(x,y+h*.86);b.scale(.1,.1);sign(b,0,0,w*8.4,h*7.2,lines,{post:0,...o});b.restore();}lights.push({x,y:y+h/2,kind:2,size:.2,col:[.3,.17,.06],ph:x*8,rate:1});};
  const red={bg:'#d8202c',edge:'#d8202c',ink:'#fff'};
  pane(-.125,-.125,.16,.085,['SALE! 10% OFF','THINGS YOU','DON\'T NEED'],red);pane(.125,-.125,.16,.085,['PEACE:','OUT OF STOCK'],{bg:'#ffd84a',edge:'#ffd84a'});
  pane(-.15,.02,.11,.1);pane(.15,.02,.11,.1);
  box(b,-.05,.03,.1,.12,.004,'#241a2c');box(b,-.045,.035,.042,.115,.002,'#c89a5a');box(b,.003,.035,.042,.115,.002,'#c89a5a');b.save();b.translate(0,.1);b.rotate(-.12);b.scale(.1,.1);sign(b,0,0,1.0,.36,['ON STRIKE'],{post:0});b.restore();
  // fat cat on the roof, clinging to the bonus
  actors.push({x:.12,y:sy-.13,s:.18,box:[-.6,-1.42,.5,.05],draw:fatCat,snd:'meow',sway:.03,rate:1.6,jump:.02,back:true,say:['But who will think of the shareholders?','I earned this by standing near it.','Trickle down? I\'ll have you know I\'m house trained.','You can\'t eat me, I\'m mostly cream.']});
  // the collective
  const placard=(c,x,top,w,h,lines,o)=>{line(c,.035,'#7a5230',.3,-.3,.3,top-.02);sign(c,x,top,w,h,lines,{post:0,...o});};
  actors.push({x:-.195,y:.266,s:.175,box:[-.6,-1.85,.62,.04],hit:[-.35,-1.2,.35,0],draw:c=>{placard(c,.2,-1.26,.86,.44,['SLEIGH','THE RICH'],red);reindeer(c,{look:1});},sway:.035,rate:2.6,snd:'snort',say:['Unpaid overtime since 1823.','One night a year? Try the training schedule.','He\'s got a union rep now. It\'s me.']});
  actors.push({x:.185,y:.262,s:.17,box:[-.55,-1.85,.62,.04],hit:[-.3,-1.15,.3,0],draw:c=>{placard(c,.05,-1.2,1.08,.6,['SEIZE THE MEANS','OF PRESENT','PRODUCTION'],{});elf(c,{look:-1});},sway:.045,rate:3,ph:1,snd:'squeak',say:['Toys for all! Batteries for all!','We make the toys. We take the biscuits.','I have never once been paid. I checked.']});
  actors.push({x:-.005,y:.275,s:.235,box:[-.5,-1.1,.52,.05],draw:claus,snd:'hoho',sway:.03,bob:.006,rate:2.6,ph:2,say:['I\'ve been giving it all away for free for years.','From each according to their chimney.','Workers of the world, put your feet up!','The naughty list is just billionaires now.']});
  // banknotes drift down with the snow
  for(let k=0;k<8;k++)actors.push({x:-.26+k*.075,y:0,s:.05,box:[-.55,-.3,.55,.3],fall:[-.95,.33,.06+.02*(k%3),k*.37],slide:.03,sway:.5,rate:1.1+.2*(k%3),ph:k*1.7,jump:0,kick:3,snd:'rustle',say:['Legally, this is just paper.','Finders keepers.'],
    draw:c=>{box(c,-.5,-.25,1,.5,.04,'#9cc88a');c.strokeStyle='#3e6a3a';c.lineWidth=.035;c.strokeRect(-.44,-.19,.88,.38);oval(c,0,0,.14,.14,'#3e6a3a');sign(c,0,.12,.24,.24,['£'],{post:0,bg:'#3e6a3a',edge:'#3e6a3a',ink:'#d8f0c8'});}});
  bank(f,hw,R,.3,'#fbeef0','#d49aac');
  return {back,front,lights,actors};
}
