
/* ---------- sound: everything is made here with Web Audio, so there is nothing to download or license ----------
   A scene opts in with THEME.sound (a name in BEDS). A character opts in with snd (a name in TAPS).
   Browsers only allow sound after a tap, so the bed starts on the first one. */
const SND=(()=>{
  let ac=null,out=null,bed=null,noise=null,muted=false,button=null;
  try{muted=localStorage.getItem('muted')==='1';}catch(e){}
  const node=(type,props,to)=>{const n=ac['create'+type]();for(const k in props){if(n[k] instanceof AudioParam)n[k].value=props[k];else n[k]=props[k];}if(to)n.connect(to);return n;};
  /* a gain that rises to v over a seconds, then dies away over d */
  const env=(to,t,v,a,d)=>{const g=node('Gain',{gain:0},to);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);return g;};
  const tone=(to,t,type,f,v,a,d,bend)=>{const o=node('Oscillator',{type},env(to,t,v,a,d));o.frequency.setValueAtTime(f,t);if(bend)o.frequency.exponentialRampToValueAtTime(bend,t+a+d*.8);o.start(t);o.stop(t+a+d+.05);return o;};
  const hiss=(to,t,type,f,q,v,a,d,bend)=>{const b=node('BiquadFilter',{type,frequency:f,Q:q},env(to,t,v,a,d));b.frequency.setValueAtTime(f,t);if(bend)b.frequency.exponentialRampToValueAtTime(bend,t+a+d*.8);
    const s=node('BufferSource',{buffer:noise,loop:true},b);s.start(t,Math.random()*2);s.stop(t+a+d+.05);};
  /* endless noise through a filter whose pitch drifts slowly: wind, or steady rain */
  const drone=(to,t,type,f,q,v,rate,depth)=>{const g=node('Gain',{gain:v},to),b=node('BiquadFilter',{type,frequency:f,Q:q},g),s=node('BufferSource',{buffer:noise,loop:true},b),l=node('Oscillator',{frequency:rate}),lg=node('Gain',{gain:f*depth},b.frequency);
    l.connect(lg);s.start(t);l.start(t);return [s,l];};
  const owl=(to,t)=>[[0,.35],[.75,.16],[1,.16],[1.25,.6]].forEach(([s,d])=>{tone(to,t+s,'sine',392,.16,.06,d,365);hiss(to,t+s,'bandpass',400,4,.05,.06,d);});
  /* a voice of sorts: a buzz sliding from pitch f0 to f1, through a mouth moving from v0 to v1 */
  const voice=(to,t,f0,f1,v0,v1,v,d)=>{const f=node('BiquadFilter',{type:'bandpass',Q:3},to);f.frequency.setValueAtTime(v0,t);f.frequency.linearRampToValueAtTime(v1,t+d);const g=node('Gain',{gain:0},f);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.05,d*.3));g.gain.linearRampToValueAtTime(v*.7,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);
    const o=node('Oscillator',{type:'sawtooth'},g);o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+d);o.start(t);o.stop(t+d+.02);};
  const soft=(to,v)=>node('Gain',{gain:v},to);

  /* a singing bowl. Real ones are never quite round, so each overtone is two close notes of unequal strength that slowly beat */
  const bowl=(o,t,f,v,d)=>{[[1,1,1,.7],[2.74,.5,.62,1.3],[5.12,.17,.36,2.1],[8.05,.05,.2,3.2],[11.4,.018,.1,4]].forEach(([k,a,l,b])=>{tone(o,t,'sine',f*k,v*a*.62,.025,d*l);tone(o,t,'sine',f*k+b,v*a*.38,.04,d*l*.92);});hiss(o,t,'lowpass',500,.7,v*.35,.006,.07);};

  const TAPS={
    bowl(o,t){bowl(o,t,248,.6,6);},
    mmmf(o,t){voice(o,t,170,150,380,300,1.1,.28);voice(o,t+.36,190,120,420,260,1.1,.42);},
    snort(o,t){hiss(o,t,'bandpass',700,1.2,.9,.03,.22,350);hiss(o,t+.3,'bandpass',600,1.2,.6,.03,.3,300);},
    squeak(o,t){[[0,620,760],[.13,760,700],[.26,680,900]].forEach(([s,a,b])=>voice(o,t+s,a,b,1500,2100,.9,.11));},
    heckle(o,t){[[0,330,420],[.17,420,390],[.34,400,300]].forEach(([s,a,b])=>voice(o,t+s,a,b,1100,1700,1,.15));},
    hoho(o,t){[0,.27,.54].forEach((s,i)=>{hiss(o,t+s,'bandpass',900,1,.18,.02,.08);voice(o,t+s+.03,150-i*8,118-i*8,620,420,1.5,.21);});},
    sigh(o,t){hiss(o,t,'bandpass',1300,.9,.5,.18,.9,420);voice(o,t+.12,250,150,750,400,.35,.8);},
    grunt(o,t){voice(o,t,115,85,520,330,1.6,.22);voice(o,t+.3,105,70,480,280,1.6,.34);},
    meow(o,t){voice(o,t,480,700,900,1900,.7,.28);voice(o,t+.26,700,420,1900,800,.7,.5);},
    quack(o,t){[0,.2].forEach(s=>voice(o,t+s,300,215,1500,1050,1.5,.14));},
    rustle(o,t){for(let i=0;i<6;i++)hiss(o,t+i*.05+Math.random()*.03,'highpass',3000+Math.random()*2500,.7,.25,.004,.05);},
    chirp(o,t){[0,.11,.22,.42,.53].forEach((s,i)=>tone(o,t+s,'sine',i%2?3300:2700,.18,.01,.07,i%2?2600:3500));},
    pat(o,t){[[0,76],[.13,83]].forEach(([s,m])=>marimba(o,t+s,m,.3));},
    pour(o,t){for(let i=0;i<8;i++)tone(o,t+i*.05,'sine',500+i*45,.12,.005,.05,650+i*60);},
    squawk(o,t){[0,.14].forEach((s,i)=>{const b=node('BiquadFilter',{type:'bandpass',frequency:1500,Q:2.5},o);tone(b,t+s,'sawtooth',i?430:520,.9,.015,.11,i?620:380);});},
    woof(o,t){[0,.24].forEach(s=>{const b=node('BiquadFilter',{type:'lowpass',frequency:900,Q:2},o);tone(b,t+s,'sawtooth',250,.55,.012,.16,110);hiss(o,t+s,'bandpass',600,1,.35,.008,.09);});},
    crow(o,t){const b=node('BiquadFilter',{type:'bandpass',frequency:1500,Q:1.4},o);[[0,520,.09,560],[.15,520,.09,560],[.31,760,.2,820],[.56,960,.6,430]].forEach(([s,f,d,to])=>tone(b,t+s,'sawtooth',f,.7,.02,d,to));},
    bubble(o,t){for(let i=0;i<7;i++){const f=260+Math.random()*320;tone(o,t+i*.075+Math.random()*.03,'sine',f,.4,.008,.08,f*1.9);}},
    splash(o,t){hiss(o,t,'bandpass',2400,.7,.55,.008,.32,700);for(let i=0;i<5;i++){const f=700+Math.random()*900;tone(o,t+.08+i*.06,'sine',f,.16,.004,.06,f*1.6);}},
    knock(o,t){[0,.15].forEach(s=>{tone(o,t+s,'triangle',420,.7,.002,.07,300);hiss(o,t+s,'bandpass',1100,3,.5,.002,.04);});},
    om(o,t){const f=node('BiquadFilter',{type:'lowpass',frequency:750,Q:1.5},o),g=node('Gain',{gain:0},f);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.34,t+.35);g.gain.setValueAtTime(.34,t+1.2);g.gain.linearRampToValueAtTime(0,t+2.2);f.frequency.setValueAtTime(850,t);f.frequency.linearRampToValueAtTime(330,t+1.6);
      [-6,0,7].forEach(c=>{const s=node('Oscillator',{type:'sawtooth',frequency:138,detune:c},g);s.start(t);s.stop(t+2.3);});},
    purr(o,t){const g=node('Gain',{gain:0},o),a=node('Gain',{gain:.5},g),b=node('BiquadFilter',{type:'bandpass',frequency:380,Q:.8},a),s=node('BufferSource',{buffer:noise,loop:true},b),l=node('Oscillator',{type:'triangle',frequency:23}),d=node('Gain',{gain:.5},a.gain);l.connect(d);
      g.gain.setValueAtTime(0,t);[[.25,1.6],[.8,1.6],[1,.5],[1.3,1.3],[1.9,1.3],[2.2,0]].forEach(([s,v])=>g.gain.linearRampToValueAtTime(v,t+s));s.start(t);l.start(t);s.stop(t+2.3);l.stop(t+2.3);},
    /* New Year: fireworks a good way off, the bells of Westminster, a bus and a sparkler */
    boom(o,t){t+=.12;const p=.85+Math.random()*.35;tone(o,t,'sine',82*p,.75,.006,.6,36*p);hiss(o,t,'lowpass',420*p,.5,.7,.006,.85,90);},
    boomLow(o,t){t+=.18;tone(o,t,'sine',62,.8,.01,.9,30);hiss(o,t,'lowpass',260,.5,.7,.01,1.3,70);},
    crackle(o,t){for(let i=0;i<16;i++)hiss(o,t+.1+Math.random()*1,'bandpass',2200+Math.random()*1800,1,.12+Math.random()*.2,.001,.03);},
    bigben(o,t){const bell=(s,f,v,d)=>[[.5,.5,1.2],[1,.7,1],[1.19,.4,.8],[1.5,.2,.6],[2,.45,.6],[3,.12,.3]].forEach(([k,a,l])=>tone(o,t+s,'sine',f*k,v*a,.008,d*l));[415.3,370,329.6,246.9].forEach((f,i)=>bell(i*.55,f,.2,1.6));bell(2.7,164.8,.42,3);},
    horn(o,t){[0,.2].forEach((s,i)=>{const b=node('BiquadFilter',{type:'lowpass',frequency:1100,Q:.7},o);[311,392].forEach(f=>tone(b,t+s,'triangle',f,.4,.02,i?.35:.12));});},
    moo(o,t){const f=node('BiquadFilter',{type:'lowpass',frequency:900,Q:.5},o);voice(f,t,118,142,260,480,1.7,.3);voice(f,t+.27,142,100,480,330,1.7,1);},
    moolet(o,t){const f=node('BiquadFilter',{type:'lowpass',frequency:1300,Q:.5},o);voice(f,t,215,262,380,720,1.3,.18);voice(f,t+.16,262,196,720,450,1.3,.5);},
    bonsho(o,t){bowl(o,t,104,.75,6);tone(o,t,'sine',52,.35,.02,2.4);},
    baa(o,t){[0,1,2,3,4].forEach(k=>voice(o,t+k*.13,k%2?330:365,k%2?345:330,900,1300,.8-.1*k,.15));},
    roar(o,t){const f=node('BiquadFilter',{type:'lowpass',frequency:700,Q:.5},o);voice(f,t,85,120,300,600,1.4,.35);voice(f,t+.33,120,70,600,280,1.4,.75);hiss(o,t+.05,'lowpass',500,.6,.3,.15,.8,150);},
    release(o,t){hiss(o,t,'bandpass',420,.7,.5,.12,.6,700);bowl(o,t+.1,372,.22,3);},
    fizz(o,t){for(let i=0;i<26;i++)hiss(o,t+i*.035+Math.random()*.03,'bandpass',3200+Math.random()*2600,1.2,.16+.14*Math.random(),.002,.035);},
    card(o,t){hiss(o,t,'bandpass',2600,.6,.3,.03,.14,4200);hiss(o,t+.13,'bandpass',3600,.7,.2,.01,.09,2200);}};   // an envelope

  const LEVEL=.8;   // every scene's background
  const LOUD={squawk:1.5,splash:1.8,mmmf:.8,snort:2,squeak:1,heckle:1,hoho:.75,sigh:1,grunt:.75,meow:1,quack:.9,rustle:1.8,chirp:1.3,pour:1.4,om:.5,bowl:.55,knock:.6,boom:.3,boomLow:.32,crackle:.35,bigben:.4,horn:.4,fizz:.7,moo:.4,moolet:.42,release:.5,bonsho:.3,baa:.45,roar:.5};   // evens the taps out

  const hz=m=>440*2**((m-69)/12);
  const drops=(o,t,len,n,lo,hi,v)=>{for(let k=0;k<n;k++){const f=lo+Math.random()*(hi-lo);tone(o,t+Math.random()*len,'sine',f,v*(.4+Math.random()),.007,.04+Math.random()*.05,f*(1.3+Math.random()*.5));}};

  /* ---- instruments ---- */
  const marimba=(o,t,m,v)=>{tone(o,t,'sine',hz(m),v,.003,.75);tone(o,t,'sine',hz(m)*3.93,v*.22,.002,.13);tone(o,t,'sine',hz(m)*9.2,v*.05,.001,.05);};
  const keys=(o,t,m,v,d)=>{const f=hz(m),a=env(o,t,v,.006,Math.max(.5,d*1.5)),c=node('Oscillator',{frequency:f},a),x=node('Gain',{gain:0},c.frequency),w=node('Oscillator',{frequency:f},x);   // a mellow electric piano
    x.gain.setValueAtTime(f*1.5,t);x.gain.exponentialRampToValueAtTime(f*.2,t+.5);[c,w].forEach(n=>{n.start(t);n.stop(t+Math.max(.5,d*1.5)+.05);});};
  /* ---- a real grand piano: ten recorded notes, each stretched a little to cover its neighbours ----
     Salamander Grand Piano by Alexander Holm, CC BY 3.0. The pieces are in tunes.js. */
  let grand=null;
  const unpack=set=>Promise.all(Object.entries(set).map(async([k,b])=>[+k,await new Promise((ok,no)=>ac.decodeAudioData(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,ok,no))]));
  const tuneUp=()=>grand=grand||unpack(PIANO).then(l=>grand.notes=l);
  /* real cats, five of them, never quite the same twice */
  let cats=null;
  const callCats=()=>cats=cats||unpack(CATS).then(l=>cats.voices=l.map(x=>x[1]));
  [0,1,2,3,4].forEach(n=>{TAPS['cat'+n]=o=>callCats().then(v=>{const s=node('BufferSource',{buffer:v[n]},o);s.playbackRate.value=.96+Math.random()*.08;s.start();}).catch(()=>{});LOUD['cat'+n]=[.6,.48,.6,.7,.6][n];});
  const press=(o,t,m,v,d)=>{const [k,buffer]=grand.notes.reduce((a,b)=>Math.abs(b[0]-m)<Math.abs(a[0]-m)?b:a),g=node('Gain',{gain:v*v},o),s=node('BufferSource',{buffer},g);
    s.playbackRate.value=2**((m-k)/12);g.gain.setValueAtTime(v*v,t+d);g.gain.setTargetAtTime(0,t+d,.09);s.start(t);s.stop(t+d+.5);};   // letting go drops the damper
  const DIGIT='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',num=(s,i,n)=>{let v=0;while(n--)v=v*64+DIGIT.indexOf(s[i++]);return v;};

  const BEAT=Math.PI/6.2;   // the penguins bob once per beat (their rate is 6.2)
  const TUNE=[76,0,72,0,69,0,72,74, 0,76,0,72,74,0,0,0, 77,0,76,74,72,0,69,0, 0,71,0,74,71,0,0,0, 76,0,79,0,76,74,72,0, 0,74,72,0,69,0,0,0, 77,76,0,72,0,74,76,0, 71,0,68,0,64,0,0,0];
  const STABS=[[57,60,64],[57,60,64],[57,60,65],[59,62,67],[57,60,64],[57,60,64],[57,60,65],[56,59,64]],ROOTS=[45,45,41,43,45,45,41,40];
  /* Each bed gives: play(bus,t,i), which plays step i and returns its length, and perhaps hold(bus,t), sounds that run until the scene changes. */
  const wind=v=>(o,t)=>[...drone(o,t,'bandpass',360,.6,v,.07,.4),...drone(o,t,'bandpass',620,1.1,v*.35,.11,.35)];
  /* a piece, played a second at a time, with the weather behind it and a pause before it starts again */
  const piece=(name,v,hold,extra)=>{let desk,at,from;const S=TUNES[name];return {
    hold(o,t){desk=node('BiquadFilter',{type:'lowpass',frequency:5200,Q:.3},node('Gain',{gain:v},o));at=0;from=null;tuneUp().catch(()=>{});return hold?hold(o,t):[];},
    play(o,t,i){if(extra)extra(o,t,1,i);if(!grand.notes)return 1/4;if(from===null)from=t;
      for(;at<S.length;at+=7){const a=from+num(S,at,3)/100;if(a>=t+1)return 1;press(desk,Math.max(t,a),num(S,at+5,1)+28,num(S,at+6,1)/63,num(S,at+3,2)/100);}
      at=0;from=null;return 6;}};};
  const BEDS={
    disco:{gain:.5,align:()=>(Math.ceil(tAcc/BEAT)-tAcc/BEAT)*BEAT,
      play(o,t,i){const bar=(i>>2)%8,b=i&3,h=BEAT/2;
        tone(o,t,'sine',150,.75,.003,.2,48);hiss(o,t,'lowpass',2500,.7,.16,.001,.02);if(b&1)hiss(o,t,'bandpass',1700,.9,.42,.002,.13);
        hiss(o,t+h,'highpass',7500,.7,.17,.002,.09);[.5,1.5].forEach(k=>hiss(o,t+h*k,'highpass',9000,.7,.05,.001,.03));
        const low=node('BiquadFilter',{type:'lowpass',frequency:700,Q:3},o);tone(low,t,'sawtooth',hz(ROOTS[bar]),.34,.006,h*.8);tone(low,t+h,'sawtooth',hz(ROOTS[bar]+12),.3,.006,h*.6);
        STABS[bar].forEach(m=>keys(o,t+h,m,.1,.12));if(i%64>=8)[0,1].forEach(k=>{const m=TUNE[(i%32)*2+k];if(m)marimba(o,t+k*h,m,.34);});return BEAT;}},
    tiptoe:piece('tiptoe',.74,wind(.06)),parade:piece('parade',.74,wind(.045)),town:piece('town',.74,wind(.05)),alps:piece('alps',.8,wind(.07)),
    market:piece('market',.95,wind(.045)),union:piece('union',.8,wind(.055)),grump:piece('grump',.75,wind(.06)),
    garden:piece('garden',.95,null,(o,t,d)=>{for(let k=0;k<2;k++)[0,.035,.07].forEach(x=>tone(o,t+k*.4+x,'sine',4300,.008,.006,.02));}),   // crickets
    spa:piece('spa',1.05,wind(.03),(o,t,d)=>drops(o,t,d,9,180,600,.05)),
    nap:piece('nap',.66,(o,t)=>{callCats().catch(()=>{});return wind(.045)(o,t);},(o,t,d,i)=>{if(i%16===12)TAPS.purr(soft(o,.2),t);}),
    wood:piece('wood',.98,wind(.075),(o,t,d,i)=>{if(i%45===40)owl(o,t);}),
    rain:piece('rain',.8,(o,t)=>[...drone(o,t,'bandpass',2900,.4,.085,.07,.18),...drone(o,t,'bandpass',1100,.5,.05,.05,.25),...wind(.075)(o,t)],(o,t,d)=>drops(o,t,d,7,1100,3200,.035)),
    /* New Year, both Auld Lang Syne (auld.js): the second with a sparkler quietly fizzing */
    auld:piece('auld',.95,wind(.03)),syne:piece('syne',1,null,(o,t,d)=>{for(let k=0;k<Math.round(d*14);k++)hiss(o,t+Math.random()*d,'bandpass',3500+Math.random()*2500,1.2,.012+Math.random()*.022,.002,.03);}),
    skye:piece('skye',.95,wind(.035),(o,t,d)=>{for(let k=0;k<3;k++)if(Math.random()<.6)hiss(o,t+Math.random()*d,'bandpass',900+Math.random()*1500,1.5,.02+Math.random()*.03,.002,.04);}),   // a crackling fire
    sakura:piece('sakura',1,wind(.025)),jasmine:piece('jasmine',.98,null),
    lanka:piece('lanka',1,wind(.02)),
    glow:piece('glow',1,wind(.03)),
    /* zen: nothing but bowls, struck slowly and left to ring */
    bowls:{gain:.6,play(o,t,i){const [f,v,wait]=[[186,.42,9],[279,.26,7.5],[186,.34,10],[221,.36,9],[331,.2,6.5],[166,.42,11]][i%6];bowl(o,t+.05,f,v,13);return wait+Math.random()*1.5;}}};

  function build(ctx){ac=ctx;out=node('DynamicsCompressor',{threshold:-14,ratio:6,attack:.004,release:.2},node('Gain',{gain:1.1},ac.destination));
    const len=ac.sampleRate*.9|0,ir=ac.createBuffer(1,len,ac.sampleRate),e=ir.getChannelData(0);let y=0;for(let i=0;i<len;i++){y+=(Math.random()*2-1-y)*.35;e[i]=y*Math.exp(-5.5*i/len);}   // the echo of a small room
    const dry=out;out=node('Gain',{gain:1},dry);out.connect(node('Convolver',{buffer:ir},node('Gain',{gain:.22},dry)));
    noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  function stop(){if(!bed)return;const b=bed;bed=null;clearInterval(b.timer);b.bus.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>{b.held.forEach(n=>n.stop());b.bus.disconnect();},900);}
  function start(){stop();const B=BEDS[THEME&&THEME.sound];if(!B||!ac||muted)return;
    const t=ac.currentTime+.05,bus=node('Gain',{gain:0},out);bus.gain.linearRampToValueAtTime(0,t);bus.gain.linearRampToValueAtTime(B.gain||LEVEL,t+.5);
    const me=bed={bus,held:B.hold?B.hold(bus,t):[],i:0,next:t+(B.align?B.align():0)};
    const more=()=>{if(ac.state!=='running')return;if(me.next<ac.currentTime)me.next=ac.currentTime+.05;while(me.next<ac.currentTime+1)me.next+=B.play(bus,me.next,me.i++);};
    more();me.timer=setInterval(more,250);}
  const on=()=>!!ac&&ac.state==='running'&&!muted;
  const show=()=>{if(!button)return;button.hidden=!(THEME&&THEME.sound);const y=on();button.setAttribute('aria-pressed',y);button.setAttribute('aria-label',y?'Turn sound off':'Turn sound on');button.classList.toggle('off',!y);};
  function wake(){if(muted||!THEME||!THEME.sound)return;
    try{if(!ac){if(navigator.audioSession)navigator.audioSession.type='ambient';   // plays along with the listener's own music, and stays quiet when the phone is on silent
      build(new (window.AudioContext||window.webkitAudioContext)());ac.onstatechange=()=>{if(on()&&!bed)start();show();if(on()&&early){const [n,at]=early;early=null;if(Date.now()-at<1500)hit(n);}};}
      if(ac.state!=='running')ac.resume().catch(()=>{});else if(!bed)start();}catch(e){ac=null;}
    show();}
  let early=null;   // a tap that also woke the sound up: its noise follows as soon as it can
  const hit=name=>{if(!TAPS[name]||!THEME.sound||muted||!ac)return;if(!on()){early=[name,Date.now()];return;}const g=node('Gain',{gain:LOUD[name]||.8},out);TAPS[name](g,ac.currentTime+.01);setTimeout(()=>g.disconnect(),6500);};
  function toggle(){if(on()){muted=true;stop();}else{muted=false;wake();}try{localStorage.setItem('muted',muted?'1':'0');}catch(e){}show();}
  ['pointerup','click','keydown'].forEach(n=>addEventListener(n,e=>{if(!button||!button.contains(e.target))wake();},true));
  document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(!muted)ac.resume().catch(()=>{});});
  return {
    init(){button=document.createElement('button');button.id='sound';button.type='button';
      button.innerHTML='<svg width="22" height="20" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7.5v5h3.5L10 16.5v-13L5.5 7.5z" fill="currentColor"/><path class="w" d="M13.5 7a4.5 4.5 0 0 1 0 6M16.5 4a8.5 8.5 0 0 1 0 12"/><path class="x" d="m14 7.5 5 5m0-5-5 5"/></svg>';
      button.onclick=toggle;document.getElementById('bar').append(button);show();},
    scene(){if(ac){stop();if(on())start();}show();},hit,on,
    /* for checking by machine: renders a bed, or one tap sound, without a loudspeaker */
    async render(name,secs){const real=[ac,out,noise];build(new OfflineAudioContext(1,secs*44100,44100));await tuneUp();await callCats();const B=BEDS[name],g=node('Gain',{gain:B?B.gain||LEVEL:LOUD[name]||.8},out);
      if(B){if(B.hold)B.hold(g,0);for(let t=.02,i=0;t<secs;)t+=B.play(g,t,i++);}else await TAPS[name](g,.02);
      const r=await ac.startRendering();[ac,out,noise]=real;return r.getChannelData(0);},names:()=>[...Object.keys(BEDS),...Object.keys(TAPS)]};
})();
