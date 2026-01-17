
let estoque = 10;
let vendas = 0;


const quantidadeSpan = document.getElementById("quantidade");
const vendasSpan = document.getElementById("vendas");
const statusSpan = document.getElementById("status");
const venderBtn = document.getElementById("vender");


function vender() {
  if (estoque > 0) {
    estoque--;
    vendas++;

    quantidadeSpan.textContent = estoque;
    vendasSpan.textContent = vendas;
    statusSpan.textContent = "Venda realizada com sucesso";
  } else {
    statusSpan.textContent = "Produto esgotado";
  }
}


venderBtn.addEventListener("click", vender);