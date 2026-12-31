/* ---------- New Year light effects: fireworks and a sparkler ----------
   Everything is made of glowing streaks. The CPU works out where each one is (cheap: a few thousand short sums), and one instanced
   draw call paints the lot. The same streaks are drawn again upside down for the reflection, which costs no extra sums. */
const P_STREAK=prog(`layout(location=0) in vec4 a_seg;layout(location=1) in vec4 a_col;layout(location=2) in vec2 a_fade;
uniform vec3 u_map;uniform vec4 u_mir;uniform float u_time,u_px;out vec3 v_col;out vec3 v_p;out vec2 v_fade;
vec2 mir(vec2 p){float d=(u_mir.x-p.y)*u_mir.y;return vec2(p.x+sin(d*160.+u_time*2.6)*(.002+d*.03)+sin(d*67.-u_time*1.7)*d*.03,u_mir.x+d);}
void main(){vec2 a=a_seg.xy,b=a_seg.zw;float k=1.;if(u_mir.z>0.){a=mir(a);b=mir(b);k=u_mir.z;}
 float w=max(a_col.w,u_px*1.4);k*=min(1.,a_col.w/w+.25);vec2 d=b-a;float L=length(d);d=L>1e-5?d/L:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);
 float s=(gl_VertexID&1)==1?L+w:-w,c=(gl_VertexID>>1)==1?w:-w;vec2 p=a+d*s+n*c;
 v_col=a_col.rgb*k;v_p=vec3(s,c,L)/w;v_fade=a_fade;gl_Position=vec4(p.x*u_map.x,1.-(u_map.z+p.y*u_map.y),0.,1.);}`,
`in vec3 v_col;in vec3 v_p;in vec2 v_fade;out vec4 o;
void main(){float e=max(max(-v_p.x,v_p.x-v_p.z),0.);float r=e*e+v_p.y*v_p.y;if(r>1.)discard;
 float g=exp(-r*4.5)*(1.-r);o=vec4(v_col*g*mix(v_fade.x,v_fade.y,clamp(v_p.x/max(v_p.z,1e-4),0.,1.)),1.);}`);
const FX=(()=>{const CAP=5000,data=new Float32Array(CAP*10),buf=gl.createBuffer(),vao=gl.createVertexArray();let n=0,mid=0;
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);[[0,4,0],[1,4,16],[2,2,32]].forEach(([l,s,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,o);gl.vertexAttribDivisor(l,1);});gl.bindVertexArray(null);
  return {begin(){n=0;mid=0;},cut(){mid=n;},   // cut: what came before is drawn behind the scenery, what follows in front
    /* a streak from (x0,y0) to (x1,y1) of half-width w, with its brightness at each end */
    add(x0,y0,x1,y1,w,r,g,b,f0,f1){if(n>=CAP)return;const i=n++*10;data[i]=x0;data[i+1]=y0;data[i+2]=x1;data[i+3]=y1;data[i+4]=r;data[i+5]=g;data[i+6]=b;data[i+7]=w;data[i+8]=f0;data[i+9]=f1;},
    dot(x,y,w,r,g,b,f){this.add(x,y,x,y,w,r,g,b,f,f);},
    send(){gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,Math.max(1,n)*10),gl.STREAM_DRAW);},
    draw(t,mirror,part){const from=part==='front'?mid:0,count=(part==='behind'?mid:n)-from;if(count<=0)return;const uu=S*H,u=P_STREAK.u;ADD();gl.useProgram(P_STREAK.p);gl.uniform3f(u.u_map,2*uu/W,2*uu/H,1-HORIZON_NDC);gl.uniform1f(u.u_time,t%600);gl.uniform1f(u.u_px,1/uu);
      gl.uniform4f(u.u_mir,mirror?mirror[0]:0,mirror?mirror[1]:0,mirror?mirror[2]:0,0);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);[[0,4,0],[1,4,16],[2,2,32]].forEach(([l,s,o])=>gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,from*40+o));gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,count);OVER();},
    get count(){return n;}};})();
const fxSound=n=>{if(SND&&SND.on())SND.hit(n);};
const fxShare=()=>[1,1,.75,.55,.4][level];   // fewer sparks on slower phones

