"""Gera o index.html independente a partir do index.html do mural do Claude.
Uso: python3 tools/build.py CAMINHO/DO/index.html-do-claude"""
import sys, pathlib
src = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
FB = '10.14.1'
head = f'''<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#2b2118">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<script src="https://www.gstatic.com/firebasejs/{FB}/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/{FB}/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/{FB}/firebase-firestore-compat.js"></script>
<script src="config.js"></script>
<script src="mural-firebase.js"></script>
<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{{}}))</script>
'''
i = src.index('</head>')  # o primeiro </head> é o da página
src = src[:i] + head + src[i:]
src = src.replace('<title>Quadro de post-its</title>', '<title>Meu mural</title>', 1)
assert src.rstrip().count('\nboot();') == 1, 'boot() não encontrado'
# sem o Claude não há assistente: não mostra o quadro
assert src.count('w.append(asView());') == 1, 'asView não encontrado'
src = src.replace('w.append(asView());', 'if(asSample)w.append(asView());', 1)
src = src.replace('\nboot();', '\nmmAuth(boot);', 1)
pathlib.Path(__file__).resolve().parent.parent.joinpath('index.html').write_text(src, encoding='utf-8')
print('ok')
