
/* ---------- quality: pick a starting level for the device, then step down if real frame times are slow ---------- */
const LEVELS=[{n:150000,dpr:2},{n:60000,dpr:2},{n:30000,dpr:1.5},{n:16000,dpr:1.2},{n:8000,dpr:.9}];
const coarse=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const isAndroid=/Android/i.test(navigator.userAgent);
let level=!coarse?0:!isAndroid?1:(navigator.deviceMemory||4)<=4?3:2;
if(calm)level=Math.max(level,3);
const perf={skip:1.5,time:0,frames:0,bad:0,before:0,done:false,fps:0};
function watchFrames(rdt){            // rdt is the true time since the last frame, never clamped
  if(rdt>.25){perf.skip=.5;return;}   // tab was in the background, or a scene was being painted
  if(perf.skip>0){perf.skip-=rdt;return;}
  perf.time+=rdt;perf.frames++;if(perf.time<1)return;
  const fps=perf.fps=perf.frames/perf.time;perf.time=perf.frames=0;UI.stats(fps,N,level,W,H);
  if(perf.done)return;
  if(perf.before){ // did the last step help? A phone in low power mode is held at 30 whatever we do, so stop there
    if(fps<perf.before*1.12&&fps>27){perf.done=true;return;}perf.before=0;}
  perf.bad=fps<48?perf.bad+1:0;
  if(perf.bad>=2){perf.bad=0;if(level>=LEVELS.length-1){perf.done=true;return;}
    level++;perf.before=fps;perf.skip=.6;sizeTargets();initFlakes(LEVELS[level].n);}
}

/* ---------- layout ---------- */
function mkSprites(arr,old){const o=old||{vao:gl.createVertexArray(),buf:gl.createBuffer()};o.count=arr.length/9;
  gl.bindVertexArray(o.vao);gl.bindBuffer(gl.ARRAY_BUFFER,o.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);
  [[0,2,0],[1,3,2],[2,4,5]].forEach(([l,sz,off])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,36,off*4);});
  gl.bindVertexArray(null);return o;}