/* ---------- fireworks. All the stars of one shell slow down alike, so the costly part of the sum is done once per shell ---------- */
const FIRE={ // n stars, v speed, k air drag, g gravity, life, seg pieces in the trail, lag seconds between them, w half-width
  peony:{n:170,v:.5,k:2.3,g:.08,life:1.7,seg:2,lag:.06,w:.0046},
  chrys:{n:120,v:.54,k:2.1,g:.08,life:2.2,seg:5,lag:.08,w:.0038},
  willow:{n:76,v:.4,k:1.9,g:.17,life:3.3,seg:8,lag:.12,w:.0034},
  palm:{n:18,v:.46,k:1.9,g:.15,life:2.3,seg:8,lag:.07,w:.005},
  ring:{n:110,v:.44,k:2.2,g:.07,life:1.8,seg:2,lag:.07,w:.005},
  heart:{n:84,v:.4,k:2.2,g:.05,life:2.2,seg:2,lag:.05,w:.0056},
  crackle:{n:130,v:.42,k:2.2,g:.09,life:2.3,seg:2,lag:.05,w:.0038}};
const HUES=[[1,.16,.2],[1,.62,.14],[.28,.55,1],[.25,1,.45],[.95,.28,1],[.3,.95,1],[1,.4,.62],[1,.95,.85]],GOLD=[1,.66,.24];
function fireworks(o){ // o: hw half the width of the view, ground the height shells rise from, low and high the band they burst in
  const shells=[],kinds=o.kinds||['peony','chrys','ring','willow','crackle','palm','peony','chrys','heart'],hues=o.hues||HUES;let next=.4,turn=0,salvo=0;
  const pick=a=>a[Math.random()*a.length|0],span=Math.min(o.hw-.14,.72);
  function launch(t,x,y,kind,wait){const F=FIRE[kind],q=fxShare(),n=Math.round(F.n*(kind==='palm'||kind==='heart'?1:q)),vx=new Float32Array(n),vy=new Float32Array(n),ph=new Float32Array(n),tilt=Math.random()*6.3,flat=.25+Math.random()*.5;
    for(let i=0;i<n;i++){let a=Math.random()*6.283,z=Math.random()*2-1,r=Math.sqrt(1-z*z),X=Math.cos(a)*r,Y=Math.sin(a)*r,s=F.v*(.9+.14*Math.random());
      if(kind==='ring'&&i<n*.6){a=i/(n*.6)*6.283;const c=Math.cos(a),d=Math.sin(a)*flat;X=c*Math.cos(tilt)-d*Math.sin(tilt);Y=c*Math.sin(tilt)+d*Math.cos(tilt);s=F.v;}else if(kind==='ring')s*=.45;
      if(kind==='palm'){a=i/n*6.283+Math.random()*.2;X=Math.cos(a)*(.7+.3*Math.random());Y=Math.sin(a)*.8-.25;}
      if(kind==='heart'){a=i/n*6.283;X=Math.pow(Math.sin(a),3);Y=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;s=F.v*.95;}
      vx[i]=X*s;vy[i]=Y*s;ph[i]=Math.random();}
    const c=pick(hues);let d=pick(hues);if(d===c)d=GOLD;const warm=kind==='willow'||kind==='palm';
    shells.push({F,kind,n,vx,vy,ph,x,y,x0:x*.8+(Math.random()-.5)*.08,t0:t+(wait||0),rise:.8+.25*Math.random(),c:warm?GOLD:kind==='heart'?HUES[pick([0,6])]:c,d:warm?GOLD:d,done:false,late:false});}
  const E=new Float32Array(16),D=new Float32Array(16);
  function draw(s,t){const a0=t-s.t0,F=s.F;if(a0<0)return true;
    if(a0<s.rise){ // the climb: a gold comet that slows as it goes
      const at=k=>{const q=1-Math.max(0,k)/s.rise,e=1-q*q;return [s.x0+(s.x-s.x0)*e+Math.sin(k*30)*.0016,o.ground+(s.y-o.ground)*e];};let p=at(a0);
      for(let j=1;j<6;j++){const q=at(a0-j*.035);FX.add(q[0],q[1],p[0],p[1],.0028,GOLD[0],GOLD[1],GOLD[2],.9*(1-j/5),.9*(1-(j-1)/5));p=q;}return true;}
    const a=a0-s.rise;if(!s.done){s.done=true;fxSound(s.kind==='willow'||s.kind==='palm'?'boomLow':'boom');}
    if(a>F.life)return false;
    if(!calm){const f=Math.exp(-a*7)*.8+Math.exp(-a*1.6)*.055;if(f>.004)FX.dot(s.x,s.y+a*.01,.42,s.c[0]*.6+.2,s.c[1]*.6+.2,s.c[2]*.6+.2,f*.55);}
    const m=Math.min(F.seg,1+Math.floor(a/F.lag)),k=F.k;for(let j=0;j<=m;j++){const g=Math.max(0,a-j*F.lag);E[j]=(1-Math.exp(-k*g))/k;D[j]=s.y+F.g*(g-E[j])/k;}
    const age=a/F.life,mix=Math.min(1,Math.max(0,(age-.25)*3)),r=s.c[0]+(s.d[0]-s.c[0])*mix,g=s.c[1]+(s.d[1]-s.c[1])*mix,b=s.c[2]+(s.d[2]-s.c[2])*mix,hot=Math.exp(-a*9)*2,base=(1-age*age)*(1-age*.35)*2.1,tw=t*34;
    if(s.kind==='crackle'&&age>.45&&!s.late){s.late=true;fxSound('crackle');}
    for(let i=0;i<s.n;i++){const X=s.vx[i],Y=s.vy[i];let f=base;
      if(s.kind==='crackle'&&age>.4){ // the stars go out, then pop white one by one
        const q=(s.ph[i]*7+t*5)%1;if(q<.22&&s.ph[i]>age-.45){const x=s.x+X*E[0],y=D[0]+Y*E[0],l=.008+.007*s.ph[i];FX.add(x-l,y,x+l,y,.0022,1,.93,.75,2.2,2.2);FX.add(x,y-l,x,y+l,.0022,1,.93,.75,2.2,2.2);}continue;}
      if(age>.5)f*=.45+.55*Math.sin(tw+s.ph[i]*40);if(f<.03)continue;
      for(let j=0;j<m;j++){const h0=f*(1-j/m),h1=f*(1-(j+1)/m);FX.add(s.x+X*E[j+1],D[j+1]+Y*E[j+1],s.x+X*E[j],D[j]+Y*E[j],F.w*(1-.5*j/m),r+hot,g+hot,b+hot,h1,h0);}}
    return true;}
  return {launch,
    step(t){const quiet=(calm?2.6:1)*(o.every||1);
      if(o.auto===false);   // only when the sky is tapped
      else if(t>next){const x=(Math.random()*2-1)*span,y=o.high+(o.low-o.high)*Math.random();
        if(++salvo%13===0&&!o.quiet){for(let i=0;i<5;i++)launch(t,(i-2)/2*span*.9,o.high+.05+.1*Math.abs(i-2),i%2?'chrys':'peony',.16*i);next=t+3.4*quiet;}   // now and then, a fan of five
        else{launch(t,x,y,kinds[turn++%kinds.length]);next=t+(.38+.5*Math.random())*quiet;}}
      else if(next-t>9)next=t+1;
      for(let i=shells.length-1;i>=0;i--)if(!draw(shells[i],t))shells.splice(i,1);},
    tap(t,x,y){if(shells.length>16)return;launch(t,x,Math.min(o.low+.12,y),pick(kinds));shells[shells.length-1].rise=.55;}};}

