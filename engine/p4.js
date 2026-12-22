
/* ---------- GPU snow: physics in a transform-feedback pass, ping-ponged each frame ----------
   World units are metres. Camera sits CAM_Y above flat ground looking down -z. */
const TANH=Math.tan(25*Math.PI/180), CAM_Y=1.2, D0=2.5, D1=40;
const UPD_VS=`
layout(location=0) in vec4 a_pos;   // xyz position, w = rest timer (<0 falling)
layout(location=1) in vec4 a_vel;   // xyz velocity, w unused
layout(location=2) in vec4 a_prop;  // x size(m), y terminal speed(m/s), z phase, w base depth(m)
uniform float u_kind,u_dt,u_time,u_asp,u_wind,u_gust,u_dens,u_n,u_frame;
uniform vec4 u_mouse;               // ndc xy, active, radius
uniform vec2 u_mvel;                // ndc velocity
uniform vec2 u_blast;               // x: age of last gust (s), y: strength
out vec4 o_pos;out vec4 o_vel;
float hs(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float hs1(float x){return fract(sin(x*127.1+311.7)*43758.5453);}
// value noise with analytic derivatives (xyz = gradient, w = value)
vec4 nz(vec3 x){vec3 p=floor(x),w=fract(x);vec3 u=w*w*w*(w*(w*6.-15.)+10.),du=30.*w*w*(w*(w-2.)+1.);
 float a=hs(p),b=hs(p+vec3(1,0,0)),c=hs(p+vec3(0,1,0)),d=hs(p+vec3(1,1,0)),e=hs(p+vec3(0,0,1)),f=hs(p+vec3(1,0,1)),g=hs(p+vec3(0,1,1)),h=hs(p+vec3(1,1,1));
 float k1=b-a,k2=c-a,k3=e-a,k4=a-b-c+d,k5=a-c-e+g,k6=a-b-e+f,k7=-a+b+c-d+e-f-g+h;
 return vec4(du*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z,k2+k5*u.z+k4*u.x+k7*u.z*u.x,k3+k6*u.x+k5*u.y+k7*u.x*u.y),a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z);}
vec3 curl(vec3 q){vec3 a=nz(q).xyz,b=nz(q+vec3(31.4,17.2,5.1)).xyz,c=nz(q+vec3(7.7,53.1,29.9)).xyz;
 return vec3(c.y-b.z,a.z-c.x,b.x-a.y);}
vec3 windAt(vec3 p){float t=u_time;
 float gust=pow(smoothstep(.35,.85,nz(vec3(p.x*.045-t*.55,t*.05,p.z*.03)).w),2.);
 vec3 w=vec3(u_wind*(.75+.25*sin(t*.23)),0.,u_wind*.12)+vec3(u_gust*gust*3.2,gust*.3,-gust*.8);
 vec3 q=p*.16+vec3(-t*.07*u_wind,t*.05,t*.04);
 w+=curl(q)*(.55+.18*u_wind)+curl(p*.62+vec3(-t*.25*u_wind,t*.2,0.))*.28;
 return w;}
void main(){
 vec3 p=a_pos.xyz,v=a_vel.xyz;float rest=a_pos.w;float dt=u_dt;
 float id=float(gl_VertexID);float seed=hs(vec3(id*.013,u_frame*.37,a_prop.z));
 float cs=a_prop.y;float c=9.81/(cs*cs);
 float ground=.08*sin(p.x*.35+p.z*.21)+.05*sin(p.x*.9-p.z*.4);
 float topY=CAM_Y+1.38*TANH*a_prop.w+1.5;
 bool respawn=false;
 if(rest>=0.){rest-=dt;p.y=ground;v=vec3(0.);if(rest<0.)respawn=true;}
 else{
  vec3 w=windAt(p);
  float ph=a_prop.z+u_time*(5.+3.*hs1(a_prop.z));float fl=(1.3+.8*hs1(a_prop.z*3.1))*(.5+.5*smoothstep(.2,1.,cs/2.2));
  vec3 flutter=fl*vec3(cos(ph),.35*sin(ph*1.7),sin(ph*.83+1.3));
  // pointer: pushes air near the cursor and drags it along the swipe
  vec3 push=vec3(0.);float d=a_prop.w;
  vec2 ndc=vec2(p.x/(d*TANH*u_asp),(p.y-CAM_Y)/(d*TANH)-.38);
  if(u_mouse.z>.5){vec2 dl=(ndc-u_mouse.xy)*vec2(u_asp,1.);float r=u_mouse.w;float fo=exp(-dot(dl,dl)/(r*r));
   vec2 mv=u_mvel*vec2(u_asp,1.)*d*TANH;vec2 rad=normalize(dl+1e-4);
   push=fo*vec3(mv*4.+rad*3.,0.)+fo*vec3(-dl.y,dl.x,0.)*4.;}
  if(u_blast.x<2.){float k=exp(-u_blast.x*1.6)*u_blast.y;push+=vec3(k*14.*(.5+.5*sin(p.y*.4)),k*3.,-k*2.);}
  vec3 rel=v-w;float sp=length(rel);
  // semi-implicit quadratic drag keeps it stable in gusts
  v=(v+dt*(vec3(0.,-9.81,0.)+flutter+push+c*sp*w))/(1.+dt*c*sp);
  p+=v*dt;
  if(p.y<=ground){p.y=ground;rest=u_kind==1.?.12+seed*.2:1.5+seed*14.;v=vec3(0.);}
  float lim=a_prop.w*TANH*u_asp*1.4+3.;
  if(p.x>lim)p.x-=2.*lim;if(p.x<-lim)p.x+=2.*lim;
  if(p.y>topY+6.)respawn=true;
 }
 if(rest<0.&&p.y<-5.)respawn=true;
 if(respawn){float lim=a_prop.w*TANH*u_asp*1.4+3.;
  p.x=(hs(vec3(id,u_frame,1.7))*2.-1.)*lim;p.z=-a_prop.w+(hs(vec3(id,u_frame,2.9))-.5)*.4;
  p.y=topY-.2*hs(vec3(id,u_frame,4.1))*6.;v=vec3(0.,-cs*.6,0.);rest=-1.;}
 o_pos=vec4(p,rest);o_vel=vec4(v,0.);gl_Position=vec4(0.);}`.replace(/CAM_Y/g,CAM_Y.toFixed(2)).replace(/TANH/g,TANH.toFixed(5));
