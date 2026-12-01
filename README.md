# Cristiano Godoy · Personal Trainer

Landing page mobile-first com um objetivo: levar o visitante do Instagram até o WhatsApp.

- Site estático (HTML + CSS + JS puro), sem build, sem dependências.
- Deploy automático no GitHub Pages a cada push na `main` (`.github/workflows/deploy.yml`), com validação de HTML antes.

## Como editar

| O quê | Onde |
|---|---|
| Número e mensagens do WhatsApp | `main.js` (topo do arquivo) |
| Textos | `index.html` |
| Cores e fontes | `styles.css` (variáveis em `:root`) |
| Foto do topo | `assets/hero.jpg` (vertical, ~1080×1350) |
| Foto do "Sobre" | `assets/about.jpg` (4:5) |
| Imagem de preview do link | `assets/og.png` (1200×630) |

Sem as fotos, o site mostra um monograma "CG" no lugar, e as fotos entram sozinhas quando o arquivo existir.

## Domínio próprio

Crie um arquivo `CNAME` na raiz com o domínio (ex.: `cristianogodoy.com.br`) e aponte o DNS para o GitHub Pages.

## Rodar localmente

```bash
npx serve .
```
