/*
  CONTEÚDO DO SITE
  ----------------
  Este é o arquivo que você edita. Mude só o que está entre aspas "assim".
  Não apague aspas, vírgulas nem chaves { }.
  Depois de mudar: salve e atualize a página no navegador.
  Deu errado? Desfaça com Ctrl+Z e salve de novo.
*/

const CONTEUDO = {

  // Seu WhatsApp: 55 + DDD + número, só números.
  whatsapp: "5511962826656",

  // Seu Instagram, sem o @.
  instagram: "eduardofranco.digital",

  // ID do pixel da Meta. Vazio = nada é carregado e nenhum aviso aparece.
  // Com o ID, o site pergunta antes e só carrega se a pessoa aceitar.
  pixelMeta: "",


  // Demonstração "Encontre os 5 erros": true mostra, false esconde.
  mostrarDemonstracao: false,


  /*
    PROJETOS
    Há dois jeitos de mostrar um projeto:

      destaque: true    vira um cartaz grande, com o nome gigante.
      destaque: false   vira uma linha com nome, texto e link.
                        Use quando a lista for longa.

    Para adicionar, copie um bloco inteiro, do { até o }, e cole abaixo.

    cor: a cor de fundo do cartaz.      letra: a cor do nome.
    recorte: imagem do produto SEM FUNDO (PNG ou WebP transparente).
             Pode ficar vazio: "". Aí o nome ocupa o cartaz todo.
    encosta: "esquerda" ou "direita" leva a imagem para o lado. Vazio = centro.
    Use apenas projetos reais e com autorização do cliente.
  */
  projetos: [
    {
      destaque: true,
      titulo: "HighTracker",
      tipo: "Projeto de cliente",
      texto: "Plataforma que mostra quais anúncios do Meta dão lucro.",
      link: "https://hightrack-gilt.vercel.app/",
      cor: "#D3121B",
      letra: "#FFFFFF",
      recorte: "imagens/projeto-aguia.webp",
      encosta: "",
    },
    {
      destaque: true,
      titulo: "Teórica em 30 Dias",
      tipo: "Projeto de cliente",
      texto: "Pack de estudo para a prova teórica da CNH, com 1.000 questões comentadas e um plano de 30 dias.",
      link: "https://teorica-30dias.vercel.app/",
      cor: "#15171C",
      letra: "#FFCF1A",
      recorte: "imagens/projeto-livro.webp",
      encosta: "",
    },
    {
      destaque: true,
      titulo: "Miolar",
      tipo: "Projeto de cliente",
      texto: "Loja com um kit de hidratação para gatos: fonte de água, refis, comedouro e tapete.",
      link: "https://miolar.vercel.app/",
      cor: "#B9E3EE",
      letra: "#0B3A4B",
      recorte: "imagens/projeto-gato.webp",
      encosta: "esquerda",
    },
    {
      destaque: true,
      titulo: "Papelão Gigante",
      tipo: "Projeto próprio",
      texto: "Um pack digital com 30 brinquedos de papelão para fazer em casa. Criei a oferta, a página de vendas e os criativos dos anúncios.",
      link: "https://papelao-criativo.vercel.app/",
      cor: "#FFC41F",
      letra: "#15308F",
      recorte: "imagens/projeto-foguete.webp",
      encosta: "direita",
    },
    {
      destaque: true,
      titulo: "Ajuste Certo",
      tipo: "",
      texto: "Uma página para costureiras. Ela apresenta um aplicativo que monta o orçamento do conserto a partir de um áudio.",
      link: "https://ajuste-certo.vercel.app/",
      cor: "#F7C9BE",
      letra: "#6A1230",
      recorte: "imagens/projeto-costureira.webp",
      encosta: "esquerda",
    },
  ],


  /*
    RESULTADOS
    "origem", "periodo" e "ressalva" são obrigatórios.
    Se faltar um deles, o resultado não aparece no site.
    Use apenas números reais, que você possa comprovar.

    Para adicionar outro, copie o bloco do { até o }, e cole abaixo.
    Para mostrar um print, coloque a imagem na pasta "imagens" e escreva
    o caminho em "imagem". Antes, cubra nomes e telefones de clientes.
  */
  resultados: [
    {
      titulo: "Teste pequeno, número real",
      anuncio: 34.82,
      vendas: 65.64,
      origem: "Quatro vendas em uma oferta própria de artes para canecas.",
      periodo: "Parcial de um dia de campanha.",
      ressalva: "Resultados variam conforme o produto, o público e o investimento.",
      imagem: "",
      textoFinal: "Toda oferta começa assim. Primeiro se valida com pouco. Só depois se aumenta a verba.",
    },
  ],


  /*
    CLIENTES
    Enquanto a lista estiver vazia, a seção não aparece no site.
    Só aparece quem tiver   autorizado: true
    Peça autorização por escrito antes de colocar alguém aqui.

    Para adicionar, copie o exemplo abaixo para dentro dos colchetes [ ]
    e troque os textos. "imagem" e "link" podem ficar vazios: ""

      {
        nome: "Nome da pessoa",
        vende: "O que ela vende",
        frase: "A frase que ela escreveu, sem mudar nada.",
        imagem: "imagens/nome-do-arquivo.webp",
        link: "https://www.instagram.com/perfil-dela",
        autorizado: true,
      },
  */
  clientes: [
  ],


  // DÚVIDAS. Para adicionar, copie uma linha inteira e troque os textos.
  duvidas: [
    { pergunta: "Não entendo de internet. Tem problema?", resposta: "Nenhum. Eu cuido da parte técnica e explico cada etapa com clareza." },
    { pergunta: "A página fica sendo minha?", resposta: "Sim. Ela é publicada com o seu nome e o pagamento vai direto para a sua conta." },
    { pergunta: "O valor do anúncio está incluso?", resposta: "Não. Você define quanto investir e paga direto à plataforma." },
    { pergunta: "Você garante vendas?", resposta: "Não. Ninguém pode garantir. Eu garanto a entrega no prazo, testada e funcionando." },
  ],

};
