# Cristiano Godoy · Personal Trainer

Landing page mobile-first com um objetivo: levar o visitante do Instagram até o WhatsApp.

- Site estático (HTML + CSS + JS puro), sem build, sem dependências.
- Deploy automático no **Netlify** (grátis) a cada push na `main` (`.github/workflows/deploy.yml`), com validação de HTML antes. Pull requests ganham um link de prévia.
- No ar em: https://cristianogodoypersonal.netlify.app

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

## Configuração do deploy (uma vez só)

1. Crie uma conta grátis em https://app.netlify.com
2. Gere um token em *User settings → Applications → Personal access tokens → New access token*.
3. No GitHub: *Settings → Secrets and variables → Actions → New repository secret* → `NETLIFY_AUTH_TOKEN`.
4. Rode o workflow (*Actions → Deploy → Re-run*). Na primeira vez ele cria o site sozinho.

O nome do site fica em `SITE_NAME` no workflow.

## Rodar localmente

```bash
npx serve .
```
