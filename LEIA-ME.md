# Site Eduardo Franco

O site é feito só com HTML, CSS e JavaScript. Não precisa instalar nada.

## Abrir no computador

Dê dois cliques em `index.html`.

## Trocar textos

Abra o arquivo com o Bloco de Notas, mude, salve e atualize a página.

- **`conteudo.js`**: WhatsApp, Instagram, projetos, resultados, clientes, dúvidas e pixel. Mude só o que está entre aspas.
- **`index.html`**: abertura, "O que eu faço", demonstração, "Como funciona" e formulário. Mude só o texto entre `>` e `<`.

Se a página quebrar, desfaça com Ctrl+Z e salve de novo. Quase sempre é uma aspa ou vírgula apagada.

## Adicionar um projeto

Em `conteudo.js`, na parte PROJETOS, copie um bloco inteiro, do `{` até o `},`, cole abaixo e troque os textos e o link.

- `destaque: true` vira um cartaz grande com o nome gigante. Escolha a cor do fundo em `cor` e a cor do nome em `letra`.
- `recorte` é a imagem do produto sem fundo (PNG ou WebP transparente), salva na pasta `imagens`. O site remove.bg tira o fundo de uma foto. Pode deixar vazio: o nome ocupa o cartaz todo.
- `encosta` leva a imagem para a "esquerda" ou "direita". Vazio deixa no centro.
- `destaque: false` vira uma linha com nome, texto e link. Não precisa de imagem. Use em todos os outros.

Só coloque projetos de clientes que autorizaram.

## Demonstração dos 5 erros

Está guardada. Para mostrar, troque `mostrarDemonstracao: false` por `true` em `conteudo.js`.

## Adicionar um resultado

1. Em `conteudo.js`, na parte RESULTADOS, copie o bloco e cole abaixo.
2. Preencha `origem`, `periodo` e `ressalva`. Se faltar um, o resultado não aparece. No seu computador, um aviso vermelho no topo diz o que falta.
3. Para mostrar um print, coloque a imagem na pasta `imagens` e escreva o caminho em `imagem`. Antes, cubra nomes e telefones de clientes.

## Adicionar um cliente

1. Peça autorização por escrito.
2. Em `conteudo.js`, na parte CLIENTES, copie o exemplo para dentro dos colchetes `[ ]`.
3. Troque os textos e deixe `autorizado: true`.

Com a lista vazia, a seção não aparece.

## Publicar na Vercel

1. Entre em vercel.com e crie um projeto novo com esta pasta.
2. Em "Framework Preset", escolha **Other**. Deixe os outros campos como estão.
3. Clique em **Deploy** e copie o endereço do site.
4. Em `index.html`, procure `og:image` e coloque o endereço completo, por exemplo `https://seusite.vercel.app/imagens/compartilhar.jpg`. Publique de novo. Sem isso, a imagem pode não aparecer quando você mandar o link no direct.
