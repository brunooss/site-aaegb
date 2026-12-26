# Site da AAEGB

Site da Associação de Amigos das Escolas da Guiné-Bissau, em português, inglês e sueco.
Feito com React, Vite e TypeScript, publicado no Firebase Hosting.

## Rodar no computador

```
npm install
npm run dev      # abre o site local
npm run build    # confere os tipos e gera a pasta dist
npm run lint
```

As variáveis `VITE_FIREBASE_*` (veja `.env.example`) só ligam as estatísticas de visita. O site abre sem elas.

## Onde mudar cada coisa

- Páginas: `src/routes.tsx`. Ao criar uma, acrescente também o título e a descrição de compartilhamento em `PAGES`, no `vite.config.ts`.
- Endereço sem página devolve 404. Por isso, toda página precisa estar em `PAGES`.
- Textos e números: `src/i18n/locales/pt.json`, `en.json` e `sv.json`. Os três precisam ter os mesmos campos; se faltar um, o build falha. Os números de destaque da abertura ficam em `src/components/Hero.tsx`.
- E-mails, PIX e links: `src/contacts.ts`. A conta bancária está nos arquivos de texto, em `donate.bank_line`.
- Fotos: arquivos em `public/images/fotos`, registrados em `src/photos.ts`.

Os formulários abrem o programa de e-mail da pessoa com a mensagem pronta. O site não guarda dados.

## Publicação

Todo push na `main` publica o site. Faça as mudanças em um branch e abra um pull request.
