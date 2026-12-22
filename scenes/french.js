const THEME={id:'french',name:'Christmas lunch in the rain',title:'Un Noël à l\u2019anglaise',sound:'rain',falls:'rain',wind:1.2,
  ui:{lang:'fr',open:'Ouvrir votre message',shut:'Retour sous la pluie',hint:'Balayez pour agiter la pluie. Touchez tout.',for:'Pour',dear:'Bonjour'},
  sky:{c0:[.4,.44,.5],c1:[.2,.23,.3],c2:[.09,.11,.16],aA:[.4,.9,.8],aB:[.5,.4,.95],aurora:0,stars:0,moon:{on:0,x:.4,y:.6}},
  card:{accent:['#ffe08a','#d0a03a'],solid:'#16284a',headline:'Joyeux Noël'},
  greeting:{msg:'Ici, pas de neige : il pleut. Mais le déjeuner de Noël est servi, et les choux de Bruxelles cuisent depuis novembre. Nous pensons à vous, et surtout à votre cuisine.'}};
function crown(c,x,y,w,col){c.fillStyle=col;c.beginPath();c.moveTo(x-w,y);for(let k=0;k<=6;k++)c.lineTo(x-w+k*w/3,y-(k%2?.08:.19));c.lineTo(x+w,y);c.closePath();c.fill();c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x-w,y-.03,2*w,.03);}
function bulldog(c){ // tweed, paper crown, perfectly happy
  c.fillStyle=lg(c,-.4,0,.4,0,[[0,'#6d5f45'],[1,'#4c4230']]);c.beginPath();c.moveTo(-.42,0);c.quadraticCurveTo(-.46,-.5,-.18,-.56);c.lineTo(.18,-.56);c.quadraticCurveTo(.46,-.5,.42,0);c.closePath();c.fill();c.strokeStyle='rgba(230,215,170,.18)';c.lineWidth=.012;for(let k=-4;k<5;k++){c.beginPath();c.moveTo(k*.09,-.52);c.lineTo(k*.09,0);c.stroke();}
  c.fillStyle='#f4f1ea';poly(c,[[-.13,-.58],[.13,-.58],[0,-.3]]);c.fill();c.fillStyle='#a02432';poly(c,[[-.04,-.54],[.04,-.54],[.06,-.24],[0,-.16],[-.06,-.24]]);c.fill();
  [-1,1].forEach(k=>{c.fillStyle='#a87850';poly(c,[[k*.17,-1.0],[k*.35,-1.03],[k*.3,-.84]]);c.fill();});oval(c,0,-.8,.28,.24,'#e9d8bf');oval(c,-.13,-.88,.13,.13,'#b98a5e');
  eyes(c,0,-.86,.13,.042,.4);line(c,.03,'#a87850',-.2,-.93,-.08,-.94);line(c,.03,'#d6bf9f',.2,-.93,.08,-.94);
  oval(c,-.11,-.68,.16,.13,'#f8efe2');oval(c,.11,-.68,.16,.13,'#f8efe2');oval(c,0,-.76,.065,.045,'#2a2024');c.strokeStyle='#6a4a3c';c.lineWidth=.018;c.beginPath();c.arc(-.09,-.67,.09,.1,1.7);c.arc(.09,-.67,.09,1.4,3.05);c.stroke();c.fillStyle='#fff';poly(c,[[-.1,-.6],[-.06,-.6],[-.08,-.655]]);c.fill();poly(c,[[.1,-.6],[.06,-.6],[.08,-.655]]);c.fill();
  crown(c,0,-1.0,.23,'#f2b82e');
  line(c,.13,'#5c5039',.34,-.42,.5,-.3,.52,-.5);oval(c,.52,-.55,.07,.065,'#e9d8bf');line(c,.03,'#b8bfcc',.52,-.5,.56,-.86);oval(c,.58,-.9,.1,.055,'#9aa3b3');oval(c,.57,-.96,.06,.055,'#8a9148');}