let viewW=0,viewH=0;
function dims(d){const r=Math.min(window.devicePixelRatio||1,d);return [Math.max(2,Math.floor(viewW*r)),Math.max(2,Math.floor(viewH*r))];}
/* Everything that depends on render resolution. Cheap, so the quality watcher can call it without repainting the scene. */
function sizeTargets(){
  [W,H]=dims(LEVELS[level].dpr);cv.width=W;cv.height=H;
  [sceneTex,skyTex,...bloomTex].forEach(t=>t&&gl.deleteTexture(t));[sceneFB,skyFB,...bloomFB].forEach(f=>f&&gl.deleteFramebuffer(f));
  sceneTex=mkTex(W,H);sceneFB=mkFB(sceneTex);
  const sd=coarse?.6:1;skyW=Math.max(2,W*sd|0);skyH=Math.max(2,H*sd|0);skyTex=mkTex(skyW,skyH);skyFB=mkFB(skyTex);
  bw=Math.max(2,W>>2);bh=Math.max(2,H>>2);bloomTex=[mkTex(bw,bh),mkTex(bw,bh)];bloomFB=bloomTex.map(mkFB);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
}
/* Paint the scene once into textures. Only on load, scene change or rotation. */
function paint(){
  const [pw,ph]=dims(LEVELS[level].dpr),asp=pw/ph;PH=ph;wide=asp>=1.25;S=Math.min(1,Math.max(.8,asp/1.5));
  scene=THEME.paintScene(pw,ph,S,wide);texBack=upTex(scene.back,texBack);texFront=upTex(scene.front,texFront);
  smokes=[];sparks=[];const u=S*ph,hor=(1-HORIZON_NDC)/2*ph,A=[],F=[];
  scene.lights.forEach(l=>{const nx=((pw/2+l.x*u)/pw)*2-1,ny=1-((hor+l.y*u)/ph)*2;
    if(l.smoke){smokes.push([nx,ny,l.scale||1]);return;}
    if(l.spark){sparks.push([nx,ny,l.scale||1]);return;}
    (l.front?F:A).push(nx,ny,l.col?l.col[0]:1,l.col?l.col[1]:1,l.col?l.col[2]:1,l.kind||0,l.ph||0,l.rate||1.5,Math.min(maxPt,Math.max(3,l.size*u)));});
  sprB=mkSprites(A,sprB);sprF=mkSprites(F,sprF);
  actors.forEach(a=>gl.deleteTexture(a.tex));
  actors=(scene.actors||[]).map(a=>{const [x0,y0,x1,y1]=a.box,c=document.createElement('canvas');c.width=Math.ceil((x1-x0)*a.s*u);c.height=Math.ceil((y1-y0)*a.s*u);
    const g=c.getContext('2d');g.setTransform(a.s*u,0,0,a.s*u,-x0*a.s*u,-y0*a.s*u);g.lineCap=g.lineJoin='round';a.draw(g);
    const tex=upTex(c,null);c.width=c.height=0;return {...a,tex,hop:-9,said:0};});
  scene.back.width=scene.front.width=0;   // give the canvas memory back straight away (iPhones are strict about it)
  perf.skip=.8;
}
function quad(prog,rect){gl.useProgram(prog.p);gl.uniform4f(prog.u.u_rect,rect[0],rect[1],rect[2],rect[3]);gl.bindVertexArray(vaoEmpty);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
const FULL=[-1,-1,1,1];
function bindTex(unit,t,loc){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(loc,unit);}

/* ---------- frame ---------- */
let last=0,tAcc=0;
const OVER=()=>gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA),ADD=()=>gl.blendFunc(gl.ONE,gl.ONE);
function drawSprites(sp,t){if(!sp.count)return;ADD();gl.useProgram(P_SPR.p);gl.uniform1f(P_SPR.u.u_time,t);gl.uniform1f(P_SPR.u.u_ps,H/PH);gl.bindVertexArray(sp.vao);gl.drawArrays(gl.POINTS,0,sp.count);OVER();}
function drawEmitters(t){const uu=S*H;gl.bindVertexArray(vaoEmpty);
  const run=(P,list,n,k)=>{if(!list.length)return;gl.useProgram(P.p);const u=P.u;gl.uniform1f(u.u_time,t);gl.uniform1f(u.u_n,n);gl.uniform2f(u.u_s,2*uu/W,2*uu/H);
    list.forEach(sm=>{gl.uniform1f(u.u_k,uu/1080*sm[2]*k);gl.uniform2f(u.u_o,sm[0],sm[1]);gl.drawArrays(gl.POINTS,0,n);});};
  run(P_SMOKE,smokes,40,1);ADD();run(P_SPARK,sparks,60,1.6);OVER();}
function pose(a,t){ // where a character is right now, in design units
  const w=calm?0:1,q=t*(a.rate||3)+(a.ph||0),h=t-a.hop,hop=h<.6?Math.sin(h/.6*Math.PI):0;
  return {x:(a.drive?a.drive[0]+((calm?0:t*a.drive[2])+a.drive[3])%(a.drive[1]-a.drive[0]):a.x)+w*(a.slide||0)*Math.sin(q*.5),y:(a.fall?a.fall[0]+((calm?0:t*a.fall[2])+a.fall[3])%(a.fall[1]-a.fall[0]):a.y)-w*(a.bob||0)*Math.abs(Math.sin(q))-w*(a.float||0)*(1+Math.sin(q))-hop*(a.jump??.05),r:(a.rot||0)+w*(a.sway||0)*Math.sin(q)+hop*(a.kick||0),
    sy:(a.thin||1)*(1+w*(a.squash||0)*Math.sin(q*2)+hop*.08)};}
