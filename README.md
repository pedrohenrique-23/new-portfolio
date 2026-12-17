# Portfólio | Pedro Silva

Portfólio pessoal em **Next.js (App Router) + TypeScript**, exportado como site estático e publicado no GitHub Pages:
https://pedrohenrique-23.github.io/new-portfolio/

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000/new-portfolio/ (o site usa o caminho `/new-portfolio` do GitHub Pages também em desenvolvimento).

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera o site estático em `out/` |
| `npm run lint` | Checagem de tipos do TypeScript |
| `npm run capture` | Tira prints dos projetos publicados (usa o Chrome instalado) e salva em `.raw/captures` |
| `npm run images` | Converte prints e fotos para WebP otimizado em `src/assets` |

## Estrutura

```text
src/
├── app/
│   ├── page.tsx                 # Home
│   ├── projetos/[slug]/page.tsx # Página de case (uma por projeto, gerada no build)
│   ├── layout.tsx               # Fontes, metadados, header e footer
│   ├── sitemap.ts
│   └── globals.css              # Estilos e tokens de tema (escuro e claro)
├── components/                  # Header, Projects, Gallery, DeviceFrame...
├── content/
│   ├── projects.ts              # Todos os projetos e cases
│   ├── stores.ts                # Lojas Shopify
│   └── profile.ts               # Contatos, trajetória e stack
└── assets/                      # Imagens otimizadas (WebP)
public/                          # Currículo e redirecionamento dos links antigos
scripts/                         # Captura de prints e otimização de imagens
```

## Adicionar um projeto

1. Gere os prints: adicione as URLs em `scripts/capture.mjs` e rode `npm run capture`.
   Prints feitos à mão podem ir em `assets/Projects/`.
2. Registre as imagens em `scripts/optimize-images.mjs` e rode `npm run images`.
3. Importe as imagens e adicione um objeto em `src/content/projects.ts`.
   - `featured: true` coloca o projeto entre os destaques da home.
   - A ordem do array define a ordem no site.
   - `device: 'mobile'` exibe a imagem numa moldura de celular.

A página `/projetos/<slug>/` é criada automaticamente no build.

## Adicionar ou remover uma loja Shopify

1. Adicione a loja em `scripts/capture.mjs` (nome começando com `loja-`) e rode `npm run capture loja-`.
   O script recusa avisos de cookies e fecha pop-ups antes do print.
2. Inclua o nome na lista de lojas em `scripts/optimize-images.mjs` e rode `npm run images`.
3. Adicione a loja em `src/content/stores.ts`. Os campos `caseUrl` (case público da agência) e
   `contributions` (o que você fez, em tópicos) são opcionais e aparecem no card quando preenchidos.

Para remover, apague o objeto em `stores.ts`; o número de lojas no título e na hero se atualiza sozinho.

## Deploy

Cada push na `main` roda o workflow `.github/workflows/pages.yml`: instala, checa tipos, gera `out/` e publica no GitHub Pages.
Para publicar na raiz de um domínio (por exemplo na Vercel), rode o build com `BASE_PATH=""`.