function coq(c){ // elegant, and appalled
  c.fillStyle=lg(c,-.3,0,.3,0,[[0,'#c9622a'],[1,'#8a3a18']]);c.beginPath();c.moveTo(-.3,0);c.quadraticCurveTo(-.36,-.42,-.15,-.62);c.lineTo(-.12,-.92);c.quadraticCurveTo(0,-1.06,.13,-.92);c.lineTo(.17,-.6);c.quadraticCurveTo(.36,-.4,.3,0);c.closePath();c.fill();
  c.fillStyle='#e8a040';c.beginPath();c.moveTo(-.12,-.9);c.quadraticCurveTo(-.2,-.65,-.24,-.5);for(let k=0;k<=6;k++)c.lineTo(-.24+k*.08,-.5+(k%2?.07:0));c.quadraticCurveTo(.18,-.65,.13,-.9);c.closePath();c.fill();
  ['#d8202c','#d8202c','#d8202c','#d8202c'].forEach((k,i)=>oval(c,-.1+i*.07,-1.05-Math.sin((i+.6)*.9)*.05,.05,.075,k));oval(c,-.06,-.72,.04,.075,'#d8202c');oval(c,.0,-.71,.035,.065,'#d8202c');
  eyes(c,-.01,-.92,.08,.052,-.7);line(c,.02,'#5a2210',-.15,-1.01,-.05,-1.0);line(c,.02,'#5a2210',.04,-1.04,.13,-1.0);
  c.fillStyle='#f2c03a';poly(c,[[-.1,-.87],[.06,-.87],[-.03,-.82],[-.21,-.83]]);c.fill();c.fillStyle='#d89a20';poly(c,[[-.17,-.81],[.04,-.82],[-.03,-.75]]);c.fill();
  [['#2348a0',-.62],['#f6f6fa',-.565],['#d8202c',-.51]].forEach(([k,y])=>box(c,-.22,y,.44,.06,.03,k));[['#2348a0',.08],['#f6f6fa',.125],['#d8202c',.17]].forEach(([k,x])=>box(c,x,-.52,.05,.3,.015,k));
  line(c,.1,'#8a3a18',-.27,-.4,-.44,-.3,-.45,-.46);line(c,.022,'#c8cfdb',-.45,-.4,-.47,-.72);[-.035,0,.035].forEach(k=>line(c,.014,'#c8cfdb',-.47+k,-.72,-.473+k,-.84));line(c,.018,'#c8cfdb',-.505,-.72,-.435,-.72);oval(c,-.475,-.88,.065,.06,'#8a9148');}
