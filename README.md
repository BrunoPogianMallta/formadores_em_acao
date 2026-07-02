# Bruno Poggian — Portfólio

Site modular com dark/light mode e 3 idiomas (PT/EN/ES).

## Estrutura

```
index.html
manifest.json
css/
  variables.css   → tokens de cor (dark + light)
  base.css        → reset e tipografia
  components.css  → todos os componentes visuais
  responsive.css  → regras de mobile
js/
  storage.js      → wrapper sobre localStorage (com fallback em memória)
  theme.js        → alternância dark/light
  language.js     → carregamento e aplicação de traduções
  navigation.js   → scrollspy, abas e menu mobile
  app.js          → inicializa tudo
locales/
  pt.json / en.json / es.json
assets/
  perfil.png      → coloque sua foto aqui (mesmo nome de arquivo)
```

## Como rodar

Este projeto usa **ES Modules** (`import`/`export`) e `fetch()` para carregar
os arquivos de idioma. Por segurança do navegador, isso **não funciona** se
você apenas abrir `index.html` direto no navegador (protocolo `file://`).
É preciso servir os arquivos por HTTP. Qualquer servidor estático simples
resolve:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Depois acesse `http://localhost:8000`.

Isso também é necessário para o `manifest.json` (PWA) funcionar corretamente
quando você publicar o site (Netlify, Vercel, GitHub Pages, etc. já servem
por HTTPS automaticamente — nenhuma configuração extra é necessária lá).

## Persistência (tema e idioma)

`storage.js` usa `localStorage`, então a preferência de tema e idioma do
visitante é lembrada entre visitas. Se o navegador bloquear `localStorage`
(modo privado muito restrito, alguns previews em sandbox), o site cai
automaticamente para um fallback em memória: tudo continua funcionando,
só não persiste entre sessões.

## Adicionar mais idiomas

1. Crie `locales/xx.json` copiando a estrutura de `pt.json`.
2. Em `js/language.js`, adicione `"xx"` ao array `SUPPORTED`.
3. Em `index.html`, adicione um botão `<button class="lang-btn" data-lang="xx">XX</button>` dentro de `.lang-switch`.

## PWA — próximos passos opcionais

O `manifest.json` já está pronto (nome, ícone, cores, modo standalone).
Para tornar o site instalável/offline de verdade, falta adicionar um
`sw.js` (service worker) e registrá-lo em `app.js` — o código já tem o
gancho comentado, pronto para receber isso quando você quiser.

## Sua foto

Substitua `assets/perfil.png` pela sua foto real (mesmo nome, ou ajuste
as referências em `index.html` e `manifest.json`). Se o arquivo não for
encontrado, o site mostra automaticamente um avatar com as iniciais "BP"
no lugar — nada quebra visualmente.
