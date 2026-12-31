/* A quiet full moon night in Sri Lanka. Kept respectful on purpose: no image of the Buddha, nothing in fancy dress, no jokes, and the
   fireworks always burst behind the stupa, never across it. */
const THEME={id:'srilanka',name:'Full moon over the stupa',title:'Happy New Year',sound:'lanka',falls:'none',
  sky:{c0:[.46,.27,.3],c1:[.12,.12,.3],c2:[.02,.03,.13],aA:[.4,.8,.8],aB:[.6,.4,.95],aurora:0,stars:.9,moon:{on:1,x:-.42,y:.5}},
  card:{accent:['#ffe2a6','#d99a3e'],solid:'#1c1c44',headline:'Happy New Year'},
  ui:{hint:'Tap the sky for fireworks.',shut:'Back to the lake'},
  greeting:{msg:'සුබ නව වසරක් වේවා\nMay the new year bring you peace, good health and happiness.'}};
const FLAG=['#2f55c8','#f2c53a','#c8322e','#f4efe6','#e8812e'];   // the Buddhist flag: blue, yellow, red, white, orange, then all five together
function flag(b,x,y,w,h){for(let k=0;k<5;k++){b.fillStyle=FLAG[k];b.fillRect(x+w*k/6,y,w/6+.0003,h);b.fillRect(x+w*5/6,y+h*k/5,w/6,h/5+.0002);}}
function stupa(b,x,y,s){b.save();b.translate(x,y);b.scale(s,s);const wht=(a,c)=>lg(b,-a,0,a,0,[[0,'#f0e8ea'],[.4,'#d9cfda'],[1,c||'#7f789c']]);
  b.fillStyle=lg(b,0,-.16,0,0,[[0,'#cfc5d2'],[1,'#a196b4']]);b.fillRect(-1.3,-.12,2.6,.12);b.fillStyle='#e6dde4';b.fillRect(-1.33,-.135,2.66,.022);   // the wall of elephants round the terrace
  for(let k=0;k<26;k++){const X=-1.25+k*.1;oval(b,X,-.058,.028,.036,'#867c9e');oval(b,X,-.045,.01,.04,'#b9afc6');}
  [[1.0,-.12],[.94,-.18],[.88,-.24]].forEach(([w,t])=>{b.fillStyle=wht(w);b.fillRect(-w,t-.06,2*w,.062);b.fillStyle='rgba(255,250,240,.6)';b.fillRect(-w,t-.06,2*w,.01);});
  b.fillStyle=wht(.82);b.beginPath();b.moveTo(-.8,-.3);b.bezierCurveTo(-.86,-.78,-.5,-1.12,0,-1.12);b.bezierCurveTo(.5,-1.12,.86,-.78,.8,-.3);b.fill();
  b.fillStyle=rg(b,-.34,-.8,.6,[[0,'rgba(255,252,244,.5)'],[1,'rgba(255,252,244,0)']]);b.fill();b.strokeStyle='rgba(110,98,140,.4)';b.lineWidth=.012;[-.36,-.42].forEach(Y=>{b.beginPath();b.moveTo(-.81,Y);b.lineTo(.81,Y);b.stroke();});
  b.fillStyle=wht(.2);b.fillRect(-.19,-1.34,.38,.25);b.fillStyle='#efe6e8';b.fillRect(-.215,-1.36,.43,.035);b.fillRect(-.21,-1.115,.42,.025);oval(b,0,-1.225,.05,.05,'#e2b65a');b.strokeStyle='rgba(110,98,140,.45)';b.strokeRect(-.15,-1.3,.3,.155);
  b.fillStyle=wht(.12);b.fillRect(-.1,-1.44,.2,.09);b.fillStyle=wht(.12);poly(b,[[-.125,-1.43],[.125,-1.43],[.022,-1.98],[-.022,-1.98]]);b.fill();b.strokeStyle='rgba(110,98,140,.42)';b.lineWidth=.011;for(let k=0;k<11;k++){const Y=-1.47-k*.045,w=.118-k*.0088;b.beginPath();b.moveTo(-w,Y);b.lineTo(w,Y);b.stroke();}
  b.fillStyle=lg(b,-.03,0,.03,0,[[0,'#ffe9a8'],[1,'#b98528']]);poly(b,[[-.028,-1.97],[.028,-1.97],[.008,-2.16],[-.008,-2.16]]);b.fill();oval(b,0,-2.17,.018,.024,'#fff6dc');b.restore();}
