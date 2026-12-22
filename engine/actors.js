
/* ---------- characters for the funny scenes. Unit height about 1, origin at the feet, y down ---------- */
const oval=(c,x,y,rx,ry,col,rot)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,6.3);c.fill();};
const line=(c,w,col,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke();};
const box=(c,x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();};
function eyes(c,x,y,gap,r,look){[-1,1].forEach(k=>{oval(c,x+k*gap,y,r,r*1.15,'#fff');oval(c,x+k*gap+(look||0)*r*.4,y+r*.15,r*.55,r*.62,'#10121e');oval(c,x+k*gap+(look||0)*r*.4-r*.18,y-r*.1,r*.17,r*.17,'#fff');});}
function santaHat(c,x,y,s,tilt){c.save();c.translate(x,y);c.rotate(tilt||0);c.scale(s,s);c.fillStyle='#d4212f';c.beginPath();c.moveTo(-.5,0);c.quadraticCurveTo(-.3,-.75,.15,-.85);c.quadraticCurveTo(.7,-.8,.78,-.3);c.quadraticCurveTo(.55,-.5,.4,-.42);c.lineTo(.5,0);c.closePath();c.fill();
  c.strokeStyle='rgba(90,0,14,.35)';c.lineWidth=.05;c.beginPath();c.moveTo(.4,-.42);c.quadraticCurveTo(.25,-.5,.1,-.62);c.stroke();
  box(c,-.6,-.12,1.2,.24,.12,'#fff');oval(c,.78,-.24,.15,.15,'#fff');c.restore();}
function bobbleHat(c,x,y,s,col,trim){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.beginPath();c.arc(0,0,.5,Math.PI,0);c.closePath();c.fill();c.strokeStyle=trim;c.lineWidth=.07;[-.25,0,.25].forEach(k=>{c.beginPath();c.moveTo(k,-.08);c.lineTo(k*.7,-.42);c.stroke();});box(c,-.56,-.1,1.12,.22,.1,trim);oval(c,0,-.55,.16,.16,trim);c.restore();}
/* A sign on a stick. Lines of text are fitted to the board. */
function sign(c,x,y,w,h,lines,o){o=o||{};if(o.post!==0)line(c,.035,'#7a5230',x,y+(o.post||.5),x,y-h*.5);box(c,x-w/2,y-h,w,h,.03,o.bg||'#fff8e6');c.strokeStyle=o.edge||'#8a6238';c.lineWidth=.018;c.beginPath();c.roundRect(x-w/2,y-h,w,h,.03);c.stroke();
  c.fillStyle=o.ink||'#1c1626';c.textAlign='center';c.textBaseline='middle';const lh=h*.86/lines.length;c.save();
  // canvas fonts misbehave below 1px, so draw the lettering at 100x and scale down
  c.scale(.01,.01);let fs=lh*96;const f=()=>{c.font=`700 ${fs}px "Arial Rounded MT Bold","Trebuchet MS",Arial,sans-serif`;};f();while(lines.some(l=>c.measureText(l).width>w*90)&&fs>3){fs*=.95;f();}
  lines.forEach((l,i)=>c.fillText(l,x*100,(y-h*.93+lh*(i+.5))*100));c.restore();}
function snowman(c,o){o=o||{};const g=(x,y,r)=>oval(c,x,y,r,r*.95,rg(c,x-r*.35,y-r*.4,r*1.7,[[0,'#ffffff'],[.6,'#dfe9fb'],[1,'#96add8']]));
  if(!o.bust)g(0,-.28,.3);g(0,-.62,.23);if(!o.bust)[-.1,.02].forEach(k=>oval(c,0,-.62+k,.022,.022,'#1a1c28'));
  g(0,-.95,.18);[-.07,.07].forEach(k=>oval(c,k,-1,.024,.028,'#14161f'));c.fillStyle='#f08a24';poly(c,[[-.01,-.97],[.2,-.93],[-.01,-.9]]);c.fill();
  c.strokeStyle='#14161f';c.lineWidth=.02;c.beginPath();c.arc(0,-.92,.09,.5,2.6);c.stroke();}
