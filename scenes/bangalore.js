const THEME={id:'bangalore',name:'A garden in Bengaluru',title:'With Gratitude',sound:'garden',falls:'petals',wind:.6,
  ui:{shut:'Back to the garden',hint:'Swipe to stir the blossom. Tap a lantern.'},
  sky:{c0:[.98,.62,.42],c1:[.55,.3,.5],c2:[.12,.1,.3],aA:[.4,.9,.8],aB:[.5,.4,.95],aurora:0,stars:.7,moon:{on:1,x:-.5,y:.6}},
  card:{accent:['#ffd98a','#d8952e'],solid:'#4a1638',headline:'Thank You'},
  greeting:{msg:'Thank you for your hard work, your patience and your kindness this year. It has been a privilege to work with you. Wishing you and your families a restful season, and a happy and healthy new year.'}};
function starLantern(c,col){line(c,.02,'#5a3a30',0,0,0,.28);const pt=(k,r)=>{const a=-Math.PI/2+k*Math.PI/5;return [Math.cos(a)*r,.78+Math.sin(a)*r];};
  for(let k=0;k<10;k+=2){const o=pt(k,.5),l=pt(k-1,.21),r=pt(k+1,.21);c.fillStyle=col[0];poly(c,[o,l,[0,.78]]);c.fill();c.fillStyle=col[1];poly(c,[o,r,[0,.78]]);c.fill();const m=[o[0]*.5,.78+(o[1]-.78)*.5];oval(c,m[0],m[1],.03,.03,'rgba(255,250,220,.9)');}
  c.fillStyle=rg(c,0,.78,.34,[[0,'rgba(255,250,215,.95)'],[1,'rgba(255,230,150,0)']]);c.fillRect(-.4,.38,.8,.8);line(c,.018,'#f2c14a',0,.96,0,1.42);oval(c,0,1.3,.035,.035,'#f2c14a');}
