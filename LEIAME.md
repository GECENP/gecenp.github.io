# Site do GECENP

Site estático do grupo, feito para o GitHub Pages (gratuito).

## Como publicar
1. Crie um repositório **público** no GitHub (ex.: `gecenp`).
2. Envie todos os arquivos desta pasta de uma vez (*Add file → Upload files → choose your files*, selecione todos com Ctrl + A).
3. Vá em *Settings → Pages*, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)` e salve.
4. Em 1 ou 2 minutos o site aparece em `seuusuario.github.io/gecenp`.

Para mudar para a conta do laboratório: *Settings → Transfer ownership* (o histórico vai junto).

## Como atualizar
- **Textos, integrantes, notícias, publicações, galeria e downloads:** edite só `dados.js`.
- **Fotos:** envie a foto junto com os outros arquivos e escreva o nome no `dados.js` (ex.: `"maria.jpg"`).
- **Arquivos para baixar (TCC, slides):** envie o arquivo junto com os outros e escreva o nome no campo `arquivo` em `DOWNLOADS`.

## Área de membros
- Todo o conteúdo fica em `membros-dados.js`: modelos, vídeos, avisos, cronograma e documentos. Edite no GitHub pelo lápis, igual ao `dados.js`.
- Arquivos (TCC, slides, vídeos .mp4, PDFs): envie pro repositório e escreva o nome do arquivo no campo `arquivo` ou `link`.
- O upload pelo navegador aceita arquivos de até 25 MB. Vídeo maior: use o GitHub Desktop (até 100 MB) ou poste no YouTube como "não listado" e cole o link.
- Senha de teste: `gecenp2026`. Para trocar, abra `gerar-senha.html` no site (ex.: seuusuario.github.io/gecenp/gerar-senha.html) e cole o código em `SENHA_CODIGO`.
- A senha protege o conteúdo dentro do site. Quem souber procurar no repositório do GitHub consegue ver os arquivos.

## Temas de datas comemorativas
- O arquivo `temas.js` muda o visual do site sozinho, conforme a data: Natal (01/12 a 26/12, com gorro nas fotos e neve), Ano Novo (27/12 a 07/01), Páscoa (semana da Páscoa), Festa Junina (junho), 7 de Setembro, Dia do Agrônomo (10 a 14/10) e faixas em outras datas.
- Para mudar um período, edite `inicio` e `fim` (mês-dia) em `temas.js`.
- Para ver um tema fora da época: `.../index.html?tema=natal` ou `.../index.html?data=2026-12-31`.
