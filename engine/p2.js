'use strict';
const cv=document.getElementById('gl');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance'});
if(!gl){UI.noGL();throw new Error('no webgl2');}
const HDR='#version 300 es\nprecision highp float;\n';
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);
  if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o)+'\n'+s.split('\n').map((l,i)=>(i+1)+': '+l).join('\n'));return o;}
function prog(vs,fs,tf){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,HDR+vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,HDR+fs));
  if(tf)gl.transformFeedbackVaryings(p,tf,gl.SEPARATE_ATTRIBS);gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
  for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name);}
  return {p,u};}
const cfExt=gl.getExtension('EXT_color_buffer_float');
gl.getExtension('OES_texture_float_linear');

/* Shared vertex shader: a 4-vertex strip covering rect u_rect (ndc x0,y0,x1,y1) */
const VS_QUAD=`uniform vec4 u_rect;out vec2 v_uv;
void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v_uv=q;
gl_Position=vec4(mix(u_rect.xy,u_rect.zw,q),0.,1.);}`;

/* Night sky: gradient, stars, moon, aurora, shooting stars */
const FS_SKY=`uniform float u_time;uniform vec2 u_res;uniform vec2 u_moon;uniform float u_shift;uniform vec3 u_c0,u_c1,u_c2,u_aA,u_aB;uniform vec3 u_sk;out vec4 o;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
 float asp=u_res.x/u_res.y;vec2 uv=gl_FragCoord.xy/u_res;vec2 p=vec2((uv.x*2.-1.)*asp,uv.y*2.-1.);vec2 q0=p;p.y+=u_shift;
 float t=u_time;float hg=clamp((p.y+.38)/1.38,0.,1.);
 vec3 c=mix(u_c0,u_c1,smoothstep(0.,.4,hg));c=mix(c,u_c2,smoothstep(.3,1.,hg));
 // stars (two grids for variety)
 float st=0.;
 for(int k=0;k<2;k++){float sc=k==0?55.:95.;vec2 sp=p*sc+float(k)*13.7;vec2 id=floor(sp),f=fract(sp)-.5;float r=h21(id);
  if(r>.9){vec2 off=(vec2(h21(id+1.7),h21(id+3.1))-.5)*.6;float d=length(f-off);
   float tw=.55+.45*sin(t*(1.+r*5.)+r*60.);st+=smoothstep(.16,.0,d)*tw*(r-.9)*(k==0?16.:9.);}}
 c+=vec3(.85,.9,1.)*st*u_sk.y*smoothstep(-.3,.15,p.y);
 // aurora curtains
 vec3 au=vec3(0.);
 if(u_sk.x>.01&&p.y>-.1)for(int i=0;i<3;i++){float k=float(i);float x=p.x*(.75+.18*k)+k*3.1;
  float base=.26+.12*k+.11*sin(x*1.6+t*.11+k*2.)+.07*fbm(vec2(x*2.,t*.07+k*4.));
  float dy=p.y-base;float rays=pow(fbm(vec2(x*9.+k*5.,t*.2)),1.5)*1.7;
  float curtain=smoothstep(-.03,.0,dy)*exp(-max(dy,0.)*2.6)*exp(-pow(min(dy,0.)*14.,2.));
  vec3 col=mix(u_aA,u_aB,clamp(dy*1.6+.18*k,0.,1.));
  au+=col*curtain*rays*(.30+.14*sin(t*.09+k*1.7));}
 c+=au*u_sk.x*smoothstep(-.1,.2,p.y);
 // moon
 vec2 q=q0-u_moon;float d=length(q);float R=.085;
 float disc=smoothstep(R,R-.004,d);
 float cr=disc>0.?fbm(q*11.+3.):0.;vec3 mc=mix(vec3(.50,.55,.66),vec3(1.,.96,.84),smoothstep(.35,.7,cr))*(1.-.25*smoothstep(.0,R,d));
 c=mix(c,mc*1.25,disc*u_sk.z);
 c+=(vec3(.45,.58,.95)*(.011/(d*d+.012))*.35+vec3(.5,.6,1.)*exp(-d*5.)*.14)*u_sk.z;
 // shooting star
 float per=9.;float id=floor(t/per);float ph=fract(t/per);float r=h21(vec2(id,7.));
 if(r>.35&&ph<.09){float tp=ph/.09;vec2 st0=vec2((h21(vec2(id,1.))*1.6-.8)*asp,.35+.5*h21(vec2(id,2.)));
  vec2 dir=normalize(vec2(1.,-.5));vec2 hd=st0+dir*tp*.8;vec2 w=q0-hd;float al=dot(w,-dir);float pe=length(w+dir*al);
  float tr=step(0.,al)*step(al,.28)*(1.-al/.28);c+=vec3(1.,.95,.85)*exp(-pe*380.)*tr*(1.-tp)*3.;}
 o=vec4(c,1.);}`;

