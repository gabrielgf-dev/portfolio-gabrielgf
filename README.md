# Portfólio de Gabriel Goldoni Flores

Portfólio profissional com projetos de desenvolvimento web, dados, inteligência artificial e automação.

## Demonstração e status

[Portfólio publicado](https://portifgabrielgf-dev.vercel.app/)

## Funcionalidades

- Vitrine de projetos com prévias e links para demonstrações e código-fonte.
- Farol interativo em Canvas 2D com suporte a mouse e toque.
- Seções sobre experiência profissional, competências e contato.

## Tecnologias

Next.js, React, TypeScript, CSS Modules e Playwright para capturar as prévias.

## Como rodar

```sh
npm ci
npm run dev
```

Abra http://localhost:3000.

## Prévia dos projetos

Cadastre os projetos na ordem de exibição em `data/projects.json`. O primeiro recebe destaque na grade. Use um identificador único e uma URL HTTPS pública para as demonstrações. Se houver uma imagem de reserva em `public`, informe seu caminho em `fallback`.

```sh
npx playwright install chromium
node scripts/capture-previews.mjs
```

O script grava as capturas em `public/previews`. Em caso de falha, uma captura anterior continua disponível. Sem captura, o card usa a imagem de reserva ou uma alternativa textual. Revise as imagens geradas e inclua-as no commit. As capturas são geradas localmente. Para demonstrações com tela de carregamento, use `previewWaitForHidden` com o seletor CSS que precisa desaparecer antes da captura.

## Validação

```sh
npx prettier --check app components data scripts README.md
npm run lint
npm run build
npm audit
```

## Padrão de desenvolvimento v1.2

- Use UTF-8, LF, dois espaços, aspas duplas, ponto e vírgula, largura-alvo de 80 colunas e sem vírgula final.
- Comece pelo mobile. Use 480, 768, 1024 e 1440 px como referências conforme a necessidade do layout.
- Reutilize as variáveis de cor, borda, raio e sombra de `app/globals.css`. Use múltiplos de 4 e 8 px para espaçamento e `clamp()` para tipografia fluida.
- Use textos alternativos em imagens informativas, controles acessíveis por teclado, foco visível e áreas interativas de aproximadamente 44 px.
- Respeite `prefers-reduced-motion`. Verifique rolagem horizontal, carregamento das imagens e navegação em celular, tablet e desktop.
