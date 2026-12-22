const THEME={id:'sprouts',name:'Sprouts on strike',title:'The Great Sprout Strike',sound:'parade',
  sky:{c0:[.52,.36,.4],c1:[.14,.13,.3],c2:[.02,.03,.1],aA:[.4,.9,.8],aB:[.5,.4,.95],aurora:0,stars:1,moon:{on:1,x:.45,y:.6}},
  card:{accent:['#dcf0a0','#86b048'],solid:'#16261a',headline:'Merry Christmas'},
  greeting:{msg:'Wishing you a very merry Christmas. Please note that, owing to industrial action, there will be no sprouts. You are welcome.'}};
function paintScene(W,H,S,wide){
  const K=kit(W,H,S),hw=K.hw,[back,b]=K.mk(),[front,f]=K.mk(),R=mulberry(21),lights=[],actors=[];
  ridges(b,hw,[{y:-.02,a:.07,f:2,s:33,c:['#5a5684','#38386a'],cap:'rgba(235,225,240,.6)'}]);plain(b,hw,.03,.006,3,1,'#9a96c0','#bcb8dc');forest(b,hw,R,.05,.03,.05,['#20264c','#1a2042'],.5);plain(b,hw,.085,.008,2.3,2.2,'#a8a8d0','#d4d6f0');
  // farmhouse kitchen: the cook waits with a saucepan
  const x0=-.2,w=.4,by=.15,ey=-.09;pool(b,0,.14,.5,'255,170,80',.16);
  b.fillStyle=lg(b,x0,0,x0+w,0,[[0,'#e8dcc4'],[1,'#a89878']]);b.fillRect(x0,ey,w,by-ey);b.strokeStyle='#4a3626';b.lineWidth=.009;[x0+.004,x0+w-.004].forEach(x=>{b.beginPath();b.moveTo(x,ey);b.lineTo(x,by);b.stroke();});
  b.fillStyle=lg(b,0,ey-.15,0,ey,[[0,'#ffffff'],[1,'#ccd4ee']]);b.beginPath();b.moveTo(x0-.045,ey+.01);b.lineTo(x0+.05,ey-.14);b.lineTo(x0+w-.05,ey-.14);b.lineTo(x0+w+.045,ey+.01);for(let k=0;k<=18;k++)b.lineTo(x0+w+.045-(w+.09)*k/18,ey+.01+(k%2?.016:.004));b.closePath();b.fill();
  b.fillStyle='#7a4638';b.fillRect(.09,ey-.2,.045,.075);box(b,.084,ey-.208,.057,.014,.004,'#fff');lights.push({x:.112,y:ey-.21,smoke:true,scale:1});
  const wx=-.155,wy=-.045,ww=.19,wh=.13;b.save();b.beginPath();b.rect(wx,wy,ww,wh);b.clip();b.fillStyle=rg(b,wx+ww/2,wy+wh*.5,ww*.75,[[0,'#ffe9a8'],[.6,'#f4b550'],[1,'#d97f2c']]);b.fillRect(wx,wy,ww,wh);
  b.save();b.translate(wx+.085,wy+wh);b.fillStyle='#4a2818';oval(b,0,-.03,.036,.045,'#4a2818');oval(b,0,-.082,.02,.022,'#4a2818');b.fillStyle='#fff8ec';box(b,-.02,-.112,.04,.018,.003,'#fff8ec');[-.014,0,.014].forEach(k=>oval(b,k,-.118,.012,.012,'#fff8ec'));line(b,.012,'#4a2818',.03,-.045,.058,-.06);box(b,.05,-.082,.036,.024,.003,'#2c3448');line(b,.005,'#2c3448',.05,-.074,.036,-.066);b.restore();b.restore();
  b.strokeStyle='#4a3626';b.lineWidth=.007;b.strokeRect(wx,wy,ww,wh);b.lineWidth=.0035;b.beginPath();b.moveTo(wx+ww/2,wy);b.lineTo(wx+ww/2,wy+wh);b.stroke();box(b,wx-.008,wy+wh,ww+.016,.01,.004,'#fff');lights.push({x:wx+ww/2,y:wy+wh/2,kind:2,size:.3,col:[.4,.23,.08],ph:1,rate:1});
  b.fillStyle='#b83434';b.fillRect(.085,-.005,.072,.155);oval(b,.147,.075,.004,.004,'#ffd870');b.strokeStyle='#14502e';b.lineWidth=.011;b.beginPath();b.arc(.121,.045,.019,0,6.3);b.stroke();
  stringLights(b,lights,R,x0-.03,ey+.014,x0+w+.03,ey+.014,.012,15,[[1,.3,.2],[1,.85,.3],[.5,1,.4],[.4,.7,1]],.016);
  // brazier, as is traditional on a picket line
  const zx=0,zy=.262;box(f,zx-.03,zy-.05,.06,.05,.006,'#2a2630');for(let k=0;k<8;k++)oval(f,zx-.021+(k%4)*.014,zy-.038+(k>>2)*.018,.0042,.0042,'#ff9a30');line(f,.005,'#1c1a24',zx-.022,zy,zx-.028,zy+.014);line(f,.005,'#1c1a24',zx+.022,zy,zx+.028,zy+.014);pool(f,zx,zy,.16,'255,120,40',.22);
  [-.012,.01].forEach((k,i)=>lights.push({x:zx+k,y:zy-.09,front:true,kind:3,size:.095,col:[.85,.5,.1],ph:i*2,rate:1}));lights.push({x:zx,y:zy-.06,front:true,kind:2,size:.2,col:[.4,.17,.04],ph:2,rate:1},{x:zx,y:zy-.06,spark:true,scale:.7});
  // the picket line
  const P=(x,y,s,o,lines,say,m)=>{const sx=.46;actors.push({x,y,s,box:[-.62,-1.75,1.02,.05],hit:[-.4,-.95,.45,0],say,snd:'heckle',rate:3.4,sway:.07,bob:.014,...m,draw:c=>{if(lines){line(c,.04,'#7a5230',sx,-.5,sx,-1.2);c.save();c.translate(sx-.05,-1.02);c.rotate(-.05);sign(c,0,0,1.02,.64,lines,{post:0});c.restore();}sprout(c,o);}});};
  P(-.115,-.222,.115,{hat:['#d4453c','#ffffff'],look:1},['BOIL','NO MORE'],['What do we want? NOT GRAVY!','Forty minutes! They boil us for FORTY MINUTES!'],{ph:.5});
  P(.005,-.222,.115,{hat:['#3a78c8','#ffe08a'],look:-1},['LEAF US','ALONE'],['When do we want it? By about two o\'clock!','Solidarity with the parsnips.'],{ph:2});
  P(-.2,.268,.15,{santa:1,shout:1,look:1},['NOT JUST','FOR XMAS'],['You ignore us for eleven months. ELEVEN.','I was told there would be butter.'],{ph:1.2});
  P(.12,.272,.15,{hat:['#8a52b8','#c8f0a0'],shout:1,look:-1},['DOWN WITH','GRAVY'],['Honk if you love greens!','One of us has bacon. We don\'t talk about him.'],{ph:3});
  if(hw>.5){P(-.45,.22,.14,{hat:['#e89030','#fff'],look:1},['STEAM IS','CRUELTY'],['I\'m missing the telly for this.'],{ph:.2});P(.42,.22,.14,{santa:1,look:-1},['PEAS NOT','US'],['Ask the peas. They love it.'],{ph:1.7});}
  bank(f,hw,R,.3,'#ecebf8','#a4a4d2');
  if(hw>.4){const sp=Math.max(.4,Math.min(1,hw/.85));pineBig(f,-hw+.045,.31,.7*sp+.1,'#101634','#141c40','rgba(225,228,250,.8)');pineBig(f,hw-.02,.31,.8*sp+.1,'#101634','#141c40','rgba(225,228,250,.8)');}
  return {back,front,lights,actors};
}