function drawActors(isBack,t){const uu=S*H,hor=(1-HORIZON_NDC)/2*H;let on=false;
  actors.forEach(a=>{if(!!a.back!==isBack)return;if(!on){gl.useProgram(P_ACT.p);gl.bindVertexArray(vaoEmpty);on=true;}
    const u=P_ACT.u,p=pose(a,t),c=Math.cos(p.r),s=Math.sin(p.r),kx=2*uu*a.s/W,ky=-2*uu*a.s/H;
    bindTex(0,a.tex,u.u_tex);gl.uniform4f(u.u_box,a.box[0],a.box[3],a.box[2],a.box[1]);gl.uniform2f(u.u_p,2*p.x*uu/W,1-(hor+p.y*uu)/H*2);
    const fl=a.flip?-1:1;gl.uniform2f(u.u_x,fl*c*kx,fl*s*ky);gl.uniform2f(u.u_y,-s*kx*p.sy,c*ky*p.sy);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);});}
function layer(tex){gl.useProgram(P_TEX.p);bindTex(0,tex,P_TEX.u.u_tex);quad(P_TEX,FULL);}
function drawSky(t){
  gl.bindFramebuffer(gl.FRAMEBUFFER,skyFB);gl.viewport(0,0,skyW,skyH);gl.disable(gl.BLEND);
  gl.useProgram(P_SKY.p);const sk=THEME.sky,su=P_SKY.u;gl.uniform1f(su.u_time,t);gl.uniform2f(su.u_res,skyW,skyH);
  gl.uniform3fv(su.u_c0,sk.c0);gl.uniform3fv(su.u_c1,sk.c1);gl.uniform3fv(su.u_c2,sk.c2);gl.uniform3fv(su.u_aA,sk.aA);gl.uniform3fv(su.u_aB,sk.aB);
  gl.uniform3f(su.u_sk,sk.aurora,sk.stars,sk.moon.on);gl.uniform2f(su.u_moon,sk.moon.x*W/H,sk.moon.y);gl.uniform1f(su.u_shift,0);quad(P_SKY,FULL);}
function render(t){
  // the sky moves slowly and is the dearest shader, so phones redraw it every third frame
  if(!coarse||frameNo%3===1||frameNo<3)drawSky(t);
  gl.bindFramebuffer(gl.FRAMEBUFFER,sceneFB);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);layer(skyTex);
  gl.enable(gl.BLEND);OVER();
  const fx=scene.fx;   // fireworks and the sparkler, see fx.js
  drawSnow(nMid,N-nMid,t);if(fx&&fx.behind)FX.draw(t,null,fx.split?'behind':'');layer(texBack);if(fx&&fx.water)FX.draw(t,fx.water,fx.split?'behind':'');if(fx&&fx.mid)FX.draw(t);drawSprites(sprB,t);drawEmitters(t);
  drawSnow(nNear,nMid-nNear,t);drawActors(true,t);layer(texFront);drawSprites(sprF,t);drawActors(false,t);if(fx&&fx.front)FX.draw(t,null,fx.split?'front':'');
  drawSnow(0,nNear,t);gl.disable(gl.BLEND);
  gl.useProgram(P_BLUR.p);gl.viewport(0,0,bw,bh);
  const blur=(src,dst,dx,dy,thr)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst);bindTex(0,src,P_BLUR.u.u_tex);gl.uniform2f(P_BLUR.u.u_dir,dx,dy);gl.uniform1f(P_BLUR.u.u_thr,thr);quad(P_BLUR,FULL);};
  blur(sceneTex,bloomFB[0],1/bw,0,.65);blur(bloomTex[0],bloomFB[1],0,1/bh,0);
  if(level<3){blur(bloomTex[1],bloomFB[0],1.6/bw,0,0);blur(bloomTex[0],bloomFB[1],0,1.6/bh,0);}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(P_COMP.p);
  bindTex(0,sceneTex,P_COMP.u.u_scene);bindTex(1,bloomTex[1],P_COMP.u.u_bloom);gl.uniform1f(P_COMP.u.u_time,t%60);gl.uniform1f(P_COMP.u.u_bs,1.1);quad(P_COMP,FULL);
}
function frame(now){
  requestAnimationFrame(frame);if(gl.isContextLost()||!THEME)return;
  const tn=now/1000,rdt=tn-last,dt=Math.max(0,Math.min(rdt,1/20));last=tn;tAcc+=dt;frameNo++;
  windSm+=(ctl.wind-windSm)*Math.min(1,dt*1.2);
  mouse.vx*=Math.pow(.02,dt);mouse.vy*=Math.pow(.02,dt);mouse.cam+=((mouse.x*.5)-mouse.cam)*Math.min(1,dt*2);
  stepSnow(dt,tAcc);if(scene.fx){FX.begin();scene.fx.step(dt,tAcc);FX.send();}render(tAcc);watchFrames(rdt);
}

