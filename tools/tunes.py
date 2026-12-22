"""Turns score MIDI (typeset by LilyPond from the Mutopia Project's Bach) into gentle piano performances: engine/tunes.js.
Each note is seven characters: start (three) and length (two) in hundredths of a second, pitch, strength."""
import mido,math,random,re
random.seed(5);AZ='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'
def score(f):
    m=mido.MidiFile(f'/tmp/ly/out_{f}.midi');q=m.ticks_per_beat;N={}
    for ti,t in enumerate(m.tracks):
        T=0;on={}
        for x in t:
            T+=x.time
            if x.type in('note_on','note_off'):
                if x.note in on:s=on.pop(x.note);k=(round(s/q,3),x.note);N[k]=max(N.get(k,(0,0)),((T-s)/q,ti))
                if x.type=='note_on' and x.velocity:on[x.note]=T
    return sorted((s,d,p,ti) for (s,p),(d,ti) in N.items() if d>.02)
def abc(voices,unit,up=0):
    """just enough ABC to read the hymn setting (key of F)"""
    out=[]
    for ti,v in enumerate(voices):
        T=0;acc={}
        for a,l,o,n,bar in re.findall(r"([_^=]?)([A-Ga-gz])([,']*)(\d*)|(\|)",v):
            if bar:acc={};continue
            d=int(n or 1)*unit
            if l!='z':
                p={'C':60,'D':62,'E':64,'F':65,'G':67,'A':69,'B':71}[l.upper()]+(12 if l.islower() else 0)+12*(o.count("'")-o.count(','))
                if a:acc[l+o]={'_':-1,'^':1,'=':0}[a]
                p+=acc.get(l+o,-1 if l in'Bb' else 0);out.append((T,d,p+up,ti+1))
            T+=d
    return sorted(out)
def perform(N,bpm,bar=4,pick=0,pedal=0,slow=4,lead=None,up=0,cut=None):
    if cut:N=[(s,min(d,cut+3-s),p,t) for s,d,p,t in N if s<cut]
    end=max(s+d for s,d,_,_ in N);last=max(s for s,_,_,_ in N);clock=[0];step=1/24
    for i in range(int((end+4)/step)+2):   # a little give and take, and a slowing towards the end
        x=i*step;r=1+.03*math.sin(2*math.pi*(x-pick)/(bar*4))+.012*math.sin(x*1.7)
        if x>last-slow:r*=1-.42*min(1,(x-last+slow)/slow)**1.5
        clock.append(clock[-1]+step*60/bpm/r)
    at=lambda x:clock[int(x/step)]+(clock[int(x/step)+1]-clock[int(x/step)])*(x/step%1)
    top={}
    for s,d,p,t in N:top[s]=max(top.get(s,0),p)
    line=[p for s,p in sorted(top.items())];mid=sum(line)/len(line);out=[]
    for s,d,p,t in N:
        b=(s-pick)%bar;tune=p==top[s] and (lead is None or t in lead)
        v=.8 if tune else .46
        v*=1+.1*math.sin(math.pi*((s-pick)%(bar*4))/(bar*4))+.006*max(-12,min(12,p-mid))+(.09 if b<.01 else .03 if b%1<.01 else -.05)+random.gauss(0,.025)
        if s>last-slow:v*=.85
        stop=s+d
        if pedal:stop=max(stop,(math.floor((s-pick)/pedal+1e-6)+1)*pedal+pick)
        a=.04+at(s)+max(-.012,min(.012,random.gauss(0,.005)))+(0 if tune else .006);L=min(4.1,at(min(stop,end+3))-at(s)+(.03 if not pedal else 0))
        if s>=last-.01:L=4
        out.append((a,L,p+up,v))
    return sorted(out)
def code(P):
    two=lambda x:AZ[x>>6]+AZ[x&63];s=''
    for a,l,p,v in P:
        while p>91:p-=12
        while p<28:p+=12
        s+=three(round(a*100))+two(max(6,round(l*100)))+AZ[p-28]+AZ[max(1,min(63,round(v*63)))]
    return s
