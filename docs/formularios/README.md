# Receber os formulários numa planilha

Enquanto isto não é feito, cada formulário abre o e-mail da pessoa com a mensagem pronta.
Depois, as respostas vão direto para uma planilha da associação, com aviso por e-mail.

1. Entre no Google com a conta aaegbissau@gmail.com e crie uma planilha chamada "Formulários do site".
   Não compartilhe por link: ela terá dados pessoais.
2. Na planilha, abra **Extensões > Apps Script**, apague o que estiver lá e cole o conteúdo de `Code.gs`.
3. Clique em **Implantar > Nova implantação > App da Web**. Em "Executar como", escolha a própria conta.
   Em "Quem pode acessar", escolha "Qualquer pessoa".
4. Autorize o acesso e copie o endereço, que termina em `/exec`.
5. Coloque o endereço em `FORM_ENDPOINT`, no arquivo `src/forms.ts`, e abra um pull request.
6. Depois de publicar, envie um teste em cada formulário e confira a planilha.

O endereço fica visível no código do site. Ele só aceita novas respostas e não mostra as que já chegaram.
Apague de tempos em tempos as respostas que não são mais necessárias.
