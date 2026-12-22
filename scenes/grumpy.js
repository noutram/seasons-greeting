const THEME={id:'grumpy',name:'Mild humbug',title:'Is It Over Yet?',sound:'grump',
  sky:{c0:[.3,.33,.42],c1:[.09,.11,.2],c2:[.02,.03,.08],aA:[.4,.9,.8],aB:[.5,.4,.95],aurora:0,stars:.7,moon:{on:1,x:.45,y:.6}},
  card:{accent:['#d8dde8','#8a94a8'],solid:'#1c212c',headline:'Mild Humbug'},
  greeting:{msg:'I know. Me too. It will be over soon, and then we can all go back to complaining about January.'}};
function badger(c){ // slumped in an armchair, in a dressing gown, with a mug
  box(c,-.46,-.95,.92,.75,.2,'#5d6b4c');box(c,-.4,-.89,.8,.6,.16,'#74845e');box(c,-.56,-.52,.24,.46,.1,'#5d6b4c');box(c,.32,-.52,.24,.46,.1,'#5d6b4c');box(c,-.42,-.24,.84,.18,.05,'#66764f');[-.42,.34].forEach(x=>box(c,x,-.07,.08,.08,.02,'#3c281a'));
  c.fillStyle='#7c4a58';c.beginPath();c.moveTo(-.24,-.6);c.quadraticCurveTo(-.38,-.3,-.33,-.12);c.lineTo(.33,-.12);c.quadraticCurveTo(.38,-.3,.24,-.6);c.closePath();c.fill();c.fillStyle='#e9ecf2';poly(c,[[-.1,-.62],[.1,-.62],[0,-.36]]);c.fill();line(c,.05,'#5e3542',-.31,-.3,.31,-.3);line(c,.035,'#94606e',-.11,-.62,0,-.34,.11,-.62);
  [-.17,.17].forEach(k=>{oval(c,k,-.05,.13,.075,'#8a97b8');oval(c,k,-.09,.1,.04,'#a9b4d0');});   // slippers
  line(c,.12,'#7c4a58',.25,-.5,.33,-.34,.17,-.38);oval(c,.15,-.39,.055,.05,'#2a2c34');line(c,.12,'#7c4a58',-.25,-.5,-.36,-.36,-.4,-.42);oval(c,-.42,-.44,.06,.05,'#2a2c34');
  box(c,.02,-.52,.15,.16,.02,'#f2f2ee');c.strokeStyle='#f2f2ee';c.lineWidth=.025;c.beginPath();c.arc(.02,-.44,.045,1.6,4.7);c.stroke();sign(c,.095,-.4,.13,.09,['NO'],{post:0,bg:'#f2f2ee',edge:'#f2f2ee',ink:'#a02030'});
  [-.19,.19].forEach(k=>{oval(c,k,-.99,.075,.07,'#1e2028');oval(c,k,-.99,.04,.035,'#f2f3f6');});oval(c,0,-.82,.25,.22,'#f4f5f8');
  [-1,1].forEach(k=>{c.fillStyle='#1e2028';c.beginPath();c.moveTo(k*.07,-1.03);c.quadraticCurveTo(k*.24,-1.0,k*.21,-.78);c.quadraticCurveTo(k*.15,-.68,k*.06,-.7);c.quadraticCurveTo(k*.02,-.86,k*.07,-1.03);c.fill();});
  eyes(c,0,-.84,.12,.042,-.6);[-1,1].forEach(k=>{line(c,.055,'#1e2028',k*.06,-.865,k*.18,-.885);line(c,.022,'#c8ccd6',k*.05,-.88,k*.19,-.93);});
  oval(c,0,-.69,.12,.09,'#fbfbfd');oval(c,0,-.735,.05,.035,'#14151b');c.strokeStyle='#14151b';c.lineWidth=.022;c.beginPath();c.arc(0,-.6,.07,3.7,5.72);c.stroke();}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(31),lights=[],actors=[];
  ridges(b,hw,[{y:-.02,a:.06,f:2,s:83,c:['#4a5570','#30394f'],cap:'rgba(215,222,238,.5)'}]);plain(b,hw,.03,.006,3,1,'#7f8aa6','#a0abc6');forest(b,hw,R,.05,.03,.05,['#171e30','#131929'],.45);plain(b,hw,.09,.008,2.3,2.2,'#939fbc','#c3cde2');
  const house=(x,w,ey,wall,roof)=>{const by=.15;b.fillStyle=lg(b,x-w/2,0,x+w/2,0,wall);b.fillRect(x-w/2,ey,w,by-ey);b.fillStyle=lg(b,0,ey-.13,0,ey,roof);poly(b,[[x-w/2-.025,ey+.008],[x,ey-.15],[x+w/2+.025,ey+.008]]);b.fill();};
  // next door: far too many lights
  const nx=-.155,nw=.23,ney=-.045;pool(b,nx,.03,.32,'255,90,140',.3);house(nx,nw,ney,[[0,'#9a5a6a'],[1,'#6a3a4e']],[[0,'#ffffff'],[1,'#cfd8f0']]);
  const party=[[1,.15,.2],[1,.85,.2],[.2,.6,1],[.3,1,.45],[1,.3,.9]];
  for(let j=0;j<6;j++)stringLights(b,lights,R,nx-nw/2,ney+.012+j*.032,nx+nw/2,ney+.012+j*.032,.012,9,party,.02);
  for(let k=0;k<=9;k++){const t=k/9;[-1,1].forEach(s=>lights.push({x:nx+s*t*(nw/2+.025),y:ney-.15+t*.158,kind:0,size:.022,col:party[(k+(s>0?2:0))%5],ph:R()*6.3,rate:3+R()*3}));}
  b.save();b.translate(nx,ney-.135);b.scale(.13,.13);line(b,.05,'#3a3040',-.5,.2,-.5,-.1);line(b,.05,'#3a3040',.5,.2,.5,-.1);sign(b,0,0,1.55,.46,['HO HO HO'],{post:0,bg:'#2a1038',edge:'#ff4fa0',ink:'#ffe08a'});b.restore();lights.push({x:nx,y:ney-.165,kind:2,size:.3,col:[.6,.15,.4],ph:1,rate:1},{x:nx,y:ney-.215,kind:1,size:.18,col:[1,.85,.45],ph:0,rate:5});
  box(b,nx-.075,.03,.055,.055,.004,'#ffe08a');box(b,nx+.02,.03,.055,.055,.004,'#ffe08a');box(b,nx-.02,.095,.04,.055,.004,'#2a7a4a');
  // our house: one lamp, curtains firmly drawn
  const gx=.15,gw=.215,gey=-.03;house(gx,gw,gey,[[0,'#59627a'],[1,'#3c4358']],[[0,'#e9eef8'],[1,'#aab6d0']]);
  box(b,gx-.085,.02,.075,.065,.003,'#c79a5a');b.fillStyle='#6a4c4a';poly(b,[[gx-.085,.02],[gx-.05,.02],[gx-.052,.085],[gx-.085,.085]]);b.fill();poly(b,[[gx-.01,.02],[gx-.046,.02],[gx-.044,.085],[gx-.01,.085]]);b.fill();b.strokeStyle='#252a38';b.lineWidth=.005;b.strokeRect(gx-.085,.02,.075,.065);box(b,gx-.092,.084,.089,.009,.003,'#dfe6f4');
  box(b,gx+.025,.035,.06,.115,.004,'#2c3344');oval(b,gx+.075,.095,.004,.004,'#b8a070');
  b.fillStyle='#75809a';b.fillRect(gx+.05,gey-.15,.03,.07);box(b,gx+.045,gey-.157,.04,.012,.004,'#eef2fa');lights.push({x:gx+.065,y:gey-.16,smoke:true,scale:.9});
  // the cast
  actors.push({x:-.075,y:.268,s:.215,box:[-.6,-1.1,.6,.05],draw:badger,snd:'grunt',sway:.012,rate:1.2,jump:.012,say:['Is it January yet?','I\'m not grumpy. This is my face.','I\'ll have one mince pie. ONE.','It gets earlier every year.','Fine. Merry whatever.']});
  actors.push({x:.12,y:.272,s:.16,box:[-.5,-1.15,.5,.05],snd:'rustle',say:['It\'s a perfectly good tree.','That\'s your lot.'],sway:.02,rate:1.6,jump:.02,draw:c=>{   // one twig, one bauble
    c.fillStyle='#8a4a38';poly(c,[[-.14,-.2],[.14,-.2],[.1,0],[-.1,0]]);c.fill();line(c,.035,'#5a4030',0,-.18,.02,-.55,-.02,-.95);[[0,-.4,-.22,-.55],[.01,-.52,.26,-.7],[0,-.68,-.18,-.82],[0,-.8,.13,-.92]].forEach(l=>{line(c,.022,'#5a4030',...l);const dx=(l[2]-l[0])/4,dy=(l[3]-l[1])/4;for(let k=1;k<5;k++)line(c,.012,'#4a7050',l[0]+dx*k,l[1]+dy*k,l[0]+dx*k+(dx>0?.03:-.03),l[1]+dy*k+.06);});
    line(c,.008,'#c8ccd6',.26,-.7,.27,-.58);oval(c,.27,-.51,.075,.075,rg(c,.245,-.54,.12,[[0,'#ff9a9a'],[.4,'#c8202c'],[1,'#5a0a14']]));}});
  actors.push({x:.225,y:.275,s:.19,box:[-.42,-1.2,.42,.05],snd:'sigh',say:['He asked for a quiet one. Of course he did.','I was built against my will.','Carrot\'s cold. Everything\'s cold.'],sway:.02,rate:1.1,ph:2,jump:.02,draw:c=>{   // even the snowman has had enough
    const g=(y,r)=>oval(c,0,y,r,r*.95,rg(c,-r*.35,y-r*.4,r*1.7,[[0,'#ffffff'],[.6,'#dce4f2'],[1,'#94a4c4']]));g(-.27,.29);g(-.64,.22);line(c,.03,'#5a3a22',-.18,-.7,-.34,-.52,-.12,-.55);line(c,.03,'#5a3a22',.18,-.7,.34,-.52,.12,-.55);g(-.95,.18);
    [-1,1].forEach(k=>{oval(c,k*.07,-.98,.024,.024,'#14161f');line(c,.02,'#14161f',k*.03,-1.02,k*.12,-1.05);});c.fillStyle='#e0862a';poly(c,[[.01,-.96],[-.19,-.9],[.01,-.89]]);c.fill();c.strokeStyle='#14161f';c.lineWidth=.02;c.beginPath();c.arc(.02,-.8,.06,3.7,5.7);c.stroke();box(c,-.2,-.82,.4,.07,.03,'#6a748c');box(c,.06,-.8,.08,.24,.02,'#6a748c');}});
  actors.push({x:-.232,y:.262,s:.15,box:[-.55,-1.2,.55,.05],hit:[-.5,-1.15,.5,0],snd:'knock',say:['And no jingling.','Read the sign.'],sway:.01,rate:1,jump:.015,draw:c=>{line(c,.05,'#6a5a48',0,0,0,-.6);sign(c,0,-.45,1.0,.66,['NO CAROLS','NO ELVES','NO "FUN"'],{post:0});}});
  bank(f,hw,R,.3,'#e2e8f4','#98a6c6');
  if(hw>.4){const sp=Math.max(.4,Math.min(1,hw/.85));pineBig(f,-hw+.045,.31,.7*sp+.1,'#10172a','#151d33','rgba(215,225,242,.75)');pineBig(f,hw-.02,.31,.8*sp+.1,'#10172a','#151d33','rgba(215,225,242,.75)');}
  return {back,front,lights,actors};
}
