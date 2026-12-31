/* ---------- programs ---------- */
const P_SKY=prog(VS_QUAD,FS_SKY),P_TEX=prog(VS_QUAD,FS_TEX),P_BLUR=prog(VS_QUAD,FS_BLUR),P_COMP=prog(VS_QUAD,FS_COMP);
const P_SPR=prog(VS_SPR,FS_SPR),P_ACT=prog(VS_ACT,FS_TEX);
const P_UPD=prog(UPD_VS,UPD_FS,['o_pos','o_vel']),P_SNOW=prog(SNOW_VS,SNOW_FS);
const P_SMOKE=prog(`uniform float u_time,u_n,u_k;uniform vec2 u_o,u_s;out float v_t;out float v_a;
 float h(float x){return fract(sin(x*91.7)*43758.5);}
 void main(){float i=float(gl_VertexID);float t=fract(u_time*.07+i/u_n);float r=h(i);
  vec2 off=vec2(.035*t*t+sin(t*5.+i)*.012*t+(r-.5)*.01,-t*.2);
  gl_Position=vec4(u_o+vec2(off.x*u_s.x,-off.y*u_s.y),0.,1.);
  gl_PointSize=(8.+t*70.)*u_k;v_t=t;v_a=sin(t*3.14159)*.22;}`,
 `in float v_t;in float v_a;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;
  float a=exp(-r*3.)*v_a;vec3 c=mix(vec3(.85,.62,.45),vec3(.42,.5,.65),smoothstep(0.,.5,v_t));o=vec4(c*a,a);}`);
const P_SPARK=prog(`uniform float u_time,u_n,u_k;uniform vec2 u_o,u_s;out float v_a;
 float h(float x){return fract(sin(x*91.7)*43758.5);}
 void main(){float i=float(gl_VertexID);float sp=.35+.5*h(i*1.7);float t=fract(u_time*sp+h(i*3.1));
  vec2 off=vec2((h(i*7.)-.5)*.03+sin(t*7.+i)*.03*t+.03*t*t*(h(i*2.)-.5),-t*(.12+.22*h(i*5.)));
  gl_Position=vec4(u_o+vec2(off.x*u_s.x,-off.y*u_s.y),0.,1.);gl_PointSize=(1.5+3.*h(i*9.))*u_k*(1.-t*.6);
  v_a=(1.-t)*(.6+.4*sin(u_time*20.+i));}`,
 `in float v_a;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(vec3(1.,.55,.15)*exp(-r*2.)*v_a*2.2,1.);}`);
const maxPt=gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];


/* ---------- state ---------- */
let W=0,H=0,DPR=1,S=1,wide=true,scene=null,THEME=null,texBack,texFront,smokes=[],sparks=[],actors=[],sprB=null,sprF=null,PH=1;
let sceneFB,sceneTex,skyFB,skyTex,skyW=0,skyH=0,bloomFB=[],bloomTex=[],bw=0,bh=0;
const ctl={dens:1,wind:1.6};
let windSm=1.6,gustSm=1,N=0,nNear=0,nMid=0,set=0;
const posB=[gl.createBuffer(),gl.createBuffer()],velB=[gl.createBuffer(),gl.createBuffer()],propB=gl.createBuffer();
const vaoSim=[gl.createVertexArray(),gl.createVertexArray()],tfo=[gl.createTransformFeedback(),gl.createTransformFeedback()];
const vaoEmpty=gl.createVertexArray();
const mouse={x:0,y:0,on:0,vx:0,vy:0,px:0,py:0,t:0,cam:0};let blastAt=-99,frameNo=0;

/* Render targets. R11F_G11F_B10F keeps the bright lights at half the memory traffic of RGBA16F, which matters most on cheap phones. */
let hdr=!!cfExt;
function mkTex(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  if(hdr)gl.texImage2D(gl.TEXTURE_2D,0,gl.R11F_G11F_B10F,w,h,0,gl.RGB,gl.HALF_FLOAT,null);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}
function mkFB(tex){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);return f;}
if(hdr){const t=mkTex(4,4),f=mkFB(t);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)hdr=false;gl.deleteFramebuffer(f);gl.deleteTexture(t);gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
function upTex(canvas,old){const t=old||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}

