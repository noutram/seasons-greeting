const THEME={id:'zen',name:'Snowman at peace',title:'Let It Go, Let It Snow',sound:'bowls',wind:.45,
  sky:{c0:[.72,.46,.42],c1:[.24,.2,.4],c2:[.05,.06,.17],aA:[.4,.9,.8],aB:[.5,.4,.95],aurora:0,stars:.6,moon:{on:1,x:0,y:.44}},
  card:{accent:['#ffd9b0','#d08a5a'],solid:'#2a2038',headline:'Be Here Snow'},
  greeting:{msg:'May you be well. May you be peaceful. May you want for nothing, and may nobody buy it for you anyway.'}};
const shutEyes=(c,x,y,gap,r)=>[-1,1].forEach(k=>{c.strokeStyle='#14161f';c.lineWidth=r*.55;c.lineCap='round';c.beginPath();c.arc(x+k*gap,y-r*.4,r,.35,2.8);c.stroke();});
function lotus(c,w){const petal=(x,s,a,col)=>{c.save();c.translate(x,.0);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-.13*s,-.12*s,0,-.3*s);c.quadraticCurveTo(.13*s,-.12*s,0,0);c.fill();c.restore();};
  for(let k=-3;k<=3;k++)petal(k*w*.24,1.05,k*.3,'#d9779a');for(let k=-3;k<=2;k++)petal((k+.5)*w*.25,.88,(k+.5)*.34,'#f0a3bd');oval(c,0,.0,w*.9,.05,'#c4607f');}
