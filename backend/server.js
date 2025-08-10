const express = require("express");

const path = require("path");

const app = express();

const PORT = 3001;

app.use(express.json());

const products = [
  {
    id: 1,
    name: "X-React",
    value: 32.5,
    category: "Lanches",
    description:
      "Um hambúrguer reativo e delicioso, com componentes que se atualizam em tempo real no seu paladar.",
    ingredientes: [
      { name: "Pão brioche" },
      { name: "Hambúrguer de costela 180g" },
      { name: "Queijo cheddar" },
      { name: "Bacon em tiras" },
      { name: "Alface americana" },
      { name: "Tomate" },
      { name: "Molho especial da casa" },
    ],
    image: "http://localhost:3001/images/lanche5.png",
  },
  {
    id: 2,
    name: "X-JavaScript",
    value: 28.0,
    category: "Lanches",
    description:
      "O clássico que todo mundo ama, versátil e cheio de funções. A base para qualquer grande projeto (ou refeição).",
    ingredientes: [
      { name: "Pão com gergelim" },
      { name: "Hambúrguer de fraldinha 150g" },
      { name: "Queijo muçarela" },
      { name: "Presunto" },
      { name: "Ovo" },
      { name: "Alface" },
      { name: "Tomate" },
    ],
    image: "http://localhost:3001/images/lanche-6.png",
  },
  {
    id: 3,
    name: "X-TypeScript",
    value: 35.0,
    category: "Lanches",
    description:
      "Uma versão mais robusta e tipada do nosso X-JavaScript, com ingredientes extras que garantem a segurança do sabor.",
    ingredientes: [
      { name: "Pão australiano" },
      { name: "Dois hambúrgueres de 120g" },
      { name: "Queijo cheddar duplo" },
      { name: "Cebola caramelizada" },
      { name: "Picles" },
      { name: "Molho barbecue" },
    ],
    image: "http://localhost:3001/images/lanche7.png",
  },
  {
    id: 4,
    name: "CSS-Salad",
    value: 25.5,
    category: "Lanches",
    description:
      "Um lanche leve e estilizado, com a combinação perfeita de ingredientes frescos para um layout impecável.",
    ingredientes: [
      { name: "Pão sírio" },
      { name: "Tiras de frango grelhado" },
      { name: "Mix de folhas verdes" },
      { name: "Tomate cereja" },
      { name: "Cenoura ralada" },
      { name: "Molho de iogurte com hortelã" },
    ],
    image: "http://localhost:3001/images/lanche1.png",
  },
  {
    id: 5,
    name: "HTML5-Wrap",
    value: 26.0,
    category: "Lanches",
    description:
      "A estrutura perfeita para a sua fome, com a semântica do sabor em cada mordida.",
    ingredientes: [
      { name: "Tortilha de trigo" },
      { name: "Carne moída temperada" },
      { name: "Feijão preto" },
      { name: "Milho" },
      { name: "Guacamole" },
      { name: "Sour cream" },
    ],
    image: "http://localhost:3001/images/lanche8.png",
  },
  {
    id: 6,
    name: "PhParmesão",
    value: 33.0,
    category: "Lanches",
    description:
      "Um clássico do lado do servidor, com um delicioso filé de frango à parmegiana no pão.",
    ingredientes: [
      { name: "Pão francês" },
      { name: "Filé de frango empanado" },
      { name: "Molho de tomate caseiro" },
      { name: "Queijo parmesão gratinado" },
      { name: "Manjericão fresco" },
    ],
    image: "http://localhost:3001/images/lanche7.png",
  },
  {
    id: 7,
    name: 'Java"Noff"',
    value: 29.5,
    category: "Lanches",
    description:
      "Robusto e cremoso, um pão recheado com um estrogonofe de carne que compila perfeitamente no seu estômago.",
    ingredientes: [
      { name: "Pão italiano" },
      { name: "Estrogonofe de filé mignon" },
      { name: "Batata palha" },
      { name: "Champignon" },
    ],
    image: "http://localhost:3001/images/lanche3.png",
  },
  {
    id: 8,
    name: "Pythonion Rings",
    value: 18.0,
    category: "Acompanhamentos",
    description:
      "Anéis de cebola crocantes e sequinhos, perfeitos para acompanhar qualquer um dos nossos lanches.",
    ingredientes: [
      { name: "Anéis de cebola" },
      { name: "Massa especial para empanar" },
      { name: "Molho da casa" },
    ],
    image: "http://localhost:3001/images/onion.png",
  },
  {
    id: 10,
    name: "Node Nuggets",
    value: 22.0,
    category: "Acompanhamentos",
    description:
      "Pequenos pedaços de frango empanado, ideais para processar sua fome de forma assíncrona.",
    ingredientes: [
      { name: "Peito de frango" },
      { name: "Farinha de rosca" },
      { name: "Molho barbecue" },
    ],
    image: "http://localhost:3001/images/nuguets.png",
  },
  {
    id: 12,
    name: "Docker Dog",
    value: 24.0,
    category: "Lanches",
    description:
      "Um hot dog conteinerizado com tudo que você tem direito, isolado em um pão macio.",
    ingredientes: [
      { name: "Pão de hot dog" },
      { name: "Duas salsichas" },
      { name: "Purê de batata" },
      { name: "Vinagrete" },
      { name: "Batata palha" },
      { name: "Maionese" },
      { name: "Ketchup" },
      { name: "Mostarda" },
    ],
    image: "http://localhost:3001/images/hotdog.png",
  },
  {
    id: 13,
    name: "Kernel Kibe",
    value: 20.0,
    category: "Acompanhamentos",
    description:
      "A base do nosso sistema de porções. Deliciosos quibes recheados com queijo, servidos com limão.",
    ingredientes: [
      { name: "Trigo para quibe" },
      { name: "Carne moída" },
      { name: "Hortelã" },
      { name: "Queijo muçarela" },
      { name: "Limão" },
    ],
    image: "http://localhost:3001/images/kibi.png",
  },
  {
    id: 15,
    name: "Vue.js-teca",
    value: 29.0,
    category: "Lanches",
    description:
      "Um lanche progressivo e delicioso, que vai te conquistando aos poucos com sua simplicidade e sabor.",
    ingredientes: [
      { name: "Pão de forma" },
      { name: "Queijo muçarela" },
      { name: "Presunto" },
      { name: "Tomate" },
      { name: "Orégano" },
    ],
    image: "http://localhost:3001/images/170785489065cbcc2ab2911.jpeg",
  },
  {
    id: 17,
    name: "Swift Shake",
    value: 18.5,
    category: "Bebidas",
    description:
      "Um milkshake rápido e delicioso, perfeito para o seu sistema operacional de sabores.",
    ingredientes: [
      { name: "Sorvete de creme" },
      { name: "Leite" },
      { name: "Calda de chocolate" },
      { name: "Chantilly" },
    ],
    image: "http://localhost:3001/images/milkshake.png",
  },
  {
    id: 18,
    name: "Kotlin Coffee",
    value: 15.0,
    category: "Bebidas",
    description:
      "Um café gelado moderno e interoperável com sua vontade de cafeína.",
    ingredientes: [
      { name: "Café espresso" },
      { name: "Leite" },
      { name: "Gelo" },
      { name: "Xarope de caramelo" },
    ],
    image: "http://localhost:3001/images/cafe.png",
  },
  {
    id: 19,
    name: "Go-Lang Orange Juice",
    value: 12.0,
    category: "Bebidas",
    description:
      "Simples, direto e eficiente. Um suco de laranja natural para concorrer com a sua sede.",
    ingredientes: [{ name: "Laranja" }],
    image: "http://localhost:3001/images/sucoDeLaranja.png",
  },
  {
    id: 26,
    name: "Linux Lemonade",
    value: 11.0,
    category: "Bebidas",
    description:
      "Uma limonada de código aberto, customizável com açúcar ou adoçante.",
    ingredientes: [
      { name: "Limão taiti" },
      { name: "Água" },
      { name: "Açúcar (opcional)" },
    ],
    image: "http://localhost:3001/images/limonada.png",
  },
];

