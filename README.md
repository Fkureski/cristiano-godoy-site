# Cristiano Godoy · Personal Trainer

Landing page mobile-first com um objetivo: levar o visitante do Instagram até o WhatsApp.

- Site estático (HTML + CSS + JS puro), sem build, sem dependências.
- Deploy automático no **Cloudflare Pages** (grátis) a cada push na `main` (`.github/workflows/deploy.yml`), com validação de HTML antes. Pull requests ganham um link de prévia.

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

1. Crie uma conta grátis em https://dash.cloudflare.com
2. Pegue o **Account ID** (aparece na lateral do painel, em "Workers & Pages").
3. Crie um **API Token** em *My Profile → API Tokens → Create Token → Custom token* com a permissão
   `Account → Cloudflare Pages → Edit`.
4. No GitHub: *Settings → Secrets and variables → Actions → New repository secret*:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
5. Rode o workflow de novo (aba *Actions → Deploy → Re-run*). O site fica em `https://cristiano-godoy.pages.dev`.

## Domínio próprio

1. Registre o domínio `.com.br` em https://registro.br (~R$ 40/ano).
2. No Cloudflare: *Add a site* → adicione o domínio (plano Free) e copie os 2 nameservers que ele mostrar.
3. No Registro.br: troque os servidores DNS do domínio por esses 2 nameservers.
4. No Cloudflare: *Workers & Pages → cristiano-godoy → Custom domains* → adicione `seudominio.com.br` e `www.seudominio.com.br`.

## Rodar localmente

```bash
npx serve .
```