const UPD_FS=`out vec4 o;void main(){o=vec4(0.);}`;

const SNOW_VS=`
layout(location=0) in vec4 a_pos;layout(location=1) in vec4 a_vel;layout(location=2) in vec4 a_prop;
uniform float u_kind,u_asp,u_H,u_time,u_dens,u_maxpt;uniform vec3 u_cam;
out float v_a;out float v_soft;out float v_rot;out float v_sz;out float v_glit;out float v_tone;
void main(){
 vec3 p=a_pos.xyz;float d=-p.z;float rank=fract(a_prop.z*.6180339);
 vec2 ndc=vec2((p.x-u_cam.x)/(d*TANH*u_asp),(p.y-CAM_Y)/(d*TANH)-.38);
 float foc=u_H/(2.*TANH);float px=a_prop.x*foc/d;
 float coc=clamp(abs(d-9.)/d*1.0,0.,1.);          // circle of confusion: blur grows away from focus
 float size=px*(1.+coc*2.2);
 float vis=step(rank,u_dens);
 float rest=a_pos.w>=0.?1.:0.;
 float fade=rest>.5?smoothstep(0.,1.,a_pos.w):1.;
 float sz=max(size,1.6);
 v_a=vis*fade*min(1.,(px*px)/(sz*sz)*1.6+.12)*(1.-coc*.55)*(1.-smoothstep(28.,42.,d)*.5);
 v_soft=coc;v_rot=a_prop.z*3.7+u_time*(.3+.6*fract(a_prop.z*7.3))*(rest>.5?0.:1.);v_sz=sz;
 v_glit=rest>.5?.5+.5*sin(u_time*7.+a_prop.z*40.):0.;
 v_tone=fract(a_prop.z*3.77);
 if(u_kind==1.){ // rain: a streak that leans with the wind, then a brief splash
  if(rest>.5){sz=max(px*2.5,2.5);v_a=vis*.3;v_glit=1.;}else{sz=max(px*11.,8.);v_a=vis*.5*(1.-smoothstep(8.,42.,d)*.65);v_glit=0.;}
  v_rot=clamp(a_vel.x/max(-a_vel.y,1.),-.8,.8);v_sz=min(sz,u_maxpt);}
 if(u_kind==2.){sz=max(px*1.9*(1.+coc*.8),2.);v_sz=sz;v_a=vis*fade*(1.-coc*.45);v_glit=0.;} // petals
 gl_Position=vec4(ndc,0.,1.);gl_PointSize=min(sz,u_maxpt);}`.replace(/CAM_Y/g,CAM_Y.toFixed(2)).replace(/TANH/g,TANH.toFixed(5));