/* Textured rect (painted landscape layers, premultiplied alpha) */
const FS_TEX=`uniform sampler2D u_tex;in vec2 v_uv;out vec4 o;void main(){o=texture(u_tex,v_uv);}`;

/* Light sprites: bulbs, star topper, window glows. Additive. */
const VS_SPR=`layout(location=0) in vec2 a_pos;layout(location=1) in vec3 a_col;layout(location=2) in vec4 a_par;
uniform float u_time,u_ps;out vec3 v_col;out float v_kind;out float v_rot;
void main(){float tw=.6+.4*sin(u_time*a_par.z+a_par.y);
 float fl=a_par.x>2.5?1.:a_par.x>1.5?(.8+.2*sin(u_time*13.+a_par.y*9.)*sin(u_time*5.1+a_par.y)):tw;
 v_col=a_col*fl;v_kind=a_par.x;v_rot=a_par.y;gl_Position=vec4(a_pos,0.,1.);gl_PointSize=a_par.w*u_ps;}`;
const FS_SPR=`uniform float u_time;in vec3 v_col;in float v_kind;in float v_rot;out vec4 o;
void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);
 float core=exp(-r*r*16.);float glow=exp(-r*3.2)*smoothstep(1.,.65,r);
 vec3 c=v_col*(core*2.2+glow*.7);
 if(v_kind>0.5&&v_kind<1.5){float a=abs(p.x),b=abs(p.y);
  float sp=exp(-a*24.)*exp(-b*2.6)+exp(-b*24.)*exp(-a*2.6);
  vec2 d=vec2(p.x+p.y,p.x-p.y)*.7071;sp+=.5*(exp(-abs(d.x)*30.)*exp(-abs(d.y)*3.5)+exp(-abs(d.y)*30.)*exp(-abs(d.x)*3.5));
  c+=v_col*sp*1.6*smoothstep(1.,.8,r);}
 if(v_kind>1.5&&v_kind<2.5){c=v_col*exp(-r*2.2)*smoothstep(1.,.5,r)*.9;}
 if(v_kind>2.5){ // flame: tapering tongue with turbulence, anchored at the bottom of the sprite
  vec2 q=vec2(gl_PointCoord.x*2.-1.,1.-gl_PointCoord.y);float h=q.y,t=u_time;
  float w=(.62*pow(max(1.-h,0.),.8)+.05)*smoothstep(0.,.1,h);
  float sx=q.x+.22*h*(sin(h*8.-t*6.+v_rot)*.6+sin(h*15.-t*10.+v_rot*2.)*.4);
  float dd=smoothstep(w,w*.25,abs(sx))*(1.-smoothstep(.55,1.,h));
  vec3 fc=mix(vec3(1.,.18,.02),vec3(1.,.82,.3),dd*dd);fc=mix(fc,vec3(1.,.97,.8),pow(dd,5.)*(1.-h));
  c=fc*dd*v_col.r*2.4;}
 o=vec4(c,1.);}`;

/* Bloom + final grade */
const FS_BLUR=`uniform sampler2D u_tex;uniform vec2 u_dir;uniform float u_thr;in vec2 v_uv;out vec4 o;
void main(){float w[5]=float[5](.227,.1946,.1216,.054,.0162);vec3 s=vec3(0.);
 for(int i=-4;i<=4;i++){vec3 c=texture(u_tex,v_uv+u_dir*float(i)*1.6).rgb;
  if(u_thr>0.){c=max(c-u_thr,0.);}s+=c*w[abs(i)];}
 o=vec4(s,1.);}`;
const FS_COMP=`uniform sampler2D u_scene;uniform sampler2D u_bloom;uniform float u_time;uniform float u_bs;in vec2 v_uv;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 tm(vec3 c){vec3 k=max(c-.8,0.);return min(c,.8)+.2*(1.-exp(-k/.2));}
void main(){vec3 c=texture(u_scene,v_uv).rgb;c+=texture(u_bloom,v_uv).rgb*u_bs;c=tm(c);
 vec2 q=v_uv-.5;c*=1.-dot(q,q)*.9;c+=(h(v_uv*1000.+fract(u_time))-.5)*.02;o=vec4(c,1.);}`;

/* Animated characters: one small textured quad each, placed by a pivot and two axis vectors */
const VS_ACT=`uniform vec4 u_box;uniform vec2 u_p,u_x,u_y;out vec2 v_uv;
void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v_uv=q;vec2 l=mix(u_box.xy,u_box.zw,q);gl_Position=vec4(u_p+l.x*u_x+l.y*u_y,0.,1.);}`;