/* ---------- flakes ---------- */
/* what falls: 0 snow, 1 rain, 2 petals, 3 nothing. Rain and petals need far fewer than snow. */
let KIND=0;
function initFlakes(n){
  n=Math.round(n*[1,.3,.1,0][KIND]);N=n;const R=mulberry(99),pos=new Float32Array(4*n),vel=new Float32Array(4*n),prop=new Float32Array(4*n);
  for(let i=0;i<n;i++){const u=(i+.5)/n,d=Math.sqrt(D0*D0+u*(D1*D1-D0*D0)),sn=Math.pow(R(),1.7);
    const sp=KIND===1?6.5+3.5*sn:KIND===2?.95-.35*sn:2.15-1.25*sn+(R()-.5)*.3;prop.set([.013+.055*sn,sp,R()*100,d],4*i);
    const lim=d*TANH*(W/H)*1.4+3,top=CAM_Y+1.38*TANH*d+1.5;
    pos.set([(R()*2-1)*lim,R()*top,-d,-1],4*i);vel.set([0,-prop[4*i+1]*.6,0,0],4*i);}
  nNear=Math.floor((100-D0*D0)/(D1*D1-D0*D0)*n);nMid=Math.floor((625-D0*D0)/(D1*D1-D0*D0)*n);
  for(let k=0;k<2;k++){gl.bindBuffer(gl.ARRAY_BUFFER,posB[k]);gl.bufferData(gl.ARRAY_BUFFER,pos,gl.DYNAMIC_COPY);
    gl.bindBuffer(gl.ARRAY_BUFFER,velB[k]);gl.bufferData(gl.ARRAY_BUFFER,vel,gl.DYNAMIC_COPY);}
  gl.bindBuffer(gl.ARRAY_BUFFER,propB);gl.bufferData(gl.ARRAY_BUFFER,prop,gl.STATIC_DRAW);
  for(let k=0;k<2;k++){gl.bindVertexArray(vaoSim[k]);
    [[posB[k],0],[velB[k],1],[propB,2]].forEach(([b,l])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,0,0);});
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,tfo[k]);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,posB[k]);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,1,velB[k]);}
  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);gl.bindVertexArray(null);set=0;
}
function stepSnow(dt,t){if(!N)return;
  const src=set,dst=1-set;gl.useProgram(P_UPD.p);const u=P_UPD.u;
  gl.uniform1f(u.u_kind,KIND);gl.uniform1f(u.u_dt,dt);gl.uniform1f(u.u_time,t);gl.uniform1f(u.u_asp,W/H);gl.uniform1f(u.u_wind,windSm);gl.uniform1f(u.u_gust,gustSm);
  gl.uniform1f(u.u_frame,frameNo%1000+Math.random());
  gl.uniform4f(u.u_mouse,mouse.x,mouse.y,mouse.on,.22);gl.uniform2f(u.u_mvel,mouse.vx,mouse.vy);gl.uniform2f(u.u_blast,t-blastAt,1);
  gl.bindVertexArray(vaoSim[src]);gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,tfo[dst]);
  gl.enable(gl.RASTERIZER_DISCARD);gl.beginTransformFeedback(gl.POINTS);gl.drawArrays(gl.POINTS,0,N);gl.endTransformFeedback();gl.disable(gl.RASTERIZER_DISCARD);
  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);set=dst;
}
function drawSnow(first,count,t){
  if(count<=0)return;gl.useProgram(P_SNOW.p);const u=P_SNOW.u;gl.uniform1f(u.u_kind,KIND);
  gl.uniform1f(u.u_asp,W/H);gl.uniform1f(u.u_H,H);gl.uniform1f(u.u_time,t);gl.uniform1f(u.u_dens,ctl.dens);gl.uniform1f(u.u_maxpt,Math.min(maxPt,160));gl.uniform3f(u.u_cam,mouse.cam,0,0);
  gl.bindVertexArray(vaoSim[set]);gl.drawArrays(gl.POINTS,first,count);
}

