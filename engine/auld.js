/* Auld Lang Syne (traditional Scottish air), arranged here for the piano. Same note format as tunes.js. */
{const AZ='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',z=(v,n)=>{let s='';while(n--){s=AZ[v&63]+s;v>>=6;}return s;};
  // pitch and length in beats, in F. It opens with one upbeat, then sixteen bars of four
  const verse=[[60,1],[65,1.5],[65,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]];
  const chorus=[[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[74,1],[72,1.5],[69,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]];
  const F=[41,53,57,60],C=[36,52,55,58],B=[34,53,58,62],D=[38,53,57,62],bars=[[F,F],[C,C],[F,F],[B,B],[F,F],[C,C],[D,C],[F,F]];
  const make=(bpm,up,flow)=>{const beat=60/bpm,end=65,N=[];let T=0;
    const at=x=>{const late=Math.max(0,x-(end-5));return .05+beat*(x+late*late*.05+.04*Math.sin(x*.39));},put=(x,d,p,v)=>N.push([at(x),at(x+d)-at(x)+.05,p,v*(1+.06*Math.sin(x*1.7))]);
    [...verse,...chorus].forEach(([p,d],i)=>{const on=(T-1)%4===0,sung=i>=verse.length;put(T,d,p+up,(on?.76:.68)+(sung?.05:0));if(sung&&!flow&&d>=1)put(T,d,p+up-12+(up?0:24),.36);T+=d;});
    for(let b=0;b<16;b++)bars[b%8].forEach((c,h)=>{const x=1+b*4+h*2,last=b===15;
      if(last&&h)return;put(x,last?6:2,c[0],.52);
      if(flow)[1,2,3,2].slice(0,last?3:4).forEach((k,j)=>put(x+(j?j*.5:.02),last?5:2-j*.5,c[k]+(j===0?0:0),.34));   // a rippling left hand
      else [1,2,3].forEach((k,j)=>put(x+(last?.1*j:1),last?5:1,c[k],.36));});
    if(flow)[[65,72],[66,77],[67,81]].forEach(([x,p])=>put(x-1.5,5,p,.34));
    return N.sort((a,b)=>a[0]-b[0]).map(([s,d,p,v])=>z(Math.round(s*100),3)+z(Math.round(Math.min(d,8)*100),2)+AZ[p-28]+AZ[Math.max(1,Math.min(63,Math.round(v*63)))]).join('');};
  TUNES.auld=make(88,0,false);TUNES.syne=make(74,12,true);TUNES.glow=make(60,12,true);
  // the Skye Boat Song (traditional air), in G, three to the bar, played twice: plainly, then with the tune in octaves
  const S=[[62,1.5],[64,.5],[62,1],[67,2],[67,1],[69,1.5],[71,.5],[69,1],[74,3],[71,1.5],[69,.5],[71,1],[64,2],[64,1],[62,6]],G=[43,50,59],Am=[45,52,60],Dm=[38,50,57],Em=[40,52,59],Cm=[36,48,55],row=[G,G,Am,Dm,Em,Cm,G,Dm,G,G,Am,Dm,Em,Cm,G,G];
  const N=[],q=.5,end=96,at=x=>{const late=Math.max(0,x-(end-9));return .05+q*(x+late*late*.035+.05*Math.sin(x*.26));},put=(x,d,p,v)=>N.push([at(x),at(x+d)-at(x)+.06,p,v*(1+.05*Math.sin(x*1.3))]);
  for(let r=0,T=0;r<4;r++)S.forEach(([p,d])=>{put(T,d,p+(r>1?12:0),(d>=2?.72:.66)+(r>1?-.03:0));if(r>1&&d>=2)put(T,d,p,.34);T+=d;});
  for(let k=0;k<32;k++){const c=row[k%16],last=k===31;put(k*3,3,c[0],.5);put(k*3+1,last?5:2,c[1],.33);put(k*3+2,last?4:1,c[2],.33);}
  // two more traditional airs, four beats to the bar: Sakura Sakura from Japan, and Mo Li Hua (Jasmine Flower) from China
  const air=(tune,chords,o)=>{const N=[],q=60/o.bpm,end=chords.length*4*o.times,at=x=>{const late=Math.max(0,x-(end-6));return .05+q*(x+late*late*.05+.04*Math.sin(x*.39));},put=(x,d,p,v)=>N.push([at(x),at(x+d)-at(x)+.06,p,v*(1+.05*Math.sin(x*1.7))]);let T=0;
    for(let r=0;r<o.times;r++)tune.forEach(([p,d])=>{put(T,d,p+(r?12:0),(T%4===0?.72:.65)-(r?.03:0));if(r&&d>=2)put(T,d,p,.33);T+=d;});
    for(let r=0;r<o.times;r++)chords.forEach((c,b)=>{const x=(r*chords.length+b)*4,last=x+4>=end;c.forEach((p,j)=>put(x+(last?j*.12:o.step*j),last?6:4-o.step*j,p,j?.32:.48));});
    return N.sort((a,b)=>a[0]-b[0]).map(([s,d,p,v])=>z(Math.round(s*100),3)+z(Math.round(Math.min(d,8)*100),2)+AZ[p-28]+AZ[Math.round(v*63)]).join('');};
  const sa=[[69,1],[69,1],[71,2]],sb=[[69,1],[71,1],[72,1],[71,1],[69,1],[71,.5],[69,.5],[65,2]],sc=[[64,1],[60,1],[64,1],[65,1],[64,1],[64,.5],[60,.5],[59,2]],
    a=[45,52,57],f=[41,48,53],e=[40,47,52];
  TUNES.sakura=air([...sa,...sa,...sb,...sc,...sb,...sc,...sa,...sa,[64,1],[65,1],[71,.5],[69,.5],[65,1],[64,4]],[a,e,a,f,a,e,a,f,a,e,a,e,f,[40,47,52,59]],{bpm:66,times:2,step:1});
  const ja=[[64,1],[64,.5],[67,.5],[69,.5],[72,.5],[72,.5],[69,.5],[67,1],[67,.5],[69,.5],[67,2]],C5=[36,48,55,60],Am5=[45,52,57,60],G5=[43,50,55,59],F5=[41,48,53,57];
  TUNES.jasmine=air([...ja,...ja,[67,1],[67,1],[67,1],[64,.5],[67,.5],[69,1],[69,1],[67,2],[64,1],[62,.5],[64,.5],[67,1],[64,.5],[62,.5],[60,1],[60,.5],[62,.5],[60,2],[64,.5],[62,.5],[60,.5],[64,.5],[62,1.5],[64,.5],[67,1],[69,.5],[72,.5],[67,2],[62,1],[64,.5],[67,.5],[62,.5],[64,.5],[60,.5],[57,.5],[55,2],[57,1],[60,1],[62,1.5],[64,.5],[60,.5],[62,.5],[60,.5],[57,.5],[55,4]],[C5,C5,C5,C5,C5,F5,C5,Am5,G5,C5,G5,Am5,F5,C5],{bpm:80,times:2,step:.75});
  // a quiet tune of our own for the Sri Lankan scene, on five notes
  const F4=[41,48,53,57],D4=[38,45,50,53],Bb=[34,41,46,50],C4=[36,43,48,52];
  TUNES.lanka=air([[69,1.5],[67,.5],[65,2],[67,1],[69,1],[72,2],[74,1.5],[72,.5],[69,2],[67,3],[65,1],[69,1],[72,1],[74,2],[72,1.5],[69,.5],[67,2],[65,1],[67,1],[69,1],[67,1],[65,4]],[F4,D4,Bb,C4,D4,C4,Bb,F4],{bpm:54,times:2,step:.75});
  TUNES.skye=N.sort((a,b)=>a[0]-b[0]).map(([s,d,p,v])=>z(Math.round(s*100),3)+z(Math.round(Math.min(d,8)*100),2)+AZ[p-28]+AZ[Math.round(v*63)]).join('');}
