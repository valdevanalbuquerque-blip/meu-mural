# Meu mural

Quadro de post-its pessoal (abas, notas, listas, mapas mentais, PDF/EPUB), funcionando sem depender do Claude.

- O app fica no GitHub Pages.
- As notas ficam no Firebase (Firestore) e só o dono da conta Google consegue ler.
- `config.js` tem o `firebaseConfig` do projeto (não é segredo).
- `tools/build.py` gera o `index.html` a partir do mural original.
