const lotes = {
  lote1: { nome: "1º Lote – Promocional", preco: 20, vagas: 50 },
  lote2: { nome: "2º Lote – Antecipado", preco: 30, vagas: 80 },
  lote3: { nome: "3º Lote – Regular", preco: 40, vagas: 100 },
  lote4: { nome: "4º Lote – Último Lote", preco: 50, vagas: 150 }
};


    document.getElementById("lote").addEventListener("change", function () {
        const lote = lotes[this.value];

        document.getElementById("nomeLote").textContent = lote.nome;
        document.getElementById("precoLote").textContent = lote.preco;
        document.getElementById("vagasLote").textContent = lote.vagas;

        document.getElementById("infoLote").style.display = "block";
    });

    document.getElementById("quantidade").addEventListener("input", function () {
        const loteEscolhido = document.getElementById("lote").value;
        const qtd = parseInt(this.value);

        if (!loteEscolhido || !qtd || qtd <= 0) {
            document.getElementById("totalPagamento").style.display = "none";
            return;
        }

        const lote = lotes[loteEscolhido];
        const total = lote.preco * qtd;

        document.getElementById("valorTotal").textContent = total.toFixed(2);
        document.getElementById("totalPagamento").style.display = "block";
    });

function comprarIngresso() {
  const loteEscolhido = document.getElementById("lote").value;
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const formaPagamento = document.getElementById("pagamento").value;
  const mensagem = document.getElementById("mensagem");

  mensagem.innerHTML = "";

    if (!loteEscolhido) {
        mensagem.innerHTML = `<div class="alert alert-danger">Selecione um lote!</div>`;
        return;
    }

    if (!quantidade || quantidade <= 0) {
        mensagem.innerHTML = `<div class="alert alert-danger">Informe uma quantidade válida!</div>`;
        return;
     }

    if (!formaPagamento) {
        mensagem.innerHTML = `<div class="alert alert-danger">Escolha uma forma de pagamento!</div>`;
        return;
    }

  const lote = lotes[loteEscolhido];

    if (quantidade > lote.vagas) {
        mensagem.innerHTML = `<div class="alert alert-warning">
        ❌ Apenas ${lote.vagas} ingressos disponíveis neste lote!
        </div>`;
     return;
    }

  
  const totalPago = lote.preco * quantidade;

  
  lote.vagas -= quantidade;

 
  document.getElementById("vagasLote").textContent = lote.vagas;

 
  mensagem.innerHTML = `
    <div class="alert alert-success">
        <strong>Compra realizada com sucesso!</strong><br>
            <strong>${quantidade}</strong> ingressos comprados no lote <strong>${lote.nome}</strong>.<br>
            <strong>Total pago: R$ ${totalPago.toFixed(2)}</strong><br>
        <strong>Forma de pagamento escolhida:</strong> ${formaPagamento.toUpperCase()}
    </div>
  `;
}
