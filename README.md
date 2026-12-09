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

## Galeria de mídias

1. No projeto Supabase destinado ao portfólio, execute
   [`supabase/setup-media.sql`](supabase/setup-media.sql) no SQL Editor. Deixe
   a Data API ativa para o schema `public`. O script cria a tabela
   `media_items` e o bucket público `portfolio-gabrielgf-midias`.
2. Configure a URL do projeto e a chave publicável nas variáveis da Vercel
   para os ambientes que usarão a galeria e faça um novo deploy. Para rodar
   localmente, use as mesmas variáveis em `.env.local`.

   ```dotenv
   SUPABASE_URL=https://SEU_PROJETO.supabase.co
   SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

3. Envie para `portfolio-gabrielgf-midias` os arquivos já liberados para
   divulgação.
   Arquivos nesse bucket são públicos pelo link direto, mesmo sem um item
   publicado na tabela. Para evitar downloads grandes, use imagens e capas
   WebP comprimidas e vídeos curtos em MP4.
4. Cadastre cada item no Table Editor. Use `image` ou `video` em `kind`
   e informe `title`, `description` e `object_path`. Use o caminho dentro do
   bucket, por exemplo `automarketing/demo.mp4`. Imagens precisam de
   `alt_text`. Vídeos precisam de `cover_path` e aceitam `captions_path`
   com legendas em WebVTT. Se a mídia estiver ligada a um projeto,
   `project_id` recebe o ID de `data/projects.json`.
5. Preencha `published_at` com a data e hora de publicação. O painel da home
   mostra até três capas de vídeos publicados e dá prioridade aos marcados
   com `featured`. As imagens que aparecem entre os três destaques mais
   recentes seguem em cards abaixo do painel. A página `/midias` organiza os
   itens publicados do mais recente para o mais antigo. As páginas
   consultam o Supabase com revalidação de 60 segundos, sem novo deploy
   para publicar cada mídia.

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