app.post("/products/paginated", (req, res) => {
  const { page, perPage, category } = req.body;

  if (typeof page !== "number" || page < 1) {
    return res.status(400).json({
      message:
        'O parâmetro "page" é obrigatório e deve ser um número maior ou igual a 1.',
    });
  }
  if (typeof perPage !== "number" || perPage < 1) {
    return res.status(400).json({
      message:
        'O parâmetro "perPage" é obrigatório e deve ser um número maior ou igual a 1.',
    });
  }

  let filteredProducts = products;

  if (category) {
    filteredProducts = products.filter(
      (product) => product.category === category
    );
  }

  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;

  const paginatedItems = filteredProducts.slice(startIndex, endIndex);

  res.json({
    page,
    perPage,
    totalItems: filteredProducts.length,
    totalPages: Math.ceil(filteredProducts.length / perPage),
    items: paginatedItems.map(({ category, name, id, description, image }) => ({
      category,
      name,
      id,
      description,
      image,
    })),
  });
});

app.use("/images", express.static(path.join(__dirname, "uploads")));

const getCategories = () => {
  return [...new Set(products.map((product) => product.category))];
};

app.get("/products/categories", (req, res) => {
  res.json({
    categories: getCategories(),
  });
});

app.get("/products/:productId", (req, res) => {
  res.json({
    ...products.find(({ id }) => id === Number(req.params.productId)),
  });
});

app.listen(PORT, () => {
  console.log("Rodando na porta 3001");
});
