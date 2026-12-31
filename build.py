#!/usr/bin/env python3
"""Build the greeting page.

  python3 build.py              test page with a frame-rate readout  -> dist/index.html
  python3 build.py --release    the real site, with friends' messages -> docs/index.html, and their links -> links.txt
                                Also dist/preview.html, a private page for looking through every card
  Add --newyear to either for the New Year cards. Their friends.txt, links.txt and keys.json live in newyear/ and
  their pages in dist/newyear/ and docs/newyear/, so the Christmas cards and links are never touched.

friends.txt, links.txt and keys.json are private: .gitignore keeps them out of git.
keys.json holds each friend's link key, so keep it: with it, fixing a typo and rebuilding leaves the links unchanged.
"""
import os,sys,json,re,base64,secrets
NY='--newyear' in sys.argv
home='newyear/' if NY else ''   # where this edition keeps its private files, and its pages inside docs/ and dist/
SITE='https://noutram.github.io/seasons-greeting/'+home
root=os.path.dirname(os.path.abspath(__file__));P=lambda *a:os.path.join(root,*a);rd=lambda f:open(P(f),encoding='utf-8').read()
ORDER=['london','sparkler','hogmanay','lanterns','japan','china','srilanka'] if NY else ['penguins','santa','sprouts','hottub','cats','woodland','british','alpine','german','grumpy','comrade','zen','french','bangalore']
release='--release' in sys.argv
sound=True   # set to False for silent cards

def friends():
    out=[]
    for block in re.split(r'(?m)^(?=={2,} )',open(P(home+'friends.txt'),encoding='utf-8-sig').read()):
        if not re.match('={2,} ',block):continue   # two or more equals signs will do
        head,_,body=block.partition('\n');f={'to':head.strip(' =')};lines=body.split('\n')
        while lines and (m:=re.match(r'(scene|from|headline|salutation):\s*(.*)$',lines[0])):f[m[1]]=m[2].strip();lines.pop(0)
        if f.get('salutation','').lower()=='none':f['salutation']=''
        f['msg']='\n'.join(lines).strip();out.append(f)
    if not out:sys.exit(home+'friends.txt has no friends yet. Each block needs a first line such as: === Jane')
    bad=[f"{f['to']}: "+w for f in out for w,b in (('no message',not f['msg']),('a second "scene:" line inside the message, so the next friend is probably missing their === line',re.search(r'(?m)^scene:',f['msg'])),(f"unknown scene '{f.get('scene')}', use one of {', '.join(ORDER)}",f.get('scene') not in ORDER)) if b]
    names=[f['to'] for f in out];bad+=[f'{n}: listed twice, make the names different' for n in sorted({n for n in names if names.count(n)>1})]
    if bad:sys.exit(f'Please fix {home}friends.txt:\n  '+'\n  '.join(bad))
    return out

letters={};links=[];cards=[]
if release:
    try:from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    except ImportError:sys.exit('This needs the cryptography package: sudo apt install python3-cryptography, or on Windows: python -m pip install cryptography')
    b64=lambda b:base64.urlsafe_b64encode(b).decode().rstrip('=')
    keys=json.loads(rd(home+'keys.json')) if os.path.exists(P(home+'keys.json')) else {}
    for f in friends():
        k=keys.setdefault(f['to'],{'id':''.join(secrets.choice('abcdefghjkmnpqrstuvwxyz23456789') for _ in range(6)),'key':b64(secrets.token_bytes(16))})
        plain=json.dumps(f,ensure_ascii=False).encode();plain+=b' '*(-len(plain)%1024)   # padded, so sizes give nothing away
        iv=secrets.token_bytes(12);letters[k['id']]=b64(iv+AESGCM(base64.urlsafe_b64decode(k['key']+'==')).encrypt(iv,plain,None))
        links.append(f"{f['to']}: {SITE}#{k['id']}.{k['key']}");cards.append([f['to'],f['scene'],f"{k['id']}.{k['key']}"])
    with open(os.open(P(home+'keys.json'),os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600),'w',encoding='utf-8') as h:json.dump(keys,h,indent=1,ensure_ascii=False)
    open(P(home+'links.txt'),'w',encoding='utf-8').write('\n'.join(links)+'\n')

preview=f'''<meta property="og:title" content="A little something for you">
<meta property="og:description" content="{'Best opened somewhere near midnight.' if NY else 'Best opened with the sound of sleigh bells in your head.'}">
<meta property="og:image" content="{SITE}preview.jpg">
<meta property="og:url" content="{SITE}">
<meta name="twitter:card" content="summary_large_image">'''
def recorded(name,folder):   # short recordings, carried inside the page: ten notes of a real grand piano, and five cats
    return f'const {name}='+json.dumps({n[:-4]:base64.b64encode(open(P(folder,n),'rb').read()).decode() for n in sorted(os.listdir(P(folder)))})+';\n'
wrap=lambda n:f'SCENES[{json.dumps(n)}]=(()=>{{\n{rd(f"{home}scenes/{n}.js")}\nreturn {{...THEME,paintScene}};}})();\n'
shell=rd('engine/shell.html')
if NY:
    for a,b in json.loads(rd('newyear/words.json')).items():
        if a not in shell:sys.exit(f'newyear/words.json: "{a}" is no longer in engine/shell.html')
        shell=shell.replace(a,b)
shell=shell.replace('TEST_BUILD','false' if release else 'true').replace('<!--PREVIEW-->',preview if release else '').replace('/*LETTERS*/{}',json.dumps(letters))
out=(shell+rd('engine/p2.js')+rd('engine/p3h.js')+rd('engine/actors.js')+'\nconst SCENES={};\n'+''.join(map(wrap,ORDER))
  +rd('engine/p4.js')+rd('engine/p5a.js')+(rd('engine/fx.js') if NY else '')+(recorded('PIANO','engine/piano')+recorded('CATS','engine/cats')+rd('engine/tunes.js')+(rd('engine/auld.js') if NY else '')+rd('engine/sound.js') if sound else '\nconst SND=null;\n')+rd('engine/p5b.js')+'</script>\n</body>\n</html>\n')
d=('docs/' if release else 'dist/')+home;os.makedirs(P(d),exist_ok=True)
open(P(d+'index.html'),'w',encoding='utf-8').write(out)
print(f'{d}index.html, {len(out)//1024} KB'+(f', {len(links)} personal links in {home}links.txt' if release else ''))
if release:
    os.makedirs(P('dist/'+home),exist_ok=True)
    data=json.dumps(cards,ensure_ascii=False).replace('<','\\u003c')
    with open(os.open(P('dist/'+home+'preview.html'),os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600),'w',encoding='utf-8') as h:h.write(rd('engine/preview.html').replace('/*CARDS*/[]',data).replace('../docs/index.html','../../docs/newyear/index.html' if NY else '../docs/index.html'))
    print(f'dist/{home}preview.html shows every card. It holds the private links, so keep it on this computer.')