/* ---------- input: swipe stirs the snow, a tap wakes a character or opens the message ---------- */
function ptr(e){const x=(e.clientX/viewW)*2-1,y=1-(e.clientY/viewH)*2,t=performance.now()/1000;
  if(mouse.on){const d=Math.max(t-mouse.t,.008);mouse.vx=mouse.vx*.5+((x-mouse.px)/d)*.5;mouse.vy=mouse.vy*.5+((y-mouse.py)/d)*.5;}
  mouse.x=mouse.px=x;mouse.y=mouse.py=y;mouse.on=1;mouse.t=t;}
let press=null;
function hit(cx,cy){const uu=S*viewH,hor=(1-HORIZON_NDC)/2*viewH,x=(cx-viewW/2)/uu,y=(cy-hor)/uu;
  for(let i=actors.length-1;i>=0;i--){const a=actors[i];if(!a.say)continue;const p=pose(a,tAcc),b=a.hit||a.box,m=.012;
    // undo the character's tilt before testing its box
    const dx=x-p.x,dy=y-p.y,c=Math.cos(-p.r),s=Math.sin(-p.r),lx=dx*c-dy*s,ly=dx*s+dy*c;
    if(lx>b[0]*a.s-m&&lx<b[2]*a.s+m&&ly>b[1]*a.s-m&&ly<b[3]*a.s+m)return {a,sx:viewW/2+p.x*uu,sy:hor+(p.y+Math.min(b[1],b[3])*a.s*Math.cos(p.r))*uu};}
  return null;}
cv.addEventListener('pointerdown',e=>{mouse.on=0;ptr(e);press={x:e.clientX,y:e.clientY,t:performance.now()};});
cv.addEventListener('pointermove',ptr);
cv.addEventListener('pointerleave',()=>{mouse.on=0;});cv.addEventListener('pointercancel',()=>{mouse.on=0;press=null;});
cv.addEventListener('pointerup',e=>{if(e.pointerType==='touch')mouse.on=0;const p=press;press=null;
  if(!p||performance.now()-p.t>600)return;const far=Math.hypot(e.clientX-p.x,e.clientY-p.y);
  if(far>60){blastAt=tAcc;UI.swiped();return;}if(far>12)return;
  const h=hit(e.clientX,e.clientY);if(h){h.a.hop=tAcc;if(SND)SND.hit(h.a.snd);UI.bubble(h.a.say[h.a.said++%h.a.say.length],h.sx,h.sy);}else if(!scene.fx||!scene.fx.tap||!scene.fx.tap(tAcc,(e.clientX-viewW/2)/(S*viewH),(e.clientY-(1-HORIZON_NDC)/2*viewH)/(S*viewH)))UI.open();else UI.swiped();});

/* ---------- start, scene change, rotation ---------- */
function fit(){viewW=innerWidth;viewH=innerHeight;sizeTargets();paint();}
let fitTimer=0;addEventListener('resize',()=>{ // ignore the small height changes made by a phone's address bar
  if(innerWidth===viewW&&Math.abs(innerHeight-viewH)<130&&coarse)return;clearTimeout(fitTimer);fitTimer=setTimeout(fit,150);});
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>location.reload());
UI.onScene=id=>{THEME=SCENES[id];ctl.wind=THEME.wind??1.6;const k={rain:1,petals:2,none:3}[THEME.falls]||0,changed=k!==KIND;KIND=k;if(changed&&viewW)initFlakes(LEVELS[level].n);if(viewW)paint();if(SND)SND.scene();};
// wait for the friend's message to be unlocked, so no other scene ever flashes up first
personal.then(()=>{if(SND)SND.init();UI.start(SCENES);fit();initFlakes(LEVELS[level].n);requestAnimationFrame(t=>{last=t/1000;frame(t);});});
