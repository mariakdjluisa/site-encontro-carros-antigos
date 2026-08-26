const categoriasInfo = {
    "Antigos - até 1989": { vagas: 20, valor: 50 },
    "Pré-antigos - 1990 a 1994": { vagas: 25, valor: 50 },
    "Automóveis": { vagas: 30, valor: 50 },
    "Motos": { vagas: 30, valor: 50 },
    "Utilitários": { vagas: 20, valor: 50 },
    "Caminhões e Ônibus": { vagas: 15, valor: 50 },
    "Placa Preta": { vagas: 10, valor: 50 },
    "Preparados": { vagas: 25, valor: 50 }
};

let inscricoes = JSON.parse(localStorage.getItem("inscricoesCarros")) || [];


function salvarInscricoes() {
    localStorage.setItem("inscricoesCarros", JSON.stringify(inscricoes));
}


function listarInscricoes() {
    const lista = document.getElementById("listaInscricoes");
    lista.innerHTML = "";

    if (inscricoes.length === 0) {
        lista.innerHTML = `<li class="list-group-item text-center">Nenhuma inscrição ainda.</li>`;
        return;
    }

    inscricoes.forEach((item, index) => {
        const li = document.createElement("li");
        li.classList = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
            <span>
                <strong>${item.piloto}</strong> — ${item.carro} (${item.ano})  
                <br>
                Placa: <strong>${item.placa}</strong> | Tel: ${item.telefone}<br>
                Categoria: <em>${item.categoria}</em>
            </span>
            <button class="btn btn-danger btn-sm">Excluir</button>
        `;

        li.querySelector("button").onclick = () => {
            inscricoes.splice(index, 1);
            salvarInscricoes();
            listarInscricoes();
        };

        lista.appendChild(li);
    });
}


document.getElementById("categoria").addEventListener("change", function () {
    const categoria = this.value;
    const info = categoriasInfo[categoria];

    if (info) {
        document.getElementById("infoCategoria").style.display = "block";
        document.getElementById("catNome").textContent = categoria;
        document.getElementById("catValor").textContent = info.valor;
        document.getElementById("catVagas").textContent = info.vagas;
    }
});


document.getElementById("formInscricao").addEventListener("submit", function (event) {
    event.preventDefault();

    const piloto = document.getElementById("piloto").value;
    const carro = document.getElementById("carro").value;
    const ano = document.getElementById("ano").value;
    const placa = document.getElementById("placa").value;
    const telefone = document.getElementById("telefone").value;
    const categoria = document.getElementById("categoria").value;

    const novaInscricao = {
        piloto,
        carro,
        ano,
        placa,
        telefone,
        categoria
    };

    inscricoes.push(novaInscricao);
    salvarInscricoes();
    listarInscricoes();

    categoriasInfo[categoria].vagas--;

    alert("Inscrição concluída com sucesso!");
    this.reset();
    document.getElementById("infoCategoria").style.display = "none";
});


listarInscricoes();



    