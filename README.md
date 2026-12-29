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

O Google Analytics só carrega depois que a pessoa aceita o aviso (`src/consent.ts`). A escolha pode ser mudada em "Estatísticas de visita", no rodapé.

## Onde mudar cada coisa

- Páginas: `src/routes.tsx`. Ao criar uma, acrescente também o título e a descrição de compartilhamento em `PAGES`, no `vite.config.ts`.
- Endereço sem página devolve 404. Por isso, toda página precisa estar em `PAGES`.
- Textos e números: `src/i18n/locales/pt.json`, `en.json` e `sv.json`. Os três precisam ter os mesmos campos; se faltar um, o build falha. Os números de destaque da abertura ficam em `src/components/Hero.tsx`.
- E-mails, PIX e links: `src/contacts.ts`. A conta bancária está nos arquivos de texto, em `donate.bank_line`.
- Fotos: arquivos em `public/images/fotos`, registrados em `src/photos.ts`.

- Doação, formulários e artigos: textos em `src/i18n/locales/pages`, valores sugeridos e páginas de cartão em `src/giving.ts`, campos dos formulários em `src/forms.ts`.

Os formulários abrem o programa de e-mail da pessoa com a mensagem pronta, e o site não guarda dados.
Para receber as respostas numa planilha da associação, siga `docs/formularios/README.md`.

## Cartão e doação mensal automática

Crie a página de pagamento no serviço escolhido e cole o endereço em `CARD_LINKS`, em `src/giving.ts`.
O botão "Doar com cartão" aparece sozinho. Nunca coloque senhas ou chaves secretas no repositório.

## Publicar um artigo

1. Copie `src/content/artigos/_modelo.pt.md` para `nome-do-artigo.pt.md`, só com letras minúsculas, números e hífens.
2. Preencha o cabeçalho e o texto. Faça também as versões `.en.md` e `.sv.md`.
3. Abra um pull request. Com o primeiro artigo, "Artigos" aparece no menu.

## Publicação

Todo push na `main` publica o site. Faça as mudanças em um branch e abra um pull request.