function palm(b,x,y,h,lean,col){b.strokeStyle=col;b.lineCap='round';b.lineWidth=h*.035;b.beginPath();b.moveTo(x,y);b.quadraticCurveTo(x+lean*h*.1,y-h*.6,x+lean*h*.3,y-h);b.stroke();const X=x+lean*h*.3,Y=y-h;for(let k=0;k<9;k++){const a=-2.95+k*.35+.12*(k%2),L=h*.42,ex=X+Math.cos(a)*L,ey=Y+Math.sin(a)*L*.6+L*.34;b.fillStyle=col;b.beginPath();b.moveTo(X,Y);b.quadraticCurveTo(X+Math.cos(a)*L*.6,Y+Math.sin(a)*L*.95,ex,ey);b.quadraticCurveTo(X+Math.cos(a)*L*.45,Y+Math.sin(a)*L*.45,X,Y);b.fill();}}
/* a heart-shaped leaf of the bodhi tree, with its long tip, hanging from (0,0) */
function leaf(f,x,y,s,rot,col){f.save();f.translate(x,y);f.rotate(rot);f.scale(s,s);line(f,.04,'#5a4a3a',0,-.25,0,0);f.fillStyle=col;f.beginPath();f.moveTo(0,0);f.bezierCurveTo(-.3,-.16,-.56,.12,-.4,.42);f.bezierCurveTo(-.28,.64,-.08,.7,-.02,.86);f.lineTo(0,1.12);f.lineTo(.02,.86);f.bezierCurveTo(.08,.7,.28,.64,.4,.42);f.bezierCurveTo(.56,.12,.3,-.16,0,0);f.fill();line(f,.022,'rgba(225,240,190,.4)',0,.02,0,.85);[-1,1].forEach(k=>[.2,.4].forEach(Y=>line(f,.014,'rgba(225,240,190,.26)',0,Y+.08,k*.3,Y-.03)));f.restore();}
/* an eight-sided paper lantern of the kind made for Vesak. o: two colours */
const kudu=(a,d)=>c=>{line(c,.012,'#6a5a4a',0,-.95,0,-.34);const oct=(x,y,r)=>poly(c,[...Array(8)].map((_,k)=>[x+Math.cos((k+.5)*.7854)*r,y+Math.sin((k+.5)*.7854)*r]));
  for(let k=-3;k<=3;k++){c.fillStyle=k%2?a:d;c.fillRect(k*.075-.024,.24,.048,.62-.05*Math.abs(k));}[-1,1].forEach(k=>{for(let j=0;j<2;j++){c.fillStyle=j?a:d;c.fillRect(k*.4-.03+j*.032,.08,.028,.36);}});
  [[-.4,0],[.4,0]].forEach(p=>{oct(p[0],p[1],.13);c.fillStyle=rg(c,p[0],p[1],.14,[[0,'#ffe9b0'],[1,d]]);c.fill();});oct(0,0,.35);c.fillStyle=rg(c,0,0,.36,[[0,'#fff0c0'],[.45,'#ffd38a'],[1,a]]);c.fill();c.strokeStyle='rgba(255,246,220,.85)';c.lineWidth=.02;c.stroke();oct(0,0,.18);c.stroke();for(let k=0;k<8;k++){const q=(k+.5)*.7854;line(c,.013,'rgba(255,246,220,.6)',Math.cos(q)*.18,Math.sin(q)*.18,Math.cos(q)*.35,Math.sin(q)*.35);}};
