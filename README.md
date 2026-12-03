# Site — Tiago Alonso Arquiteto (RM SITES)

Reconstrução do site tiagoalonso.com.br (antes no Wix): mais visual, menos texto, rápido.
Estático (HTML/CSS/JS puros, sem framework), gerado por um build em Node. Mesmas URLs do site antigo.

## Primeiro uso
```bash
npm install
npm run imagens   # baixa as fotos e o vídeo do site antigo, gera WebP (800/1600px) em public/img e public/video
npm run dev       # gera dist/ e abre http://localhost:4173
```
`public/` precisa ir para o Git (o Vercel só roda `node scripts/build.mjs`).
Para comprimir o vídeo do hero, instale o ffmpeg antes de rodar `npm run imagens` (sai 720p, sem áudio, ~crf 28).

## Estrutura
```
scripts/  build.mjs (gerador) · baixar-imagens.mjs · serve.mjs
src/data/     site.mjs (contato, cidades, FAQ, projetos) · images.mjs (manifesto das fotos)
src/content/  posts.mjs (11 textos do blog)
src/pages/    uma função por página (home, portfolio, quem-sou, cities, consultoria, blog)
src/lib/      html.mjs (layout, <picture>, schema.org)
src/css/      tokens · base · layout · components · sections · pages
src/js/       core · nav · reveal · hero · strip · lightbox · filter
```

## Rotas (iguais às do Wix, com barra final)
`/`, `/portfolio/`, `/quem-sou/`, `/consultoria-porto-seguro/`, `/blog/`, `/post/<slug>/`,
`/arquiteto-em-{porto-seguro, santa-cruz-cabralia, trancoso, arraial-d-ajuda, vitoria-da-conquista, barreiras, luis-eduardo-magalhaes, brasilia, salvador, teixeira-de-freitas, linhares}/`

## Deploy
Vercel: Framework "Other", Build `node scripts/build.mjs`, Output `dist`. (`vercel.json` já tem isso.)
Ao trocar o domínio do Wix para a Vercel, as URLs antigas continuam existindo (mantém SEO e o Google Ads).
