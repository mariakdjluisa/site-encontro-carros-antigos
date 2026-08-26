const foodtrucks = [
  {
    id: 1,
    nome: "Churrasco Gaúcho",
    itens: [
      { item: "Picanha na brasa", preco: 35 },
      { item: "Costelão 12h", preco: 32 },
      { item: "Linguiça artesanal", preco: 18 }
    ]
  },
  {
    id: 2,
    nome: "Burger Retrô Truck",
    itens: [
      { item: "Burger Classic 150g", preco: 22 },
      { item: "Cheddar Melt", preco: 28 },
      { item: "Batata rústica", preco: 12 }
    ]
  },
  {
    id: 3,
    nome: "Pizza na Kombi",
    itens: [
      { item: "Margherita", preco: 20 },
      { item: "Calabresa", preco: 22 },
      { item: "Quatro Queijos", preco: 25 }
    ]
  },
  {
    id: 4,
    nome: "Chopp Artesanal Truck",
    itens: [
      { item: "Chopp Pilsen 300ml", preco: 12 },
      { item: "Chopp IPA 300ml", preco: 15 },
      { item: "Chopp Weiss 300ml", preco: 14 }
    ]
  },
  {
    id: 5,
    nome: "Doçuras Retrô",
    itens: [
      { item: "Milkshake de morango", preco: 14 },
      { item: "Sorvete artesanal", preco: 10 },
      { item: "Brownie com calda", preco: 16 }
    ]
  }
];

let favoritosFood = JSON.parse(localStorage.getItem("favoritosFood")) || [];

function carregarFood() {
  const lista = document.getElementById("listaFood");
  lista.innerHTML = "";

  foodtrucks.forEach(truck => {
    const item = document.createElement("div");
    item.classList = "list-group-item";

    const titulo = document.createElement("h5");
    titulo.classList = "fw-bold text-danger";
    titulo.textContent = truck.nome;

    const cardapio = document.createElement("ul");
    cardapio.classList = "mt-2";

    truck.itens.forEach(comida => {
      const li = document.createElement("li");
      li.classList = "d-flex justify-content-between";

      li.innerHTML = `
        <span>${comida.item}</span>
        <span class="text-success fw-bold">R$ ${comida.preco.toFixed(2)}</span>
      `;

      cardapio.appendChild(li);
    });

    const botaoFav = document.createElement("button");
    botaoFav.classList = favoritosFood.includes(truck.id)
      ? "btn btn-warning mt-3"
      : "btn btn-outline-warning mt-3";

    botaoFav.innerHTML = favoritosFood.includes(truck.id)
      ? "⭐ Favorito"
      : "☆ Favoritar";

    botaoFav.onclick = function () {
      toggleFavoritoFood(truck.id);
    };

    item.appendChild(titulo);
    item.appendChild(cardapio);
    item.appendChild(botaoFav);

    lista.appendChild(item);
  });

  renderizarFavoritosFood();
}

function toggleFavoritoFood(id) {
  if (favoritosFood.includes(id)) {
    favoritosFood = favoritosFood.filter(f => f !== id);
  } else {
    favoritosFood.push(id);
  }

  localStorage.setItem("favoritosFood", JSON.stringify(favoritosFood));
  carregarFood();
}

function renderizarFavoritosFood() {
  const lista = document.getElementById("favoritosFoodLista");
  lista.innerHTML = "";

  if (favoritosFood.length === 0) {
    lista.innerHTML = `<li class="list-group-item text-center">Nenhum favorito ainda.</li>`;
    return;
  }

  favoritosFood.forEach(id => {
    const truck = foodtrucks.find(t => t.id === id);

    const item = document.createElement("li");
    item.classList = "list-group-item d-flex justify-content-between align-items-center";

    item.innerHTML = `
      <span>${truck.nome}</span>
      <button class="btn btn-sm btn-danger">Remover</button>
    `;

    item.querySelector("button").onclick = () => toggleFavoritoFood(truck.id);
    lista.appendChild(item);
  });
}

carregarFood();
