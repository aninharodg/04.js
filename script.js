let produtos = [];
let precos = [];

function cadastrarProduto(){

    let nome = document.getElementById("nome").value;
    let preco = document.getElementById("preco").value;

    let mensagem = document.getElementById("mensagem");

    if (nome === "" || preco === ""){
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }
    
    if (preco <= 0){
        mensagem.textContent = "Digite um valor válido.";
        return;
    }

    produtos.push(nome);
    precos.push(preco);

    mensagem.textContent = "Produto cadastrado com sucesso!";

    mostrarProdutos();

    document.getElementById("nome").value = "";
    document.getElementById("preco").value = "";
}

function mostrarProdutos(){

    let lista = document.getElementById("listaProdutos");

    lista.textContent = "";

    for (let i = 0; i < produtos.length; i++){

        let item = document.createElement("li");

        item.textContent = produtos[i] + " - R$ " + precos[i];

        lista.appendChild(item);
    }

    document.getElementById("quantidade").textContent =
    "Quantidade de produtos: " + produtos.length;
}