function soggy(c,x,y,s,look){oval(c,x,y,s,s*.86,rg(c,x-s*.3,y-s*.35,s*1.6,[[0,'#b4b56a'],[.6,'#858a44'],[1,'#565a2a']]));c.strokeStyle='rgba(215,215,150,.45)';c.lineWidth=s*.07;c.beginPath();c.moveTo(x,y+s*.8);c.quadraticCurveTo(x,y,x-s*.6,y-s*.1);c.moveTo(x,y+s*.8);c.quadraticCurveTo(x,y,x+s*.6,y-s*.1);c.stroke();
  if(look){eyes(c,x,y-s*.12,s*.32,s*.17,0);line(c,s*.16,'#757a3a',x-s*.55,y-s*.22,x-s*.12,y-s*.26);line(c,s*.16,'#757a3a',x+s*.55,y-s*.22,x+s*.12,y-s*.26);c.strokeStyle='#3e4218';c.lineWidth=s*.08;c.beginPath();c.arc(x,y+s*.5,s*.2,3.7,5.7);c.stroke();}}
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(44),lights=[],actors=[];
  // low cloud, a clock tower and wet rooftops
  for(let k=0;k<26;k++){const x=(R()*2-1)*(hw+.1),y=-.82+R()*.42,r=.1+R()*.16;b.fillStyle=rg(b,x,y,r,[[0,`rgba(${120+R()*40|0},${130+R()*40|0},${150+R()*40|0},.3)`],[1,'rgba(120,130,150,0)']]);b.fillRect(x-r,y-r,2*r,2*r);}
  b.fillStyle='#4d5568';b.fillRect(-.255,-.36,.06,.5);b.fillRect(-.262,-.39,.074,.075);poly(b,[[-.262,-.39],[-.225,-.5],[-.188,-.39]]);b.fill();oval(b,-.225,-.353,.026,.026,'#fff0c0');line(b,.003,'#2a3040',-.225,-.353,-.225,-.372);line(b,.003,'#2a3040',-.225,-.353,-.213,-.348);lights.push({x:-.225,y:-.353,kind:2,size:.16,col:[.4,.32,.16],ph:0,rate:.5});
  for(let k=0,x=-hw-.05;x<hw+.05;k++){const w=.13,h=.13+R()*.03,y=.1;b.fillStyle=['#6a4a48','#5c4a50','#705248'][k%3];b.fillRect(x,y-h,w,h);b.fillStyle='#363c4c';poly(b,[[x-.004,y-h],[x+.025,y-h-.05],[x+w-.025,y-h-.05],[x+w+.004,y-h]]);b.fill();b.fillStyle='#4e3c3e';b.fillRect(x+w*.7,y-h-.085,.022,.045);[.2,.62].forEach(q=>{const lit=R()<.6;b.fillStyle=lit?'#f6cf82':'#38405a';b.fillRect(x+w*q,y-h+.025,.026,.034);b.strokeStyle='#d8d4cc';b.lineWidth=.003;b.strokeRect(x+w*q,y-h+.025,.026,.034);});x+=w;}
  b.fillStyle=lg(b,0,.09,0,.42,[[0,'#5f6f62'],[.2,'#4e6350'],[1,'#33483a']]);b.fillRect(-hw-.1,.09,2*hw+.2,.6);
  for(let k=0;k<70;k++){const x=(R()*2-1)*hw,y=.11+R()*.25;line(b,.0015,'rgba(150,180,140,.35)',x,y,x+(R()-.5)*.006,y-.008);}
  [[-.2,.225,.09],[.16,.262,.12],[-.02,.17,.1],[-.45,.25,.12],[.45,.22,.1]].forEach(p=>{oval(b,p[0],p[1],p[2],p[2]*.16,'#8294a8');oval(b,p[0]+.01,p[1]-.002,p[2]*.75,p[2]*.09,'#a9bac9');});
  // the gazebo: optimistic, and leaking
  const gx=.275;[-gx+.02,gx-.02].forEach(x=>line(b,.008,'#c9ced8',x,-.12,x,.2));
  const n=10;for(let k=0;k<n;k++){const a=k/n*2-1,z=(k+1)/n*2-1;b.fillStyle=k%2?'#f2f2ee':'#c8303c';poly(b,[[a*.07,-.255],[z*.07,-.255],[z*gx,-.125],[a*gx,-.125]]);b.fill();b.beginPath();b.moveTo(a*gx,-.126);b.lineTo(z*gx,-.126);b.lineTo(z*gx,-.105);b.arc((a+z)/2*gx,-.105,gx/n,0,Math.PI);b.closePath();b.fill();}
  b.fillStyle='rgba(20,30,50,.16)';poly(b,[[0,-.255],[.07,-.255],[gx,-.125],[gx,-.09],[0,-.09]]);b.fill();oval(b,-.09,-.166,.055,.014,'rgba(110,140,170,.6)');
  stringLights(b,lights,R,-gx+.02,-.085,gx-.02,-.085,.035,13,[[1,.3,.25],[1,.85,.4],[.35,.6,1],[.4,.95,.5]],.022);pool(b,0,.02,.3,'255,190,110',.24);
  [[-.1,-.07,.17],[.075,-.07,.1]].forEach(d=>{for(let k=0;k<5;k++)oval(b,d[0],d[1]+k*d[2]/5,.0022,.006,'rgba(200,225,245,.8)');});
  // the guests, behind the table
  actors.push({x:-.135,y:.155,s:.225,box:[-.5,-1.24,.72,.02],draw:bulldog,snd:'woof',back:true,sway:.02,rate:1.7,jump:.025,say:['Encore un peu de choux ? Il en reste neuf kilos.','Ce n\u2019est pas de la pluie. C\u2019est de l\u2019ambiance.','Lovely weather, isn\u2019t it?','La cuisson idéale ? Cinq semaines.']});
  actors.push({x:.14,y:.155,s:.225,box:[-.6,-1.2,.4,.02],draw:coq,snd:'crow',back:true,sway:.025,rate:2.3,ph:1,jump:.03,say:['C\u2019est\u2026 intéressant.','On m\u2019avait promis de la neige.','Est-ce que ça se mange, ou est-ce que ça se signale ?','Je n\u2019ai plus faim. Depuis ce matin.']});
  // table
  f.fillStyle=lg(f,0,.1,0,.235,[[0,'#ffffff'],[.25,'#f0ece4'],[1,'#c2bfc4']]);f.beginPath();f.moveTo(-.235,.118);f.lineTo(.235,.118);f.lineTo(.25,.225);for(let k=0;k<=10;k++)f.lineTo(.25-k*.05,.225+(k%2?.012:0));f.closePath();f.fill();oval(f,0,.118,.237,.014,'#ffffff');
  for(let k=0;k<9;k++){const x=-.2+k*.05;f.fillStyle='#2a7a4a';f.beginPath();f.ellipse(x-.008,.17,.011,.005,.5,0,6.3);f.ellipse(x+.008,.17,.011,.005,-.5,0,6.3);f.fill();oval(f,x,.171,.004,.004,'#d3202f');}
  [-.15,.155].forEach(x=>{oval(f,x,.117,.043,.01,'#dfe4ee');oval(f,x,.115,.034,.007,'#f8f9fc');[[-.014,0],[.012,.001],[0,-.007]].forEach(p=>soggy(f,x+p[0],.109+p[1],.0115));});
  [[-.078,'#c8303c'],[.09,'#d8a02c']].forEach(([x,k])=>{f.save();f.translate(x,.122);f.rotate(x);box(f,-.024,-.006,.048,.012,.004,k);f.fillStyle='#fff3c0';f.fillRect(-.013,-.006,.004,.012);f.fillRect(.009,-.006,.004,.012);f.restore();});
  // the pot, and its contents
  lights.push({x:0,y:.05,smoke:true,scale:1.1});
  actors.push({x:0,y:.122,s:.13,box:[-.55,-.92,.55,.04],draw:c=>{soggy(c,-.2,-.58,.14,1);soggy(c,.21,-.57,.13,1);soggy(c,.0,-.68,.17,1);box(c,-.38,-.5,.76,.48,.08,lg(c,-.38,0,.38,0,[[0,'#8a94a6'],[.35,'#d4dbe6'],[1,'#667084']]));box(c,-.42,-.53,.84,.07,.03,'#aab4c4');[-1,1].forEach(k=>{c.strokeStyle='#5a6476';c.lineWidth=.05;c.beginPath();c.arc(k*.42,-.32,.08,k>0?-1.5:1.6,k>0?1.5:4.7);c.stroke();});sign(c,0,-.13,.56,.26,['DEPUIS','NOVEMBRE'],{post:0});},squash:.018,rate:4,snd:'bubble',jump:.02,say:['Nous étions verts, autrefois.','Laissez-nous partir\u2026','Je ne sens plus mes feuilles.','À feu doux, disaient-ils.']});
  // the snowman, such as it was
  actors.push({x:-.165,y:.262,s:.15,box:[-.7,-.75,.7,.16],hit:[-.5,-.6,.5,.12],sway:.02,rate:1.3,jump:.03,snd:'splash',say:['J\u2019ai tenu une minute quarante.','L\u2019année prochaine, je fais les Alpes.'],draw:c=>{oval(c,0,.02,.62,.12,'#b9cfe2');oval(c,.0,.0,.5,.085,'#eaf3fb');oval(c,.06,-.04,.24,.08,'#f8fbff');oval(c,-.02,-.05,.025,.028,'#14161f');oval(c,.13,-.05,.025,.028,'#14161f');c.fillStyle='#f08a24';poly(c,[[.05,-.02],[.32,.04],[.05,.045]]);c.fill();c.save();c.translate(-.06,-.1);c.rotate(-.2);box(c,-.24,-.03,.48,.05,.02,'#1c1c2a');box(c,-.15,-.34,.3,.33,.02,'#1c1c2a');c.fillStyle='#c8303c';c.fillRect(-.15,-.1,.3,.06);c.restore();line(c,.03,'#5a3a22',.4,.0,.55,-.22);}});
  actors.push({x:.2,y:.272,s:.165,box:[-.55,-1.0,.55,.05],hit:[-.5,-.95,.5,0],snd:'knock',say:['Prévisions fiables à 100 %.','Le parapluie est compris dans le menu.'],sway:.012,rate:1.2,jump:.015,draw:c=>{line(c,.045,'#7a5230',0,0,0,-.5);sign(c,0,-.3,1.02,.64,['MÉTÉO','AUJ. : PLUIE','DEMAIN : PLUIE'],{post:0,bg:'#eaf2fb',edge:'#4a6a94',ink:'#1c2c4a'});}});
  f.fillStyle=lg(f,0,.285,0,.4,[[0,'rgba(40,58,46,0)'],[.3,'#33483a'],[1,'#22332a']]);f.fillRect(-hw-.1,.285,2*hw+.2,.4);
  return {back,front,lights,actors};
}
