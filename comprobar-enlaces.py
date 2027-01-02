import re, urllib.request
from datetime import datetime
from zoneinfo import ZoneInfo
urls=['tv', 'quantum', 'quantumlite', 'revoxstudio', 'convertidor', 'herramientas', 'audioclean', 'dugan', 'sidechain', 'revoxmix', 'radiomix', 'rne', 'voz', 'codecs', 'silencios', 'espacial', 'transcriptor', 'audio', 'bitrate', 'teleprompter', 'p2p', 'compresor', 'listas', 'reproductor', 'cartuchera', 'epg', 'ocr', 'reloj', 'sonos', 'video', 'internet', 'camara', 'agenda']
fallos=[]
for u in urls:
    url=f'https://{u}.panchomira.es/'
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
        with urllib.request.urlopen(req,timeout=30) as r:
            print(url,r.status)
            if r.status>=400: fallos.append(url)
    except Exception as e:
        print(url,'FALLO',e); fallos.append(url)
if fallos:
    raise SystemExit('Enlaces caídos: '+', '.join(fallos))
meses=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
hoy=datetime.now(ZoneInfo('Europe/Madrid'))
fecha=f"{hoy.day} de {meses[hoy.month-1]} de {hoy.year}"
s=open('index.html').read()
s2=re.sub(r'(<time id="fecha-comprobacion"[^>]*>)[^<]+',r'\g<1>'+fecha,s,count=1)
if s2==s: s2=re.sub(r'Enlaces comprobados el [^<]+',f'Enlaces comprobados el {fecha}',s,count=1)
open('index.html','w').write(s2)
print('Fecha actualizada:',fecha)