/* jets of gold around the London Eye, for a few seconds at a time */
function wheelJets(cx,cy,r){return t=>{const c=t%15;if(c<4||c>9)return;const n=Math.round(120*fxShare()),fade=Math.min(1,(c-4)*2,(9-c)*2),h=HUES[Math.floor(t/15)%7];
  for(let i=0;i<n;i++){const life=.7,p=((t+i*.618)%life)/life,a=(i%24)/24*6.283+t*.25,sp=.1+.07*((i*.377)%1),q=Math.max(0,p-.12),e=1-(1-p)*(1-p),e0=1-(1-q)*(1-q),dx=Math.cos(a),dy=Math.sin(a);
    FX.add(cx+dx*(r+sp*e0),cy+dy*(r+sp*e0)+.02*q*q,cx+dx*(r+sp*e),cy+dy*(r+sp*e)+.02*p*p,.0026,(1+h[0])*.5,(.7+h[1])*.5,(.3+h[2])*.5,0,fade*(1-p)*1.6);}};}

/* ---------- the sparkler: writes 2027 in light, or whatever a finger draws ---------- */
const NUMERALS={2:[[.03,.28],[.03,-.09,.62,-.1,.6,.3],[.59,.56,.2,.75,.02,1],[.62,1]],0:[[.31,0],[-.1,0,-.1,1,.31,1],[.72,1,.72,0,.31,0]],7:[[.02,0],[.62,0],[.42,.33,.26,.66,.22,1]]};
function strokeOf(list,x,y,h){const out=[];let p=null;
  list.forEach(s=>{const e=s.slice(-2);if(p)for(let k=1;k<=24;k++){const t=k/24,u=1-t;out.push(s.length===2?[p[0]+(e[0]-p[0])*t,p[1]+(e[1]-p[1])*t]:[u*u*u*p[0]+3*u*u*t*s[0]+3*u*t*t*s[2]+t*t*t*e[0],u*u*u*p[1]+3*u*u*t*s[1]+3*u*t*t*s[3]+t*t*t*e[1]]);}else out.push(e);p=e;});
  return out.map(q=>[x+q[0]*h,y+q[1]*h]);}