const SNOW_FS=`in float v_a;in float v_soft;in float v_rot;in float v_sz;in float v_glit;in float v_tone;uniform float u_kind;out vec4 o;
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
void main(){
 if(v_a<.003)discard;
 vec2 p=gl_PointCoord*2.-1.;
 if(u_kind==1.){float k=v_glit>.5?exp(-dot(p,p)*4.):smoothstep(max(.03,1.6/v_sz),0.,abs(p.x-v_rot*p.y))*smoothstep(1.,.2,abs(p.y));k*=v_a;o=vec4(vec3(.72,.82,.95)*k,k);return;}
 if(u_kind==2.){float c0=cos(v_rot),s0=sin(v_rot);p=mat2(c0,-s0,s0,c0)*p;p.y*=1.35+.5*v_tone;float q=length(p)-.12*smoothstep(.35,0.,abs(p.y))*step(0.,p.x);
  float k=smoothstep(.8,.8-.25-v_soft*.4,q)*v_a;vec3 c=mix(vec3(1.,.52,.72),vec3(1.,.8,.86),v_tone);c=mix(c,vec3(1.,.72,.25),step(.86,v_tone));o=vec4(c*(.82+.25*p.x)*k,k);return;}float r=length(p);if(r>1.)discard;
 float cs=cos(v_rot),sn=sin(v_rot);p=mat2(cs,-sn,sn,cs)*p;
 float a=atan(p.y,p.x);a=abs(mod(a+.5236,1.0472)-.5236);vec2 q=r*vec2(cos(a),sin(a));
 float d=seg(q,vec2(0.),vec2(.88,0.));
 d=min(d,seg(q,vec2(.34,0.),vec2(.34,0.)+.3*vec2(.5,.866)));
 d=min(d,seg(q,vec2(.58,0.),vec2(.58,0.)+.24*vec2(.5,.866)));
 d=min(d,seg(q,vec2(.8,0.),vec2(.8,0.)+.12*vec2(.5,.866)));
 float detail=smoothstep(7.,16.,v_sz)*(1.-v_soft);
 float w=mix(.2,.055,detail)+v_soft*.12;
 float crystal=smoothstep(w,w*.35,d);
 float blob=exp(-r*r*mix(5.,2.2,v_soft));
 float shape=mix(blob,max(crystal,blob*.35),detail);
 float edge=smoothstep(1.,.8,r);
 float i=shape*edge*v_a;
 vec3 col=vec3(.93,.97,1.)+vec3(.0,.03,.1)*(1.-i)+v_glit*vec3(.3,.3,.35);
 o=vec4(col*i*(1.+v_glit*2.),i);}`.replace(/CAM_Y/g,CAM_Y.toFixed(2)).replace(/TANH/g,TANH.toFixed(5));