def three(x):return AZ[x>>12]+AZ[x>>6&63]+AZ[x&63]
# Jesu, joy of man's desiring: the running tune as Bach wrote it, over a plain left hand
J='''. 67 69 71 74 72 72 76 74 74 79 78 79 74 71 67 69 71 72 74 76 74 72 71 69 71 67 66 67 69 62 66 69 72 71 69
71 67 69 71 74 72 72 76 74 74 79 78 79 74 71 67 69 71 64 74 72 71 69 67 62 67 66'''.split()
LH=[(43,55),(47,55),(48,55),(47,55),(52,55),(47,50),(48,57),(43,50),(45,52),(50,57),(48,54),(50,54),(43,55),(47,55),(48,55),(47,55),(52,55),(47,50),(48,52),(43,50),(50,54)]
def jesu():
    N=[];T=0
    for go in(0,1):
        for i,n in enumerate(J):
            if n=='.' and go:n='67'
            if n!='.':N.append((T+i/3,1/3,int(n),1))
        for i,(b,c) in enumerate(LH):
            N.append((T+i,1,b,2));N.append((T+i+(1/3 if go else 0),2/3 if go else 1,c,2))
            if go:N.append((T+i+2/3,1/3,c+0 if c-b<5 else b+12,2))
        T+=21
        if go:N+=[(T,3,p,1 if p==67 else 2) for p in(43,50,55,59,67)]
    return N
HOLST='''z2 | F3 F F2 C2 | D4 D4 | D2 D2 D2 C2 | B,8 | C3 F F2 C2 | D4 D4 | F2 F2 E3 F | F8 | F3 F F2 _E2 | D4 F4 | F2 E2 D4 | C8 | C3 F F2 C2 | D4 D4 | F4 E3 F | F6
z2 | C3 C C2 F,2 | A,4 A,4 | G,3 D, D,2 F,2 | F,4 E,4 | F,3 C C2 F,2 | A,4 A,4 | D2 D2 B,3 A, | A,8 | B,3 C B,2 A,2 | B,4 A,4 | F,2 C2 B,2 A,2 | G,8 | F,3 C C2 F,2 | A,4 A,4 | D4 B,3 A, | A,6
z2 | F,3 G, A,2 F,2 | D,4 D,4 | B,,3 C, B,,2 A,,2 | G,,4 C,4 | F,3 G, A,2 F,2 | D,4 D,4 | B,,2 B,,2 C,3 F, | F,8 | D,3 F, D,2 C,2 | B,,4 D,4 | A,,4 B,,2 B,,2 | C,8 | F,3 G, A,2 F,2 | D,4 D,4 | B,,4 C,3 F, | F,6'''.split('\n')
AIR='A2 | A3 B c2 A2 | G4 F4 | G3 A G2 D2 | G4 G4 | A3 B c2 A2 | G4 F4 | G2 A2 G3 F | F8 | B3 A B2 c2 | d4 A4 | c2 A2 G2 F2 | E8 | A3 B c2 A2 | G4 F4 | G2 A2 G3 F | F6'
def holst():
    a=abc([AIR]+HOLST,.5);n=max(s+d for s,d,_,_ in a)
    return a+[(s+n,d,p,t) for s,d,p,t in a]+[(s+n,d,p+12,5) for s,d,p,t in a if t==1]
T={'tiptoe':perform(jesu(),66,3,slow=3,pedal=1),
 'parade':perform(score('french-suite-5-gavotte'),132,4,2),
 'spa':perform(score('bach-air-score'),42,4,lead={1}),
 'nap':perform(score('wtk1-prelude1'),63,4,pedal=2),
 'wood':perform(score('siciliano'),39,3,lead={1},slow=3),   # a slow, rocking 6/8
 'town':perform(score('french-suite-5-allemande'),66,4,.25),
 'alps':perform(score('Sheep'),62,4,cut=80.01,lead={1,3}),
 'market':perform(score('bwv645'),70,4,.5,lead={1,2}),
 'grump':perform(score('Bach_Prelude_BWV999'),69,3,pedal=1),
 'union':perform(score('bourree'),132,4,1),
 'garden':perform(score('bwv-988-aria'),54,3),
 'rain':perform(holst(),76,4,1,slow=5)}
with open('engine/tunes.js','w') as f:
    f.write("/* Made by tools/tunes.py. Eleven pieces by J.S. Bach, and for the French card Gustav Holst's 'In the Bleak Midwinter' (1906). */\nconst TUNES={\n"+',\n'.join(f"{k}:'{code(v)}'" for k,v in T.items())+'};\n')
for k,v in T.items():print(k,len(v),'notes',round(max(a+l for a,l,_,_ in v)),'s range',min(x[2] for x in v),max(x[2] for x in v),'most at once',max(sum(a<=t<a+l for a,l,_,_ in v) for t in [i*.5 for i in range(int(v[-1][0]*2))]))
