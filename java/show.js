let shows = [
  { id: 1, horario: "13:00", titulo: "Abertura Oficial" },
  { id: 2, horario: "13:30", titulo: "Banda Rockabilly SunSet" },
  { id: 3, horario: "14:30", titulo: "Banda Classic Rock – Queen & AC/DC" },
  { id: 4, horario: "15:30", titulo: "Banda Vintage 80's Revival" },
  { id: 5, horario: "16:15", titulo: "DJ Disco Fever – Remix 70/80" },
  { id: 6, horario: "17:00", titulo: "Banda Garage Blues Trio" },
  { id: 7, horario: "18:00", titulo: "Concurso Raridades Automotivas" },
  { id: 8, horario: "19:00", titulo: "Banda Motorhead Tribute" },
  { id: 9, horario: "20:00", titulo: "DJ Vintage Night Party" },
  { id: 10, horario: "21:00", titulo: "Show Especial – Banda Carburador Rock" },
  { id: 11, horario: "22:00", titulo: "Banda Metal Legends – Heavy Classic" },
  { id: 12, horario: "23:00", titulo: "Encerramento com DJ Retro Flashback" }
];

let favoritos = JSON.parse(localStorage.getItem("favoritosShows")) || [];

function carregarShows(lista = shows) {
  const listaHTML = document.getElementById("listaShows");
  listaHTML.innerHTML = "";

  lista.forEach(show => {
    const item = document.createElement("div");
    item.classList = "list-group-item d-flex justify-content-between align-items-center";

    const texto = document.createElement("span");
    texto.innerHTML = `<strong>${show.horario}</strong> - ${show.titulo}`;

    const botaoFav = document.createElement("button");
    botaoFav.classList = favoritos.includes(show.id)
      ? "btn btn-warning"
      : "btn btn-outline-warning";

    botaoFav.innerHTML = favoritos.includes(show.id)
      ? "⭐ Favorito"
      : "☆ Favoritar";

    botaoFav.onclick = () => toggleFavorito(show.id);

    item.appendChild(texto);
    item.appendChild(botaoFav);
    listaHTML.appendChild(item);
  });

  renderizarFavoritos();
}

function toggleFavorito(id) {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(f => f !== id);
  } else {
    favoritos.push(id);
  }

  localStorage.setItem("favoritosShows", JSON.stringify(favoritos));
  aplicarFiltros();
}

function renderizarFavoritos() {
  const lista = document.getElementById("favoritosLista");
  lista.innerHTML = "";

  if (favoritos.length === 0) {
    lista.innerHTML = `<li class="list-group-item text-center">Nenhum show favoritado.</li>`;
    return;
  }

  favoritos.forEach(id => {
    const show = shows.find(s => s.id === id);

    const item = document.createElement("li");
    item.classList = "list-group-item d-flex justify-content-between align-items-center";

    item.innerHTML = `
      <span><strong>${show.horario}</strong> - ${show.titulo}</span>
      <button class="btn btn-sm btn-danger">Remover</button>
    `;

    item.querySelector("button").onclick = () => toggleFavorito(show.id);
    lista.appendChild(item);
  });
}

function aplicarFiltros() {
  let filtrado = [...shows];

  const texto = document.getElementById("pesquisaShow").value.toLowerCase();
  if (texto.trim() !== "") {
    filtrado = filtrado.filter(show =>
      show.titulo.toLowerCase().includes(texto)
    );
  }

  const ordNome = document.getElementById("ordenarNome").value;
  if (ordNome === "az") {
    filtrado.sort((a, b) => a.titulo.localeCompare(b.titulo));
  }
  if (ordNome === "za") {
    filtrado.sort((a, b) => b.titulo.localeCompare(a.titulo));
  }

  const ordHora = document.getElementById("ordenarHorario").value;
  if (ordHora === "cresc") {
    filtrado.sort((a, b) => a.horario.localeCompare(b.horario));
  }
  if (ordHora === "desc") {
    filtrado.sort((a, b) => b.horario.localeCompare(a.horario));
  }

  carregarShows(filtrado);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("pesquisaShow").addEventListener("input", aplicarFiltros);
  document.getElementById("ordenarNome").addEventListener("change", aplicarFiltros);
  document.getElementById("ordenarHorario").addEventListener("change", aplicarFiltros);

  carregarShows();
});
