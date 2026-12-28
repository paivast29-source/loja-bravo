/* ==========================================================================
   BRAVO: ARQUIVO ÚNICO DE DADOS DA LOJA
   --------------------------------------------------------------------------
   Tudo o que muda no dia a dia fica aqui: contato, produtos, preços, fotos,
   categorias, coleções e medidas. Salve o arquivo e o site se atualiza.

   COMO TROCAR UMA FOTO
   As fotos ficam na pasta  public/fotos/ . Coloque a sua lá e escreva o
   caminho sem "public":  fotos: ["/fotos/minha-foto.jpg"]
   Use um nome novo: com o nome antigo, o navegador pode mostrar a foto velha.

   COMO ADICIONAR UMA PEÇA
   Copie um bloco { ... } da lista `produtos`, cole no fim e altere os campos.
   O `id` precisa ser único (sem espaços nem acentos).
   ========================================================================== */

/* ---------- 1. DADOS DA LOJA ------------------------------------------- */

export const loja = {
  nome: "BRAVO",
  proprietaria: "Manuella Bravo",
  descricao: "Moda feminina de linhas limpas, em tons de branco, areia e café.",

  // Recebe os pedidos e as mensagens do site. Só números, com 55 + DDD.
  whatsapp: "5519991051864",
  whatsappVisivel: "(19) 99105-1864", // como aparece escrito no site

  email: "contato@bravo.example", // TROCAR pelo e-mail real
  horario: "Segunda a sexta, das 9h às 18h",

  // Deixe "" para esconder a rede social do site.
  instagram: "", // ex.: "https://www.instagram.com/suamarca"
  tiktok: "",

  // Aparecem no rodapé e nas políticas quando os três estiverem preenchidos.
  // PREENCHER antes de começar a vender.
  razaoSocial: "",
  cnpj: "",
  endereco: "",
};

/* ---------- 2. CATEGORIAS ----------------------------------------------- */

export const categorias = [
  { id: "vestidos", nome: "Vestidos", imagem: "/fotos/categoria-vestidos.jpg" },
  { id: "camisetas", nome: "Camisetas", imagem: "/fotos/categoria-camisetas.jpg" },
  { id: "calcas", nome: "Calças", imagem: "/fotos/categoria-calcas.jpg" },
  { id: "acessorios", nome: "Acessórios", imagem: "/fotos/categoria-acessorios.jpg" },
] as const;

export type CategoriaId = (typeof categorias)[number]["id"];

/* ---------- 3. COLEÇÕES ------------------------------------------------- */

export const colecoes = [
  {
    id: "essenciais",
    nome: "Essenciais",
    descricao: "Camisetas e acessórios para usar toda semana, com qualquer outra peça do armário.",
    imagem: "/fotos/colecao-essenciais.jpg",
  },
  {
    id: "alfaiataria",
    nome: "Alfaiataria",
    descricao: "Calças e vestidos de corte preciso, do trabalho ao jantar.",
    imagem: "/fotos/colecao-alfaiataria.jpg",
  },
  {
    id: "natural",
    nome: "Natural",
    descricao: "Tecidos leves e modelagens soltas para os dias quentes.",
    imagem: "/fotos/colecao-natural.jpg",
  },
] as const;

export type ColecaoId = (typeof colecoes)[number]["id"];

/* ---------- 4. TAMANHOS E GUIA DE MEDIDAS -------------------------------- */

/** Tamanhos que aparecem no filtro do catálogo. */
export const tamanhosDoFiltro = ["P", "M", "G", "GG"];

/** Medidas em centímetros. Categoria sem tabela não mostra o guia. */
export const guiaDeMedidas: Partial<
  Record<CategoriaId, { colunas: string[]; linhas: string[][] }>
> = {
  camisetas: {
    colunas: ["Tamanho", "Busto", "Comprimento"],
    linhas: [
      ["P", "88", "60"],
      ["M", "94", "62"],
      ["G", "100", "64"],
      ["GG", "108", "66"],
    ],
  },
  calcas: {
    colunas: ["Tamanho", "Cintura", "Quadril"],
    linhas: [
      ["P", "68", "96"],
      ["M", "74", "102"],
      ["G", "80", "108"],
      ["GG", "88", "116"],
    ],
  },
  vestidos: {
    colunas: ["Tamanho", "Busto", "Cintura", "Quadril"],
    linhas: [
      ["P", "86", "68", "94"],
      ["M", "92", "74", "100"],
      ["G", "98", "80", "106"],
      ["GG", "106", "88", "114"],
    ],
  },
};