function lotus(c){oval(c,.02,.03,.62,.13,'#1f4a48');oval(c,.02,.015,.6,.115,'#39706a');const p=(a,L,w,col)=>{c.save();c.rotate(a);c.fillStyle=lg(c,0,-L,0,0,[[0,col],[1,'#fff1ee']]);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-w,-L*.4,-w*.7,-L*.8,0,-L);c.bezierCurveTo(w*.7,-L*.8,w,-L*.4,0,0);c.fill();c.restore();};
  [-1.25,1.25,-.95,.95].forEach(a=>p(a,.44,.15,'#e58aa8'));[-.62,.62].forEach(a=>p(a,.5,.17,'#ee9ab4'));[-.3,.3].forEach(a=>p(a,.54,.17,'#f4adc2'));p(0,.55,.17,'#f8bfd0');}
/* an elephant in profile, facing right, as they are in the wild: no harness and no ornament */
function elephant(c,o){const d='#59586c',m='#77768a',l='#9a98aa';[[-.34,d],[.16,d],[-.2,m],[.3,m]].forEach(([x,q])=>{box(c,x-.08,-.42,.16,.42,.05,q);[-.045,0,.045].forEach(k=>oval(c,x+k,-.02,.02,.016,'#c9c2c6'));});
  c.strokeStyle=d;c.lineWidth=.03;c.lineCap='round';c.beginPath();c.moveTo(-.46,-.62);c.quadraticCurveTo(-.58,-.45,-.53,-.24);c.stroke();oval(c,-.53,-.22,.024,.04,'#3a394a');
  oval(c,-.06,-.6,.45,.3,lg(c,0,-.92,0,-.3,[[0,l],[.6,m],[1,d]]));oval(c,.37,-.74,.22,.215,lg(c,0,-.96,0,-.5,[[0,l],[1,m]]));oval(c,.33,-.9,.12,.08,l);
  c.strokeStyle=m;c.lineWidth=.12;c.beginPath();c.moveTo(.52,-.68);c.bezierCurveTo(.68,-.5,.6,-.2,.74,-.2);c.stroke();c.lineWidth=.075;c.beginPath();c.moveTo(.72,-.2);c.bezierCurveTo(.84,-.2,.86,-.32,.83,-.4);c.stroke();[-.55,-.46,-.37].forEach((y,k)=>line(c,.01,'rgba(60,58,80,.5)',.555+k*.012,y,.655+k*.01,y-.02));
  c.fillStyle=lg(c,.05,0,.36,0,[[0,d],[1,'#8b899c']]);c.beginPath();c.moveTo(.33,-.86);c.bezierCurveTo(.08,-.96,.02,-.72,.1,-.52);c.bezierCurveTo(.16,-.4,.28,-.46,.33,-.62);c.fill();[[.13,-.56],[.17,-.5],[.12,-.64]].forEach(p=>oval(c,p[0],p[1],.018,.014,'#c9a6a8'));
  oval(c,.45,-.77,.024,.028,'#17131f');oval(c,.457,-.78,.008,.008,'#fff');c.strokeStyle='rgba(50,48,68,.6)';c.lineWidth=.012;c.beginPath();c.arc(.45,-.77,.045,3.5,6);c.stroke();c.beginPath();c.arc(.46,-.6,.07,.5,1.7);c.stroke();
  if(o.lotus){c.save();c.translate(.83,-.42);c.scale(.36,.36);[-.8,.8,-.4,.4,0].forEach(a=>{c.save();c.rotate(a);oval(c,0,-.28,.12,.27,a?'#f0a0b8':'#fbd3de');c.restore();});c.restore();}}