function penguin(c,o){o=o||{};const d='#1b2440';
  [-.13,.13].forEach(k=>oval(c,k,-.02,.12,.045,'#f29a2e'));
  c.save();c.translate(-.27,-.6);c.rotate(o.l??.5);oval(c,0,.17,.075,.23,d);c.restore();c.save();c.translate(.27,-.6);c.rotate(o.r??-.5);oval(c,0,.17,.075,.23,d);c.restore();
  oval(c,0,-.45,.31,.43,lg(c,-.3,0,.3,0,[[0,'#2c3963'],[.5,d],[1,'#11172c']]));oval(c,0,-.39,.22,.34,'#f6f9ff');oval(c,0,-.79,.23,.21,d);oval(c,-.085,-.75,.105,.12,'#f6f9ff');oval(c,.085,-.75,.105,.12,'#f6f9ff');
  if(o.shades){box(c,-.2,-.84,.18,.11,.04,'#0a0a12');box(c,.02,-.84,.18,.11,.04,'#0a0a12');line(c,.025,'#0a0a12',-.2,-.81,.2,-.81);line(c,.018,'#8fd8ff',-.16,-.8,-.11,-.8);line(c,.018,'#8fd8ff',.06,-.8,.11,-.8);}else if(o.zen)[-1,1].forEach(k=>{c.strokeStyle='#10121e';c.lineWidth=.024;c.beginPath();c.arc(k*.085,-.8,.045,.35,2.8);c.stroke();});else eyes(c,0,-.79,.085,.05,o.look);
  c.fillStyle='#f29a2e';poly(c,[[-.06,-.73],[.06,-.73],[0,-.64]]);c.fill();
  if(o.scarf){box(c,-.24,-.64,.48,.09,.04,o.scarf);box(c,.08,-.6,.09,.24,.03,o.scarf);}
  if(o.santa)santaHat(c,0,-.96,.34,-.05);if(o.hat)bobbleHat(c,0,-.93,.36,o.hat[0],o.hat[1]);
  if(o.phones){c.strokeStyle='#ff4fa0';c.lineWidth=.05;c.beginPath();c.arc(0,-.8,.25,Math.PI,0);c.stroke();[-.25,.25].forEach(k=>box(c,k-.045,-.86,.09,.17,.04,'#ff4fa0'));}
  if(o.bow){c.fillStyle='#ff4fa0';poly(c,[[0,-.6],[-.13,-.67],[-.13,-.53]]);c.fill();poly(c,[[0,-.6],[.13,-.67],[.13,-.53]]);c.fill();oval(c,0,-.6,.035,.035,'#c42a74');}}
function sprout(c,o){o=o||{};
  line(c,.06,'#5f8a34',-.13,-.1,-.15,0,-.22,0);line(c,.06,'#5f8a34',.13,-.1,.15,0,.22,0);
  if(o.arm!==0)line(c,.055,'#5f8a34',.34,-.42,.47,-.55,.46,-.72);line(c,.055,'#5f8a34',-.34,-.4,-.48,-.3,-.42,-.18);
  oval(c,0,-.45,.38,.38,rg(c,-.13,-.6,.62,[[0,'#c3e07a'],[.5,'#83b445'],[1,'#3f6d26']]));
  c.strokeStyle='rgba(230,248,180,.6)';c.lineWidth=.022;c.beginPath();c.moveTo(-.02,-.09);c.quadraticCurveTo(-.03,-.3,-.3,-.48);c.moveTo(0,-.09);c.quadraticCurveTo(.05,-.3,.31,-.46);c.moveTo(-.01,-.15);c.quadraticCurveTo(-.12,-.2,-.24,-.26);c.moveTo(.02,-.15);c.quadraticCurveTo(.12,-.2,.24,-.25);c.stroke();
  c.fillStyle='rgba(60,105,35,.55)';c.beginPath();c.moveTo(-.37,-.5);c.quadraticCurveTo(-.2,-.9,.06,-.82);c.quadraticCurveTo(-.2,-.74,-.37,-.5);c.fill();
  eyes(c,0,-.5,.12,.075,o.look);line(c,.035,'#2c4a18',-.21,-.64,-.07,-.59);line(c,.035,'#2c4a18',.21,-.64,.07,-.59);
  if(o.shout)oval(c,0,-.33,.07,.06,'#5a1420');else{c.strokeStyle='#2c4a18';c.lineWidth=.03;c.beginPath();c.arc(0,-.27,.08,3.6,5.8);c.stroke();}
  if(o.hat)bobbleHat(c,0,-.76,.42,o.hat[0],o.hat[1]);if(o.santa)santaHat(c,0,-.79,.4,-.1);}