/* ---------- 5. PRODUTOS ------------------------------------------------- */

export type Produto = {
  id: string; // único, sem espaços nem acentos
  nome: string;
  preco: number; // em reais, com ponto: 129.9 = R$ 129,90
  categoria: CategoriaId;
  colecao: ColecaoId;
  descricao: string;
  composicao: string;
  tamanhos: string[]; // peça de tamanho único: ["Único"]
  cores: { nome: string; hex: string }[]; // a 1ª é a cor que aparece na foto
  fotos: string[]; // a 2ª (opcional) aparece ao passar o mouse
  destaque?: boolean; // true = aparece na página inicial
};

export const produtos: Produto[] = [
  // ----- Camisetas -----
  {
    id: "camiseta-essencial",
    nome: "Camiseta Essencial",
    preco: 129.9,
    categoria: "camisetas",
    colecao: "essenciais",
    descricao: "Gola careca, manga curta e caimento reto. Funciona por dentro ou por fora da calça.",
    composicao: "100% algodão",
    tamanhos: ["P", "M", "G", "GG"],
    cores: [{ nome: "Branco", hex: "#FFFFFF" }, { nome: "Areia", hex: "#D9C7B0" }, { nome: "Café", hex: "#4A3525" }],
    fotos: ["/fotos/camiseta-essencial-1.jpg"],
    destaque: true,
  },
  {
    id: "regata-ombro-marcado",
    nome: "Regata Ombro Marcado",
    preco: 119.9,
    categoria: "camisetas",
    colecao: "alfaiataria",
    descricao: "Sem mangas, com ombro estruturado e gola alta na base do pescoço.",
    composicao: "100% algodão",
    tamanhos: ["P", "M", "G"],
    cores: [{ nome: "Branco", hex: "#FFFFFF" }],
    fotos: ["/fotos/regata-ombro-marcado-1.jpg"],
  },
  {
    id: "camiseta-ajustada",
    nome: "Camiseta Ajustada",
    preco: 109.9,
    categoria: "camisetas",
    colecao: "essenciais",
    descricao: "Malha com elasticidade que acompanha o corpo, gola redonda e manga curta.",
    composicao: "95% algodão, 5% elastano",
    tamanhos: ["P", "M", "G", "GG"],
    cores: [{ nome: "Branco", hex: "#FFFFFF" }],
    fotos: ["/fotos/camiseta-ajustada-1.jpg"],
  },

  // ----- Calças -----
  {
    id: "calca-reta-marfim",
    nome: "Calça Reta Marfim",
    preco: 329.9,
    categoria: "calcas",
    colecao: "alfaiataria",
    descricao: "Cintura alta, bolsos laterais e tecido com leve brilho. A perna cai reta até o pé.",
    composicao: "68% poliéster, 28% viscose, 4% elastano",
    tamanhos: ["P", "M", "G", "GG"],
    cores: [{ nome: "Marfim", hex: "#E9E0D3" }, { nome: "Café", hex: "#4A3525" }],
    fotos: ["/fotos/calca-reta-marfim-1.jpg"],
    destaque: true,
  },
  {
    id: "calca-pantalona",
    nome: "Calça Pantalona",
    preco: 289.9,
    categoria: "calcas",
    colecao: "natural",
    descricao: "Cintura com elástico e perna ampla. Leve para os dias quentes.",
    composicao: "55% linho, 45% viscose",
    tamanhos: ["P", "M", "G", "GG"],
    cores: [{ nome: "Areia", hex: "#C9BBA0" }],
    fotos: ["/fotos/calca-pantalona-1.jpg"],
  },
  {
    id: "calca-cargo",
    nome: "Calça Cargo",
    preco: 259.9,
    categoria: "calcas",
    colecao: "essenciais",
    descricao: "Modelagem solta, bolsos laterais e barra ajustável.",
    composicao: "100% algodão",
    tamanhos: ["P", "M", "G"],
    cores: [{ nome: "Cáqui", hex: "#A89674" }],
    fotos: ["/fotos/calca-cargo-1.jpg", "/fotos/calca-cargo-2.jpg"],
  },

  // ----- Vestidos -----
  {
    id: "vestido-corselet",
    nome: "Vestido Corselet",
    preco: 429.9,
    categoria: "vestidos",
    colecao: "alfaiataria",
    descricao: "Alças finas, busto franzido e recortes que marcam a cintura. A saia tem volume.",
    composicao: "96% poliéster, 4% elastano",
    tamanhos: ["P", "M", "G", "GG"],
    cores: [{ nome: "Café", hex: "#4B2420" }],
    fotos: ["/fotos/vestido-corselet-1.jpg", "/fotos/vestido-corselet-2.jpg"],
    destaque: true,
  },
  {
    id: "vestido-frente-unica",
    nome: "Vestido Frente Única",
    preco: 389.9,
    categoria: "vestidos",
    colecao: "natural",
    descricao: "Decote cruzado no pescoço e saia longa e fluida.",
    composicao: "100% viscose",
    tamanhos: ["P", "M", "G"],
    cores: [{ nome: "Terracota", hex: "#7A3A26" }],
    fotos: ["/fotos/vestido-frente-unica-1.jpg", "/fotos/vestido-frente-unica-2.jpg"],
  },
  {
    id: "vestido-tubinho",
    nome: "Vestido Tubinho",
    preco: 359.9,
    categoria: "vestidos",
    colecao: "alfaiataria",
    descricao: "Tomara que caia curto e ajustado, com textura drapeada.",
    composicao: "92% poliamida, 8% elastano",
    tamanhos: ["P", "M", "G", "GG"],
    cores: [{ nome: "Areia", hex: "#D3BDAF" }],
    fotos: ["/fotos/vestido-tubinho-1.jpg"],
  },

  // ----- Acessórios -----
  {
    id: "brinco-gota",
    nome: "Brinco Gota",
    preco: 89.9,
    categoria: "acessorios",
    colecao: "essenciais",
    descricao: "Formato de gota com superfície lisa e polida.",
    composicao: "Metal com banho dourado",
    tamanhos: ["Único"],
    cores: [{ nome: "Dourado", hex: "#CDA349" }],
    fotos: ["/fotos/brinco-gota-1.jpg", "/fotos/brinco-gota-2.jpg"],
    destaque: true,
  },
  {
    id: "brinco-argola",
    nome: "Brinco Argola",
    preco: 79.9,
    categoria: "acessorios",
    colecao: "essenciais",
    descricao: "Argola pequena, para usar todos os dias.",
    composicao: "Metal com banho dourado",
    tamanhos: ["Único"],
    cores: [{ nome: "Dourado", hex: "#CDA36F" }],
    fotos: ["/fotos/brinco-argola-1.jpg"],
  },
  {
    id: "bolsa-couro",
    nome: "Bolsa de Couro",
    preco: 459.9,
    categoria: "acessorios",
    colecao: "essenciais",
    descricao: "Alças de mão, alça transversal e bolso frontal.",
    composicao: "Couro",
    tamanhos: ["Único"],
    cores: [{ nome: "Conhaque", hex: "#6B2A18" }],
    fotos: ["/fotos/bolsa-couro-1.jpg"],
  },
];