function parakeet(c,flip){c.save();if(flip)c.scale(-1,1);c.fillStyle='#3f9a4a';poly(c,[[-.12,-.2],[.06,-.24],[-.16,.42]]);c.fill();oval(c,.0,-.36,.17,.28,lg(c,-.15,0,.15,0,[[0,'#4fae52'],[1,'#8fd46a']]),.15);oval(c,-.06,-.32,.1,.23,'#3a8f48',.2);oval(c,.06,-.7,.145,.14,'#7ccc60');c.strokeStyle='#e0708a';c.lineWidth=.03;c.beginPath();c.arc(.05,-.69,.14,.5,2.5);c.stroke();c.fillStyle='#d8303c';c.beginPath();c.moveTo(.17,-.76);c.quadraticCurveTo(.31,-.74,.23,-.59);c.quadraticCurveTo(.18,-.62,.16,-.66);c.fill();oval(c,.1,-.73,.028,.03,'#fff');oval(c,.105,-.73,.017,.019,'#14161f');line(c,.025,'#a08070',-.03,-.1,-.03,-.04);line(c,.025,'#a08070',.06,-.1,.06,-.04);c.restore();}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(80),lights=[],actors=[];
  const hill=(y,a,fr,s,c0,c1)=>{b.fillStyle=lg(b,0,y-a,0,.1,[[0,c0],[1,c1]]);b.beginPath();b.moveTo(-hw-.1,.2);for(let x=-hw-.1;x<=hw+.1;x+=.01)b.lineTo(x,y-a*noise1(x*fr+s)-.012*noise1(x*38+s));b.lineTo(hw+.1,.2);b.fill();};
  hill(.02,.11,4,3,'#8a4a6a','#a05a68');hill(.05,.08,6,9,'#5e3c5c','#6a4a58');
  b.fillStyle=lg(b,0,.07,0,.42,[[0,'#7a8a4a'],[.25,'#5f7a42'],[1,'#36542f']]);b.fillRect(-hw-.1,.07,2*hw+.2,.6);
  // the glasshouse at dusk
  const gy=.115,glass=(x,w,h,ah)=>{b.fillStyle=lg(b,0,gy-h-ah,0,gy,[[0,'#ffe6b4'],[1,'#ffb760']]);b.beginPath();b.moveTo(x-w,gy);b.lineTo(x-w,gy-h);b.quadraticCurveTo(x-w*.9,gy-h-ah,x,gy-h-ah);b.quadraticCurveTo(x+w*.9,gy-h-ah,x+w,gy-h);b.lineTo(x+w,gy);b.closePath();b.fill();b.save();b.clip();b.strokeStyle='#fffaf0';b.lineWidth=.0035;for(let k=-6;k<=6;k++){b.beginPath();b.moveTo(x+k*w/6,gy);b.lineTo(x+k*w/6,gy-h);b.quadraticCurveTo(x+k*w/7,gy-h-ah*.7,x+k*w/13,gy-h-ah);b.stroke();}[h*.5,h,h+ah*.45].forEach(q=>{b.beginPath();b.moveTo(x-w,gy-q);b.lineTo(x+w,gy-q);b.stroke();});b.fillStyle='rgba(70,110,60,.5)';for(let k=0;k<9;k++){const px=x+(R()*2-1)*w*.9;b.beginPath();b.ellipse(px,gy,.012,.02+R()*.03,0,0,6.3);b.fill();}b.restore();
    b.strokeStyle='#fffaf0';b.lineWidth=.006;b.beginPath();b.moveTo(x-w,gy);b.lineTo(x-w,gy-h);b.quadraticCurveTo(x-w*.9,gy-h-ah,x,gy-h-ah);b.quadraticCurveTo(x+w*.9,gy-h-ah,x+w,gy-h);b.lineTo(x+w,gy);b.stroke();};
  pool(b,0,.02,.36,'255,190,110',.3);glass(-.16,.085,.07,.05);glass(.16,.085,.07,.05);glass(0,.1,.11,.085);
  b.fillStyle='#fffaf0';b.fillRect(-.03,gy-.225,.06,.032);b.beginPath();b.arc(0,gy-.225,.03,Math.PI,0);b.fill();line(b,.004,'#fffaf0',0,gy-.25,0,gy-.29);b.strokeStyle='#d8a060';b.lineWidth=.002;for(let k=-2;k<3;k++){b.beginPath();b.moveTo(k*.011,gy-.222);b.lineTo(k*.011,gy-.196);b.stroke();}
  box(b,-.022,gy-.06,.044,.06,.003,'#a8623a');lights.push({x:0,y:.03,kind:2,size:.45,col:[.32,.18,.07],ph:0,rate:.4});
  // path, lit by small lamps
  b.fillStyle=lg(b,0,.115,0,.4,[[0,'#e6c49a'],[1,'#b98a68']]);b.beginPath();b.moveTo(-.02,gy);b.lineTo(.02,gy);b.quadraticCurveTo(.07,.2,.23,.42);b.lineTo(-.23,.42);b.quadraticCurveTo(-.07,.2,-.02,gy);b.fill();
  // pink trumpet trees in flower
  const tree=(x,y,s)=>{line(b,.022*s,'#4a3038',x,y,x+.008*s,y-.12*s,x-.004*s,y-.2*s);line(b,.012*s,'#4a3038',x+.006*s,y-.12*s,x+.07*s,y-.21*s);line(b,.012*s,'#4a3038',x+.004*s,y-.13*s,x-.07*s,y-.2*s);
    for(let k=0;k<130;k++){const a=R()*6.3,q=Math.sqrt(R()),px=x+Math.cos(a)*q*.13*s,py=y-.265*s+Math.sin(a)*q*.095*s;oval(b,px,py,(.012+R()*.014)*s,(.01+R()*.011)*s,['#d8609a','#ec86b4','#f7a9cb','#ffd0e2'][Math.min(3,(k/130*3+R()*1.2)|0)]);}
    for(let k=0;k<26;k++){const px=x+(R()*2-1)*.13*s;oval(b,px,y+(R()-.3)*.02,.004,.002,'#f7a9cb');}};
  tree(-.255,.165,1.05);tree(.265,.17,1.1);if(hw>.5){tree(-.5,.2,1.3);tree(.52,.2,1.3);tree(-.75,.17,1.1);tree(.78,.17,1.1);}
  // rangoli in coloured powder and marigold, with lamps around it
  const ry=.21,sq=.36,ring=(r,n,rx,rr,col,off)=>{for(let k=0;k<n;k++){const a=(k+(off||0))/n*Math.PI*2;f.save();f.translate(0,ry);f.scale(1,sq);f.rotate(a);f.translate(r,0);oval(f,0,0,rx,rr,col);f.restore();}};
  f.save();f.translate(0,ry);f.scale(1,sq);oval(f,0,0,.142,.142,'#8a2a52');oval(f,0,0,.132,.132,'#fff4e2');oval(f,0,0,.124,.124,'#c8386a');oval(f,0,0,.088,.088,'#fff4e2');oval(f,0,0,.082,.082,'#2a7a7a');oval(f,0,0,.046,.046,'#fff4e2');oval(f,0,0,.042,.042,'#e8892a');f.restore();
  ring(.105,16,.019,.013,'#ffc23a');ring(.105,16,.009,.006,'#fff4e2');ring(.137,32,.0045,.0045,'#ffc23a',.5);ring(.063,12,.02,.01,'#fff4e2');ring(.063,12,.013,.006,'#f08aa8');ring(.024,8,.018,.008,'#ffe08a');oval(f,0,ry,.009,.004,'#c8386a');
  for(let k=0;k<10;k++){const a=(k+.5)/10*Math.PI*2,x=Math.cos(a)*.168,y=ry+Math.sin(a)*.168*sq;oval(f,x,y+.003,.012,.005,'#7a3a20');oval(f,x,y,.012,.004,'#b86030');lights.push({x,y:y-.0145,front:true,kind:3,size:.034,col:[.9,.6,.1],ph:k*1.3,rate:1},{x,y:y-.008,front:true,kind:2,size:.075,col:[.34,.18,.05],ph:k,rate:1});}
  // branch overhead, with star lanterns
  line(b,.012,'#4a3038',-hw-.02,-.5,-.12,-.47,.08,-.485,hw+.02,-.45);
  for(let k=0;k<70;k++){const x=(R()*2-1)*(hw+.02);oval(b,x,-.48+(R()-.5)*.055,.009+R()*.009,.007+R()*.007,['#d8609a','#ec86b4','#f7a9cb','#5f8a4a'][R()*4|0]);}
  const L=(x,y,s,col,g,say,ph)=>{actors.push({x,y,s,box:[-.55,-.02,.55,1.45],hit:[-.45,.25,.45,1.25],sway:.05,rate:1.1,ph,jump:0,kick:.12,draw:c=>starLantern(c,col),snd:'pat',say});lights.push({x,y:y+.78*s,kind:2,size:s*1.7,col:g,ph,rate:.7});};
  L(-.185,-.475,.165,['#ffb03a','#e8842a'],[.45,.26,.08],['Thank you for your hard work this year.','Thank you for your care with every detail.'],0);
  L(.0,-.48,.215,['#f05a7a','#c8345c'],[.48,.17,.18],['Thank you, most sincerely.','It is a privilege to work with you.'],1.4);
  L(.19,-.465,.16,['#5ac0b0','#2f8f8a'],[.12,.36,.32],['Thank you for your patience and your kindness.','Thank you for making the distance feel small.'],2.6);
  if(hw>.5){L(-.45,-.48,.18,['#f05a7a','#c8345c'],[.4,.14,.15],['Wishing your families good health.'],.7);L(.45,-.45,.18,['#ffb03a','#e8842a'],[.4,.24,.08],['Wishing you a restful holiday.'],2);}
  // two parakeets on a garden bench rail, and a filter coffee
  line(f,.009,'#6a4234',-.285,.2,-.17,.2);line(f,.008,'#6a4234',-.272,.2,-.272,.262);line(f,.008,'#6a4234',-.183,.2,-.183,.262);
  actors.push({x:-.25,y:.2,s:.105,box:[-.4,-.95,.4,.46],draw:c=>parakeet(c),sway:.03,rate:1.3,jump:.03,snd:'chirp',say:['Wishing you and your family a peaceful holiday.','We hope you have time to rest.']});
  actors.push({x:-.203,y:.2,s:.1,box:[-.4,-.95,.4,.46],draw:c=>parakeet(c,1),sway:.03,rate:1.5,ph:2,jump:.03,snd:'chirp',say:['Wishing you a happy new year.']});
  box(f,.183,.238,.1,.009,.003,'#8a5a3e');line(f,.007,'#6a4234',.195,.245,.195,.272);line(f,.007,'#6a4234',.271,.245,.271,.272);lights.push({x:.233,y:.17,smoke:true,scale:.8});
  actors.push({x:.233,y:.24,s:.085,box:[-.5,-.9,.5,.05],jump:.02,snd:'pour',say:['A filter coffee for you. You have earned it.','Please take a well-deserved break.'],draw:c=>{const m=(x0,x1)=>lg(c,x0,0,x1,0,[[0,'#b07a34'],[.3,'#ffe6a4'],[.6,'#d8a04a'],[1,'#8a5a24']]);c.fillStyle=m(-.42,.42);poly(c,[[-.4,-.3],[.4,-.3],[.32,0],[-.32,0]]);c.fill();oval(c,0,-.3,.4,.06,'#8a5a24');c.fillStyle=m(-.24,.24);poly(c,[[-.24,-.78],[.24,-.78],[.18,-.24],[-.18,-.24]]);c.fill();oval(c,0,-.78,.25,.05,'#ffe6a4');oval(c,0,-.775,.21,.038,'#c89468');box(c,-.255,-.8,.51,.03,.015,'#f0c874');}});
  f.fillStyle=lg(f,0,.29,0,.4,[[0,'rgba(54,84,47,0)'],[1,'rgba(30,50,30,.75)']]);f.fillRect(-hw-.1,.29,2*hw+.2,.4);
  return {back,front,lights,actors};
}
