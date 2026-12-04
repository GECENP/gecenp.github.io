# Site do GECENP

Site estático do grupo, feito para o GitHub Pages (gratuito).

## Como publicar
1. Crie um repositório **público** no GitHub (ex.: `gecenp`).
2. Envie todos os arquivos desta pasta (*Add file → Upload files*), menos a pasta `ferramentas` se quiser.
3. Vá em *Settings → Pages*, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)` e salve.
4. Em 1 ou 2 minutos o site aparece em `seuusuario.github.io/gecenp`.

Para mudar para a conta do laboratório: *Settings → Transfer ownership* (o histórico vai junto).

## Como atualizar
- **Textos, integrantes, notícias, publicações, galeria e downloads:** edite só `js/dados.js`.
- **Fotos:** coloque na pasta `imagens/` e escreva o caminho no `dados.js` (ex.: `"imagens/maria.jpg"`).
- **Arquivos para baixar (TCC, slides):** crie uma pasta `arquivos/`, coloque os arquivos lá e preencha o campo `arquivo` em `DOWNLOADS`.

## Área de membros
- O conteúdo fica **criptografado** em `js/membros-trancado.js` e só abre com a senha.
- Senha de teste: `gecenp2026`. **Troque antes de colocar conteúdo real.**
- Para trocar o conteúdo ou a senha: abra `ferramentas/trancar-conteudo.html` no computador, siga os passos e substitua o arquivo `js/membros-trancado.js`.
- A senha nunca fica escrita em nenhum arquivo. Passe para os membros por WhatsApp ou pessoalmente.
- Quando alguém sair do grupo, gere de novo com uma senha nova.