/* ---------- 6. TEXTOS E FOTOS DAS PÁGINAS -------------------------------- */

export const textos = {
  hero: {
    titulo: "O essencial, bem cortado",
    subtitulo: "Peças em branco, areia e café, feitas para combinar entre si.",
    botao: "Explorar catálogo",
    imagem: "/fotos/banner-look-marrom.jpg",
    descricaoImagem: "Mulher sorrindo, de cabelos longos, com look marrom assimétrico",
    corDeFundo: "#6b5b51", // tom do fundo da foto, escuro: o texto do banner é branco
  },
  // Frases da faixa que desliza abaixo do banner.
  faixa: ["Moda feminina", "Do P ao GG", "Pedido pelo WhatsApp", "Desistência em até 7 dias"],
  institucional: {
    titulo: "Menos peças, mais combinações",
    texto:
      "A BRAVO parte de uma cartela curta de cores e de modelagens que não dependem de estação. Cada peça nova precisa funcionar com as que você já tem.",
    botao: "Conhecer a marca",
    imagem: "/fotos/manuella.jpg",
    descricaoImagem: "Manuella Bravo sorrindo sobre o ombro, com blusa branca",
  },
  sobre: {
    titulo: "Roupas para ficar no armário",
    paragrafos: [
      "A BRAVO faz moda feminina de linhas limpas, em uma cartela que vai do branco ao café. São peças pensadas para repetir, combinar e durar.",
      "Começamos pelo corte. Antes de qualquer detalhe, a peça precisa cair bem no corpo e acompanhar o movimento.",
      "Depois vem a cor. Trabalhamos com poucos tons, próximos entre si, para que uma compra de hoje converse com a próxima.",
    ],
    imagem: "/fotos/sobre.jpg",
    descricaoImagem: "Mulher com conjunto de alfaiataria bege",
  },
};
