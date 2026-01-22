
let produto = {
  nome: "",
  quantidade: 0
};



function salvarProduto() {
  localStorage.setItem("produto", JSON.stringify(produto));
}

function carregarProduto() {
  const dados = localStorage.getItem("produto");
  if (dados) {
    produto = JSON.parse(dados);
  }
}



function atualizarTela(mensagem = "Aguardando operação") {
  document.getElementById("produto").textContent =
    produto.nome || "Nenhum";

  document.getElementById("quantidade").textContent =
    produto.quantidade;

  document.getElementById("status").textContent = mensagem;
}



function cadastrarProduto() {
  const nome = document.getElementById("nomeProduto").value.trim();

  if (nome === "") {
    atualizarTela("Informe o nome do produto");
    return;
  }

  produto.nome = nome;
  produto.quantidade = 0;

  salvarProduto();
  atualizarTela("Produto cadastrado com sucesso");
}

function registrarEntrada() {
  const valor = Number(
    document.getElementById("entradaQuantidade").value
  );

  if (!produto.nome) {
    atualizarTela("Cadastre um produto primeiro");
    return;
  }

  if (valor <= 0) {
    atualizarTela("Quantidade inválida para entrada");
    return;
  }

  produto.quantidade += valor;

  salvarProduto();
  atualizarTela("Entrada registrada no estoque");
}

function registrarSaida() {
  const valor = Number(
    document.getElementById("saidaQuantidade").value
  );

  if (!produto.nome) {
    atualizarTela("Cadastre um produto primeiro");
    return;
  }

  if (valor <= 0) {
    atualizarTela("Quantidade inválida para saída");
    return;
  }

  if (valor > produto.quantidade) {
    atualizarTela("Quantidade insuficiente em estoque");
    return;
  }

  produto.quantidade -= valor;

  salvarProduto();
  atualizarTela("Saída registrada no estoque");
}



document.getElementById("cadastrar")
  .addEventListener("click", cadastrarProduto);

document.getElementById("entrada")
  .addEventListener("click", registrarEntrada);

document.getElementById("saida")
  .addEventListener("click", registrarSaida);



carregarProduto();
atualizarTela();