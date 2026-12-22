"""Evens out the loudness of the piano notes and saves them as small mp3s in engine/piano/. Input: /tmp/p<midi>.raw, 32 kHz mono floats cut from the Salamander Grand Piano."""
import numpy as np,subprocess
for k in range(36,91,6):
    a=np.fromfile(f'/tmp/p{k}.raw',np.float32);r=np.sqrt((a[:16000]**2).mean())
    a=a*(.09/r)*(1 if k<73 else .85);print(k,'peak %.2f'%abs(a).max(),len(a)/32000)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','32000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','56k',f'engine/piano/{k}.mp3'],input=np.clip(a,-1,1).astype(np.float32).tobytes(),check=True)