function monk(c){ // a snowman, sitting
  lotus(c,.46);const g=(x,y,rx,ry)=>oval(c,x,y,rx,ry,rg(c,x-rx*.35,y-ry*.4,rx*1.7,[[0,'#ffffff'],[.6,'#e4eafa'],[1,'#a2b0d8']]));
  g(-.2,-.17,.24,.1);g(.2,-.17,.24,.1);g(0,-.34,.26,.23);
  c.fillStyle='#e8873a';c.beginPath();c.moveTo(-.19,-.52);c.quadraticCurveTo(.05,-.42,.25,-.27);c.quadraticCurveTo(.24,-.18,.1,-.14);c.quadraticCurveTo(-.1,-.17,-.24,-.24);c.quadraticCurveTo(-.28,-.4,-.19,-.52);c.fill();c.strokeStyle='#b85f22';c.lineWidth=.014;[[-.2,-.44,.0,-.33,.2,-.2],[-.24,-.34,-.08,-.25,.1,-.17]].forEach(q=>{c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2],q[3],q[4],q[5]);c.stroke();});
  line(c,.032,'#5a3a22',-.22,-.42,-.38,-.26,-.27,-.19);line(c,.032,'#5a3a22',.22,-.42,.38,-.26,.27,-.19);
  for(let k=0;k<=10;k++){const a=Math.PI*k/10;oval(c,Math.cos(a)*.13,-.5+Math.sin(a)*.17,.019,.019,'#7a3a24');}
  g(0,-.68,.185,.175);shutEyes(c,0,-.7,.075,.035);c.fillStyle='#f08a24';poly(c,[[-.012,-.68],[.13,-.645],[-.012,-.62]]);c.fill();c.strokeStyle='#14161f';c.lineWidth=.017;c.beginPath();c.arc(0,-.645,.085,.75,2.4);c.stroke();
  [-1,1].forEach(k=>oval(c,k*.12,-.625,.03,.018,'rgba(245,150,160,.55)'));
  oval(c,.17,-.44,.014,.022,'#bfe4ff');oval(c,-.12,-.09,.012,.02,'#bfe4ff');   // a drip or two
  robin(c,-.02,-.845,.13);}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(108),lights=[],actors=[];
  // an enso, one brush stroke around the moon
  const my=((1-THEME.sky.moon.y)/2-(1-HORIZON_NDC)/2)/S,er=.125;for(let j=0;j<9;j++){b.strokeStyle=`rgba(255,226,200,${.4+R()*.35})`;b.lineWidth=.003+R()*.004;const r=er+(j-4)*.0024;b.beginPath();for(let k=0;k<=60;k++){const a=-1.1+k/60*(5.55-j*.05),q=r*(1+.012*Math.sin(a*2+1))+k*.00006*(j-4);b.lineTo(Math.cos(a)*q,my+Math.sin(a)*q);}b.stroke();}
  const mist=(y,h,a)=>{b.fillStyle=lg(b,0,y-h,0,y+h,[[0,'rgba(255,220,205,0)'],[.5,`rgba(255,220,205,${a})`],[1,'rgba(255,220,205,0)']]);b.fillRect(-hw-.1,y-h,2*hw+.2,2*h);};
  ridges(b,hw,[{y:-.05,a:.17,f:1.5,s:44,c:['#8a76a4','#6a5c8e'],cap:'rgba(255,235,228,.7)'}]);mist(-.03,.06,.5);
  ridges(b,hw,[{y:.01,a:.1,f:2.5,s:9,c:['#5e5488','#443e70'],cap:'rgba(250,228,226,.45)'}]);mist(.035,.04,.55);
  forest(b,hw,R,.07,.04,.07,['#2c2c56','#262650'],.5);plain(b,hw,.095,.006,2,1,'#cbb6d0','#efe0ea');
  // pagoda
  const roof=(y,w,h)=>{b.fillStyle='#5a2430';b.beginPath();b.moveTo(-w-.025,y-.014);b.quadraticCurveTo(-w*.65,y+.004,-w*.45,y-h);b.lineTo(w*.45,y-h);b.quadraticCurveTo(w*.65,y+.004,w+.025,y-.014);b.quadraticCurveTo(w*.8,y+.014,w*.6,y+.014);b.lineTo(-w*.6,y+.014);b.quadraticCurveTo(-w*.8,y+.014,-w-.025,y-.014);b.fill();
    b.fillStyle='#fdf4f6';b.beginPath();b.moveTo(-w-.02,y-.016);b.quadraticCurveTo(-w*.65,y-.004,-w*.45,y-h-.004);b.lineTo(w*.45,y-h-.004);b.quadraticCurveTo(w*.65,y-.004,w+.02,y-.016);b.quadraticCurveTo(w*.6,y+.006,0,y+.003);b.quadraticCurveTo(-w*.6,y+.006,-w-.02,y-.016);b.fill();
    [-1,1].forEach(s=>lights.push({x:s*(w+.018),y:y+.002,kind:0,size:.018,col:[1,.7,.35],ph:w*30+s,rate:.8}));};
  const tier=(y,w,h)=>{b.fillStyle='#8e3038';b.fillRect(-w,y-h,2*w,h);const n=5;for(let i=0;i<n;i++){const x=-w+.008+i*(2*w-.016)/n,ww=(2*w-.016)/n-.005;b.fillStyle=lg(b,0,y-h,0,y,[[0,'#ffe2a0'],[1,'#f0a24c']]);b.fillRect(x+.0025,y-h+.012,ww,h-.02);b.strokeStyle='#5a2430';b.lineWidth=.002;b.strokeRect(x+.0025,y-h+.012,ww,h-.02);b.beginPath();b.moveTo(x+.0025+ww/2,y-h+.012);b.lineTo(x+.0025+ww/2,y-.008);b.stroke();}lights.push({x:0,y:y-h/2,kind:2,size:w*2.6,col:[.34,.18,.06],ph:y*9,rate:1});};
  box(b,-.19,.115,.38,.022,.004,'#b9a4bc');box(b,-.17,.1,.34,.02,.004,'#cdbacf');
  tier(.1,.135,.085);roof(.02,.165,.05);tier(-.03,.1,.06);roof(-.085,.13,.045);tier(-.13,.07,.05);roof(-.175,.1,.05);line(b,.006,'#c89a4a',0,-.225,0,-.3);[-.245,-.262,-.279].forEach((y,i)=>oval(b,0,y,.013-i*.003,.004,'#e0b45a'));lights.push({x:0,y:-.3,kind:1,size:.09,col:[1,.8,.45],ph:0,rate:.6});
  pool(b,0,.14,.4,'255,170,110',.22);
  // raked gravel, rippling round two stones
  const rocks=[[-.17,.2,.035],[.2,.185,.028]];b.save();b.beginPath();b.rect(-hw-.1,.145,2*hw+.2,.3);b.clip();b.strokeStyle='rgba(120,96,140,.3)';b.lineWidth=.0022;for(let j=0;j<16;j++){b.beginPath();for(let k=0;k<=90;k++){const x=-hw-.05+(2*hw+.1)*k/90;let y=.152+j*.0105;rocks.forEach(r=>{const d=(x-r[0])/(r[2]*2.1);y+=(y<r[1]?-1:1)*.02*Math.exp(-d*d)*Math.exp(-Math.abs(y-r[1])*22);});k?b.lineTo(x,y):b.moveTo(x,y);}b.stroke();}b.restore();
  rocks.forEach(r=>{oval(b,r[0],r[1],r[2],r[2]*.62,lg(b,0,r[1]-.02,0,r[1]+.02,[[0,'#8a84a0'],[1,'#544e6e']]));oval(b,r[0]-.003,r[1]-r[2]*.4,r[2]*.8,r[2]*.27,'#fdf6fa');});
  // stone lanterns
  const lamp=(x,y,s)=>{b.save();b.translate(x,y);b.scale(s,s);box(b,-.2,-.08,.4,.08,.02,'#7a7490');box(b,-.07,-.45,.14,.38,.02,'#8a84a0');box(b,-.19,-.52,.38,.08,.02,'#7a7490');box(b,-.14,-.74,.28,.23,.02,'#8a84a0');box(b,-.09,-.7,.18,.15,.02,'#ffd890');b.fillStyle='#6c6684';b.beginPath();b.moveTo(-.3,-.72);b.quadraticCurveTo(-.1,-.78,0,-.93);b.quadraticCurveTo(.1,-.78,.3,-.72);b.closePath();b.fill();b.fillStyle='#fdf6fa';b.beginPath();b.moveTo(-.28,-.745);b.quadraticCurveTo(-.1,-.8,0,-.97);b.quadraticCurveTo(.1,-.8,.28,-.745);b.quadraticCurveTo(0,-.77,-.28,-.745);b.fill();b.restore();lights.push({x,y:y-.62*s,kind:2,size:.2,col:[.65,.36,.14],ph:x*7,rate:1});};
  lamp(-.235,.165,.15);lamp(.245,.16,.15);if(hw>.5){lamp(-.5,.2,.19);lamp(.5,.2,.19);}
  // the company
  pool(f,0,.2,.2,'255,200,150',.16);oval(f,0,.268,.1,.012,'rgba(90,70,120,.28)');
  actors.push({x:0,y:.238,s:.27,box:[-.52,-1.03,.52,.07],draw:monk,snd:'bowl',float:.012,rate:.9,jump:.045,say:['I am melting. This is fine.','Be like snow. Arrive quietly, cover everything, leave.','Attachment is the root of all wrapping paper.','I let go of my carrot once. It was still there.','You already have everything. Check behind the sofa.']});
  actors.push({x:-.19,y:.264,s:.15,box:[-.5,-1.35,.5,.12],hit:[-.35,-1,.35,.1],jump:.02,sway:.02,rate:.9,ph:1,snd:'bowl',say:['Ommm. Is it lunch?','I have been mindful for nearly four minutes.','My mind is empty. It was no trouble.'],draw:c=>{oval(c,0,.03,.4,.08,'#b04a5a');oval(c,0,.0,.36,.06,'#d0687a');penguin(c,{l:-.75,r:.75,zen:1});}});
  actors.push({x:.19,y:.266,s:.16,box:[-.45,-.85,.45,.08],hit:[-.38,-.7,.38,.05],jump:.02,snd:'bowl',say:['It\'s empty. You\'re welcome.','Nothing. It\'s what you always wanted.','No batteries required.'],draw:c=>{   // the perfect present
    box(c,-.27,-.4,.54,.4,.02,lg(c,-.27,0,.27,0,[[0,'#e8873a'],[1,'#a8501e']]));c.fillStyle='#4a2010';poly(c,[[-.27,-.4],[.27,-.4],[.2,-.5],[-.2,-.5]]);c.fill();c.fillStyle='#ffe2a0';c.fillRect(-.045,-.4,.09,.4);
    c.save();c.translate(.36,-.03);c.rotate(1.2);box(c,-.3,-.05,.34,.07,.02,'#c8682a');c.restore();sign(c,0,-.13,.5,.17,['NOTHING'],{post:0,bg:'#fff8ec',edge:'#d0a060'});[[-.1,-.62],[.03,-.72],[.13,-.6]].forEach(p=>oval(c,p[0],p[1],.014,.014,'#ffe9b8'));}});
  actors.push({x:.06,y:.268,s:.1,box:[-.62,-.6,.62,.1],jump:.015,squash:.015,rate:.8,snd:'bowl',say:['Has never tried. Already enlightened.','Zzz. (This is the whole teaching.)'],draw:c=>{   // a cat, curled up
    oval(c,0,-.2,.48,.22,'#5a5468');c.strokeStyle='#474254';c.lineWidth=.12;c.beginPath();c.moveTo(.42,-.12);c.quadraticCurveTo(.1,.08,-.3,-.02);c.stroke();oval(c,-.32,-.2,.2,.16,'#6a6478');c.fillStyle='#6a6478';poly(c,[[-.48,-.28],[-.47,-.46],[-.34,-.34]]);c.fill();poly(c,[[-.3,-.34],[-.18,-.46],[-.16,-.27]]);c.fill();shutEyes(c,-.32,-.19,.075,.035);oval(c,-.32,-.14,.02,.014,'#e8a0a8');}});
  if(hw>.5)actors.push({x:-.4,y:.262,s:.2,box:[-.5,-1.32,.5,.06],draw:c=>reindeer(c,{}),sway:.01,rate:.8,snd:'bowl',say:['My nose is a light unto myself.']});
  bank(f,hw,R,.3,'#f6eaf2','#b8a0c8');
  if(hw>.4){const sp=Math.max(.4,Math.min(1,hw/.85));pineBig(f,-hw+.045,.31,.7*sp+.1,'#1c1e42','#24264e','rgba(248,232,240,.8)');pineBig(f,hw-.02,.31,.8*sp+.1,'#1c1e42','#24264e','rgba(248,232,240,.8)');}
  return {back,front,lights,actors};
}