function peacock(c){for(let k=0;k<17;k++){const y=-.36+k*.021,L=.72+.12*Math.sin(k*.19)-.012*Math.abs(k-8);line(c,.03,k%2?'#1d6a56':'#2b8a68',-.02,-.38+k*.006,-.4,y+.02,-L-.12,y+.1);}for(let k=0;k<15;k++){const x=-.28-(k*.37%1)*.56,y=-.33+(k*.61%1)*.24+(-x-.28)*.13;oval(c,x,y,.036,.026,'#c9a24a');oval(c,x+.004,y,.024,.018,'#1f9fb0');oval(c,x+.008,y,.011,.01,'#17246a');}
  line(c,.022,'#8a7a68',.02,-.2,.03,0,.09,0);line(c,.022,'#8a7a68',.09,-.2,.1,0,.16,0);oval(c,.05,-.34,.2,.15,lg(c,-.1,0,.25,0,[[0,'#1c7a78'],[1,'#2456c0']]),-.25);c.fillStyle=lg(c,0,-.86,0,-.3,[[0,'#2a6ad8'],[1,'#1f4bb0']]);c.beginPath();c.moveTo(.06,-.42);c.bezierCurveTo(.2,-.55,.1,-.7,.15,-.82);c.lineTo(.25,-.82);c.bezierCurveTo(.24,-.68,.36,-.5,.24,-.3);c.fill();
  oval(c,.205,-.85,.07,.06,'#2a6ad8');oval(c,.23,-.845,.032,.022,'#f2efe6');oval(c,.232,-.852,.014,.014,'#15101c');c.fillStyle='#b9a88a';poly(c,[[.265,-.865],[.34,-.835],[.265,-.825]]);c.fill();[-.3,-.05,.2].forEach(a=>{const x=.18+Math.sin(a)*.17,y=-.9-Math.cos(a)*.13;line(c,.01,'#2a6ad8',.19,-.9,x,y);oval(c,x,y,.018,.016,'#1f9fb0');});}