function sparkler(o){ // o: text, x and y of its top left corner, h height, gap between numerals, rest [x,y] where the hand waits
  const STEP=.0065,plan=[];let pen=[...o.rest];
  const go=(q,lit,speed)=>{const d=Math.hypot(q[0]-pen[0],q[1]-pen[1]),n=Math.max(1,Math.round(d/STEP));for(let k=1;k<=n;k++)plan.push([pen[0]+(q[0]-pen[0])*k/n,pen[1]+(q[1]-pen[1])*k/n,lit,d/n/speed]);pen=q;};
  [...o.text].forEach((c,i)=>{const s=strokeOf(NUMERALS[c],o.x+i*o.gap,o.y,o.h);go(s[0],0,1.1);s.slice(1).forEach(q=>go(q,1,o.speed));});go(o.rest,0,.6);
  let trail=[],i=0,due=0,mode='wait',since=0,tip=[...o.rest],owe=0,lastEnd=null;const sparks=[];
  const mark=(x,y,t)=>{trail.push({x,y,t,a:Math.random()*6.3,l:.006+Math.random()*Math.random()*.03,p:Math.random()*6.3,from:lastEnd});if(trail.length>900)trail.shift();lastEnd=[x,y];};
  const restart=t=>{trail=[];i=0;due=t;mode='write';lastEnd=null;};
  return {tip,
    step(dt,t,finger){
      if(finger){if(mode!=='draw'){mode='draw';trail=[];lastEnd=null;tip[0]=finger[0];tip[1]=finger[1];}
        else if(!press0){lastEnd=null;tip[0]=finger[0];tip[1]=finger[1];}
        const d=Math.hypot(finger[0]-tip[0],finger[1]-tip[1]),n=Math.min(40,Math.ceil(d/STEP)),x=tip[0],y=tip[1];for(let k=1;k<=n;k++)mark(x+(finger[0]-x)*k/n,y+(finger[1]-y)*k/n,t);tip[0]=finger[0];tip[1]=finger[1];since=t;}
      else if(mode==='draw'){lastEnd=null;if(t-since>4.5)restart(t);}
      else if(mode==='wait'){if(t-since>.6)restart(t);}
      else if(mode==='write'){while(i<plan.length&&due<=t){const s=plan[i++];tip[0]=s[0];tip[1]=s[1];if(s[2])mark(s[0],s[1],due);else lastEnd=null;due+=s[3];}if(i>=plan.length){mode='hold';since=t;}}
      else if(t-since>6.5)restart(t);
      press0=!!finger;
      const out=mode==='hold'?Math.max(0,1-Math.max(0,t-since-5)/1.4):mode==='draw'&&!finger?Math.max(0,1-Math.max(0,t-since-3)/1.4):1,every=level>2?2:1;
      if(out>0)trail.forEach((p,k)=>{const age=t-p.t,hot=Math.exp(-age*3.2),tw=.72+.28*Math.sin(t*9+p.p),f=out*tw,a=p.from||[p.x,p.y];
        FX.add(a[0],a[1],p.x,p.y,.0068+.003*hot,1+hot,.7+hot,.3+hot*1.3,f*1.25,f*1.25);
        if(k%4===0)FX.dot(p.x,p.y,.03,1,.45,.12,f*(.1+.25*hot));
        if(k%every===0){const g=Math.max(0,Math.sin(t*(3+p.l*90)+p.p*3)),l=p.l*(.55+.45*g)*(1+hot);if(g>.05||hot>.1)FX.add(p.x,p.y,p.x+Math.cos(p.a)*l,p.y+Math.sin(p.a)*l,.0017,1,.8,.45,out*(g+hot)*1.2,0);}});
      // the burning tip throws out sparks, some of which split into a tiny star
      owe=Math.min(30,owe+dt*(calm?90:300)*fxShare());while(owe>=1){owe--;const a=Math.random()*6.283,v=.2+Math.random()*.55;sparks.push({x:tip[0],y:tip[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v,t,life:.12+Math.random()*.3,star:Math.random()<.3,a:Math.random()*6.3});}
      for(let k=sparks.length-1;k>=0;k--){const s=sparks[k],a=t-s.t;if(a>s.life){sparks[k]=sparks[sparks.length-1];sparks.pop();continue;}
        const e=a-a*a*.9,b=Math.max(0,a-.05),e0=b-b*b*.9,q=1-a/s.life,x=s.x+s.vx*e,y=s.y+s.vy*e+.25*a*a;FX.add(s.x+s.vx*e0,s.y+s.vy*e0+.25*b*b,x,y,.0019,1,.82,.5,.15,1.7*(.35+q));
        if(s.star&&q<.35)for(let j=0;j<5;j++){const z=s.a+j*1.257,l=.013*(1-q);FX.add(x,y,x+Math.cos(z)*l,y+Math.sin(z)*l,.0015,1,.85,.55,1.8,.2);}}
      const fl=.85+.3*Math.random();FX.dot(tip[0],tip[1],.2,1,.5,.18,.2*fl);FX.dot(tip[0],tip[1],.045,1,.75,.4,.8*fl);FX.dot(tip[0],tip[1],.014,1,1,.9,3*fl);}};
}
let press0=false;
/* where the finger is, in design units, or null when nothing is pressed */
function fingerAt(){if(!press||!mouse.on||performance.now()-press.t<90)return null;const uu=S*H;return [mouse.x*W/(2*uu),((1-mouse.y)-(1-HORIZON_NDC))/2*H/uu];}
/* the animal of 2027. o: scarf, horns, coat */
function sheep(c,o){[-.17,-.06,.08,.19].forEach(x=>{box(c,x-.035,-.2,.07,.19,.02,'#3a2c38');});const w=o.wool||'#fffaf2',sh=o.shade||'#d9cfdc';
  for(let k=0;k<13;k++){const a=k/13*6.283;oval(c,Math.cos(a)*.27,-.4+Math.sin(a)*.17,.12,.11,k<7&&k>0?sh:w);}oval(c,0,-.4,.3,.19,w);if(o.robe)o.robe(c);
  oval(c,0,-.68,.15,.165,'#4a3a46');[-1,1].forEach(k=>{oval(c,k*.2,-.7,.085,.04,'#4a3a46',k*.35);if(o.horns){c.strokeStyle='#d9b777';c.lineWidth=.05;c.lineCap='round';c.beginPath();c.moveTo(k*.07,-.83);c.bezierCurveTo(k*.16,-1.0,k*.33,-.96,k*.31,-.8);c.stroke();}});
  for(let k=0;k<6;k++)oval(c,-.12+k*.048,-.83-(k%2)*.03,.055,.05,w);eyes(c,0,-.7,.062,.036,o.look);oval(c,0,-.59,.05,.032,'#7a6070');c.strokeStyle='#1c1420';c.lineWidth=.012;c.beginPath();c.arc(0,-.59,.04,.5,2.6);c.stroke();
  if(o.scarf){box(c,-.17,-.53,.34,.07,.035,o.scarf);box(c,.06,-.5,.075,.18,.025,o.scarf);}if(o.band){box(c,-.16,-.79,.32,.045,.015,'#fff');oval(c,0,-.768,.024,.024,'#dc2a22');}}
function partyHat(c,x,y,s,a,b,tilt){c.save();c.translate(x,y);c.rotate(tilt||0);c.scale(s,s);poly(c,[[-.5,0],[.5,0],[0,-1.25]]);c.fillStyle=a;c.fill();c.save();c.clip();c.strokeStyle=b;c.lineWidth=.16;for(let k=0;k<4;k++){c.beginPath();c.moveTo(-.7,-.05-k*.36);c.lineTo(.7,-.35-k*.36);c.stroke();}c.restore();
  for(let k=0;k<7;k++)oval(c,-.5+k/6,.02,.1,.09,'#fff');oval(c,0,-1.27,.17,.17,'#fff3c0');c.restore();}
const fxActor=draw=>actors.find(a=>a.draw===draw);   // the live copy of a character, so that an effect can move it
const actorsWith=key=>actors.filter(a=>key in a);