function reindeer(c,o){o=o||{};const m='#8a5a34';
  [-.13,.13].forEach(k=>{box(c,k-.05,-.2,.1,.2,.03,'#6d4526');box(c,k-.055,-.05,.11,.05,.02,'#2c1a12');});oval(c,0,-.38,.24,.27,lg(c,-.2,0,.25,0,[[0,'#a26c40'],[1,'#6d4526']]));oval(c,0,-.33,.14,.18,'#d2a878');
  line(c,.04,'#c9a26a',-.09,-.93,-.17,-1.12,-.29,-1.2);line(c,.04,'#c9a26a',-.17,-1.12,-.13,-1.26);line(c,.04,'#c9a26a',.09,-.93,.17,-1.12,.29,-1.2);line(c,.04,'#c9a26a',.17,-1.12,.13,-1.26);
  oval(c,-.24,-.88,.12,.055,m,.35);oval(c,.24,-.88,.12,.055,m,-.35);oval(c,0,-.8,.18,.17,m);oval(c,0,-.68,.15,.11,'#d2a878');
  eyes(c,0,-.83,.07,.045,o.look);line(c,.05,m,-.13,-.885,-.02,-.875);line(c,.05,m,.13,-.885,.02,-.875);   // heavy, unimpressed eyelids
  oval(c,0,-.7,.055,.045,rg(c,-.015,-.715,.07,[[0,'#ff9a8a'],[.5,'#e8202c'],[1,'#a00c18']]));line(c,.018,'#4a2a18',-.05,-.615,.05,-.615);
  box(c,-.2,-.6,.4,.08,.04,'#1f7a4a');
  if(o.mug){line(c,.07,m,.2,-.46,.33,-.4);box(c,.27,-.52,.13,.14,.02,'#f4f4ff');c.strokeStyle='#f4f4ff';c.lineWidth=.025;c.beginPath();c.arc(.41,-.45,.04,-1.4,1.4);c.stroke();line(c,.018,'rgba(255,255,255,.6)',.31,-.55,.33,-.6,.31,-.65);}}
function elf(c,o){o=o||{};
  [-.09,.09].forEach(k=>{box(c,k-.04,-.24,.08,.22,.02,'#d4212f');c.fillStyle='#fff';c.fillRect(k-.04,-.2,.08,.035);c.fillRect(k-.04,-.12,.08,.035);oval(c,k*1.3,-.025,.085,.04,'#1f5a36');});
  c.fillStyle='#2a8a50';poly(c,[[-.12,-.56],[.12,-.56],[.2,-.2],[-.2,-.2]]);c.fill();c.fillStyle='#3a2416';c.fillRect(-.165,-.36,.33,.05);box(c,-.035,-.375,.07,.08,.01,'#f2c14a');
  line(c,.07,'#2a8a50',.1,-.51,.27,-.46,.3,-.6);oval(c,.3,-.63,.04,.04,'#f2c8a0');line(c,.07,'#2a8a50',-.1,-.51,-.22,-.38,-.12,-.32);oval(c,-.12,-.32,.04,.04,'#f2c8a0');
  c.fillStyle='#f2c8a0';poly(c,[[-.13,-.74],[-.3,-.8],[-.14,-.66]]);c.fill();poly(c,[[.13,-.74],[.3,-.8],[.14,-.66]]);c.fill();oval(c,0,-.7,.15,.15,'#f2c8a0');eyes(c,0,-.71,.06,.035,o.look);oval(c,0,-.66,.022,.018,'#e09a78');line(c,.018,'#8a3a30',-.04,-.61,.04,-.605);
  c.fillStyle='#2a8a50';c.beginPath();c.moveTo(-.17,-.78);c.quadraticCurveTo(-.05,-1.05,.2,-1.1);c.quadraticCurveTo(.1,-.95,.17,-.78);c.closePath();c.fill();box(c,-.18,-.82,.36,.07,.03,'#f2c14a');oval(c,.2,-1.1,.04,.04,'#f2c14a');}
