"""Cuts five clean meows out of public domain (CC0) recordings in the ESC-50 collection. Argument: its audio folder."""
import numpy as np,wave,subprocess,sys
for n,(f,a,b) in enumerate([('5-214759-A',0,.86),('4-120160-A',0,.98),('5-214759-B',2.38,3.26),('5-256452-A',0,.95),('4-120160-A',1.3,2.14)]):
    x=np.frombuffer(wave.open(f'{sys.argv[1]}/{f}-5.wav').readframes(10**7),np.int16)[int(a*44100):int(b*44100)]/32768
    x=np.trim_zeros(x);k=len(x);t=np.arange(k)/44100;x=x*np.minimum(1,t/.012)*np.minimum(1,(k-1-np.arange(k))/44100/.12)
    w=np.sort([np.sqrt((x[i:i+2205]**2).mean()) for i in range(0,k-2205,1102)])[-6:].mean();x=x*.2/w
    print(n,f,'%.2f s, peak %.2f'%(k/44100,abs(x).max()))
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-af','highpass=f=180','-ar','32000','-c:a','libmp3lame','-b:a','56k',f'engine/cats/{n}.mp3'],input=np.clip(x,-1,1).astype(np.float32).tobytes(),check=True)