/* the tall brass oil lamp lit at the start of good things, with a cockerel on top */
function brassLamp(c){const g=lg(c,-.2,0,.2,0,[[0,'#8a5c1e'],[.35,'#ffe08c'],[1,'#8f5f20']]);oval(c,0,-.03,.27,.05,g);oval(c,0,-.075,.19,.04,g);oval(c,0,-.12,.1,.045,g);c.fillStyle=g;c.fillRect(-.032,-.78,.064,.68);[-.28,-.46,-.62].forEach(y=>oval(c,0,y,.062,.03,g));c.beginPath();c.moveTo(-.27,-.76);c.quadraticCurveTo(0,-.6,.27,-.76);c.closePath();c.fill();oval(c,0,-.76,.27,.045,'#f4cf78');oval(c,0,-.758,.22,.03,'#7a4f1c');c.fillStyle=g;c.fillRect(-.022,-.95,.044,.2);
  oval(c,-.01,-1.0,.085,.06,g);c.beginPath();c.moveTo(-.07,-1.0);c.quadraticCurveTo(-.2,-1.03,-.16,-1.15);c.quadraticCurveTo(-.1,-1.06,-.03,-1.04);c.fill();c.beginPath();c.moveTo(.02,-1.02);c.lineTo(.045,-1.13);c.lineTo(.1,-1.13);c.lineTo(.08,-.98);c.fill();oval(c,.075,-1.14,.036,.034,g);poly(c,[[.105,-1.15],[.15,-1.135],[.105,-1.125]]);c.fill();[.05,.08].forEach(x=>oval(c,x,-1.18,.014,.02,'#d9a040'));}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(21),lights=[],actors=[],big=hw>.6,wl=.085,sx=big?.1:.085,ss=big?.215:.182,top=wl-.004;
  ridges(b,hw,[{y:.05,a:.13,f:1.6,s:14,c:['#4e4474','#3e3866'],cap:'rgba(255,220,210,.25)'},{y:.075,a:.06,f:2.7,s:9,c:['#2f3058','#23264a'],cap:'rgba(255,220,210,.14)'}]);
  for(let x=-hw-.02;x<hw+.05;x+=.03+R()*.045){const h=.06+R()*.075;if(Math.abs(x-sx)>ss*1.25)palm(b,x,wl,h,R()*2-1,'#171c38');}for(let x=-hw-.05;x<hw+.05;x+=.014)oval(b,x,wl-.004,.016,.012+R()*.012,'#171c38');
  pool(b,sx,-.02,.42,'255,190,130',.16);stupa(b,sx,top,ss);
  // strings of flags from the spire to the ground
  [-1,1].forEach(k=>{const x0=sx,y0=top-1.98*ss,x1=sx+k*ss*1.42,y1=top-.16*ss,at=t=>[x0+(x1-x0)*t,y0+(y1-y0)*t+Math.sin(t*Math.PI)*.03];b.strokeStyle='rgba(240,232,226,.6)';b.lineWidth=.0011;b.beginPath();for(let j=0;j<=20;j++)b.lineTo(...at(j/20));b.stroke();for(let j=1;j<9;j++){const p=at(j/9.2);flag(b,p[0]-.0085,p[1],.017,.0115);}});
  // the lake, with the moon and the white stupa laid across it
  b.fillStyle=lg(b,0,wl,0,.3,[[0,'#6f4c66'],[.3,'#33335f'],[1,'#10183a']]);b.fillRect(-hw-.1,wl,2*hw+.2,1);
  b.save();b.beginPath();b.rect(-hw-.1,wl,2*hw+.2,.19);b.clip();b.globalAlpha=.3;b.translate(0,wl+.002);b.scale(1,-.52);stupa(b,sx,0,ss);b.restore();
  for(let k=0;k<34;k++){const y=wl+.004+k*.0052;b.fillStyle=`rgba(40,38,78,${.1+R()*.2})`;b.fillRect(sx-ss*1.4+R()*.03,y,ss*2.8,.0016);}
  const mx=-.42*hw;for(let k=0;k<38;k++){const y=wl+.006+k*.0046,w=.045+.05*R()+k*.0006;b.fillStyle=`rgba(255,240,214,${.38*(1-k/44)*(.4+.6*R())})`;b.fillRect(mx-w/2+(R()-.5)*.03,y,w,.0022);}
  for(let k=0;k<90;k++){const y=wl+.008+R()*.18;b.fillStyle=`rgba(255,220,205,${.04+R()*.09})`;b.fillRect((R()*2-1)*hw,y,.012+R()*.05,.0013);}
  for(let k=0;k<(big?26:13);k++){const x=(R()*2-1)*hw,y=.165+R()*.07,r=.014+R()*.016;oval(b,x,y,r,r*.24,k%2?'#2b5c5a':'#24504f');b.fillStyle='rgba(190,230,210,.25)';b.fillRect(x-r*.6,y-r*.12,r*1.1,.001);}
  // little clay lamps along the far shore
  const flames=[],n=big?26:13;for(let k=0;k<n;k++){const x=-hw+.02+k*(2*hw-.04)/(n-1);if(Math.abs(x-sx)<ss*1.36&&k%2)continue;oval(b,x,wl-.003,.005,.0028,'#a8603a');flames.push([x,wl-.007,.45]);b.fillStyle='rgba(255,190,110,.3)';b.fillRect(x-.0015,wl+.004,.003,.022);}
  // the near bank
  f.fillStyle=lg(f,0,.25,0,.42,[[0,'#4a4258'],[.22,'#2f2b48'],[1,'#13132c']]);f.beginPath();f.moveTo(-hw-.1,1);for(let x=-hw-.1;x<=hw+.11;x+=.01)f.lineTo(x,.254+.005*Math.sin(x*8));f.lineTo(hw+.1,1);f.fill();f.strokeStyle='rgba(255,220,190,.4)';f.lineWidth=.0024;f.beginPath();for(let x=-hw-.1;x<=hw+.11;x+=.01)f.lineTo(x,.254+.005*Math.sin(x*8));f.stroke();
  // a bough of the bodhi tree
  const bx=-hw-.02,by=big?-.42:-.405,q=big?1.35:1;f.strokeStyle='#33283a';f.lineCap='round';[[.017,0,0,.1,.03,.17,-.02,.3,.015],[.009,.1,.012,.14,-.03,.19,-.05,.235,-.045]].forEach(([w,...p])=>{f.lineWidth=w*q;f.beginPath();f.moveTo(bx+p[0]*q,by+p[1]*q);f.bezierCurveTo(bx+p[2]*q,by+p[3]*q,bx+p[4]*q,by+p[5]*q,bx+p[6]*q,by+p[7]*q);f.stroke();});
  for(let k=0;k<30;k++){const t=k/29,up=k%3===0;leaf(f,bx+(.015+t*(up?.225:.29))*q,by+(up?-.035-.008*Math.sin(k):.006+.008*Math.sin(k*2))*q,(.043+.014*R())*q,(R()-.5)*.9+(up?.2:0),['#2f6a4c','#3f7f56','#27583f','#4d8d5e'][k%4]);}
  const at=(x,y,s,box_,draw,o)=>actors.push({x,y,s,box:box_,draw,jump:.006,...o});
  // the stupa is painted already. A touch rings one soft bell
  at(sx,top,ss,[-.95,-2.15,.95,.02],()=>{},{back:true,jump:0,snd:'bowl',say:['May all beings be well and happy.','May there be peace in every home.']});
  [[.075,'#e27a94','#f4c25a'],[.165,'#6f8fd8','#f2e2c0'],[.262,'#f0a04a','#e27a94']].forEach(([x,a,d],k)=>at(bx+x*q,by+(.075+.022*(k%2))*q,.075*q,[-.58,-1,.58,.92],kudu(a,d),{sway:.05,rate:1.1,ph:k*1.7,snd:'bowl',say:[['May your way be bright.','Light, shared, is never less.'],['A light for those we miss.','May your home be peaceful.'],['May the year be gentle.','Good health and long life.']][k]}));
  (big?[[-.7,.205,.075],[-.2,.18,.055],[.02,.21,.07],[.3,.19,.055],[.72,.2,.08]]:[[-.09,.182,.045],[.02,.212,.058],[.29,.172,.05],[-.3,.158,.036]]).forEach(([x,y,s],k)=>at(x,y,s,[-.68,-.62,.68,.18],lotus,{back:true,bob:.03,rate:1.2,ph:k*1.3,snd:'bowl',say:['The lotus grows from the mud, and opens clean.','Open, a little at a time.']}));
  at(big?-.58:-.255,.284,big?.2:.168,[-.62,-1.02,.98,.04],c=>elephant(c,{lotus:true}),{bob:.003,rate:1.3,snd:'mmmf',say:['I have brought you a lotus.','Slowly, and together, into the new year.']});
  at(big?-.345:-.035,.286,big?.115:.095,[-.62,-1.02,.92,.04],c=>elephant(c,{}),{bob:.006,rate:2,ph:1,snd:'squeak',say:['My first new year!','I am staying close to my mother.']});
  const lx=big?.36:.105,ls=big?.2:.185,ly=.29;at(lx,ly,ls,[-.32,-1.24,.32,.04],brassLamp,{jump:0,snd:'bowl',say:['One lamp can light a thousand others.','For a bright beginning.']});[-.21,-.1,.02,.13,.22].forEach((k,i)=>flames.push([lx+k*ls,ly-(.765-.02*(i%2))*ls,1]));lights.push({x:lx,y:ly-.8*ls,front:true,kind:2,size:.24,col:[.4,.22,.08],ph:0,rate:1});
  at(big?.64:.292,.286,big?.2:.155,[-.92,-1.1,.38,.04],peacock,{sway:.012,rate:1.2,ph:2,snd:'chirp',say:['What a beautiful evening.','Look up. The moon is full.']});
  const show=fireworks({hw,ground:wl-.01,low:wl,high:-.6,auto:false,kinds:['chrys','peony','willow','ring','chrys','palm']}),flies=[...Array(big?22:13)].map(()=>[(R()*2-1)*hw,.02+R()*.2,R()*6.3,.3+R()*.5]);   // one firework for each tap, bursting where the finger was
  return {back,front,lights,actors,fx:{behind:true,front:true,split:true,water:[wl+.002,big?.3:.24,.9],tap(t,x,y){if(y>wl)return false;show.tap(t,x,y);return true;},step(dt,t){show.step(t);FX.cut();
    flames.forEach(([x,y,k],i)=>{const a=.85+.15*Math.sin(t*6.3+i*2.1)*Math.sin(t*2.7+i),l=k*.013*a;FX.add(x,y,x+.0012*k*Math.sin(t*2+i),y-l,.0042*k+.0008,1,.62,.22,1.5*a,.5*a);FX.dot(x,y-l*.4,.02*k,1,.45,.14,.32*a);});
    flies.forEach(([x,y,p,v])=>{const a=Math.sin(t*v*2+p);if(a>.2)FX.dot(x+.03*Math.sin(t*v+p),y+.014*Math.sin(t*v*1.7+p*2),.0032,.85,1,.4,(a-.2)*1.1);});}}};
}
