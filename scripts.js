const btnCalcular = document.getElementById("btnCalcular");

btnCalcular.addEventListener("click", function() {
      const evento = document.getElementById("eventoCompra");
    const quantidade = document.getElementById("quantidadeIngressos");

    const preco = Number(evento.value);
    const qtd = Number(quantidade.value);

    const resultado = document.getElementById("resultadoCompra");

    if (evento.value === "" || quantidade.value === "") {
        resultado.textContent = "Preencha todos os campos!";
        destacarResultado(resultado, "erro");
        return;
    }


if (qtd <= 0 || !Number.isInteger(qtd)) {
    resultado.textContent = "Informe uma quantidade inteira maior que zero!";
    destacarResultado(resultado, "erro");
    return;
}


    const total = preco * qtd;

    resultado.textContent = "Total de compra: R$ " + total.toFixed(2).replace(".", ",");
    destacarResultado(resultado, "sucesso");

});

const btnClassificar = document.getElementById("btnClassificar");

btnClassificar.addEventListener("click", function() {

    const idade = Number(document.getElementById("IdadeParticipante").value);

    const resultado = document.getElementById("resultadoIdade");

    if (document.getElementById("IdadeParticipante").value === "") {
        resultado.textContent = "Digite sua idade!";
        destacarResultado(resultado, "erro");
    }

    else if (idade < 0 || !Number.isInteger(idade)) {
        resultado.textContent = "Digite uma idade válida!";
        destacarResultado(resultado, "erro");
    }

    else if (idade < 12) {
        resultado.textContent = "Participante: Criança (menor de 12 anos).";
        destacarResultado(resultado, "sucesso");
    }

    else if (idade <= 17) {
        resultado.textContent = "Participante: Adolescente (12 a 17 anos).";
        destacarResultado(resultado, "sucesso");
    }

    else {
        resultado.textContent = "Participante: Adulto (18 anos ou mais).";
        destacarResultado(resultado, "sucesso");
    }

});

const btnVerificar = document.getElementById("btnVerificar");

btnVerificar.addEventListener("click", function() {

    const idade = Number(document.getElementById("idadeAcesso").value);

    const ingresso = document.getElementById("possuiIngresso").value;

    const bloqueado = document.getElementById("bloqueado").value;

    const resultado = document.getElementById("resultadoAcesso");

    if (document.getElementById("idadeAcesso").value === "" ||
        ingresso === "" || bloqueado === "") {

        resultado.textContent = "Preencha todos os campos!";
        return;
    }

    if (idade < 0 || !Number.isInteger(idade)) {
        resultado.textContent = "Digite uma idade válida!";
        return;
    }

    if (idade >= 16 && ingresso === "sim" && bloqueado === "nao") {

        resultado.textContent = "Acesso permitido! Bem-vindo ao evento.";
        destacarResultado(resultado, "sucesso");

    } else {

        resultado.textContent = "Acesso negado! Você não atende aos requisitos.";
         destacarResultado(resultado, "erro");

    }

});

const btnCategoria = document.getElementById("btnCategoria");

btnCategoria.addEventListener("click", function() {

    const evento = document.getElementById("eventoCompra");
    const categoria = document.getElementById("categoriaIngresso").value;
    const resultado = document.getElementById("resultadoCategoria");

    const precoNormal = Number(evento.value);
    let precoFinal;

    if (evento.value === "" || categoria === "") {
        resultado.textContent = "Selecione o evento e a categoria!";
        destacarResultado(resultado, "erro");
        return;
    }

    switch (categoria) {
        case "inteira":
            precoFinal = precoNormal;
            break;

        case "meia":
            precoFinal = precoNormal * 0.5;
            break;

        case "vip":
            precoFinal = precoNormal * 2;
            break;

        default:
            resultado.textContent = "Categoria inválida!";
            return;
    }

    resultado.textContent = "Preço do ingresso: R$ " +
        precoFinal.toFixed(2).replace(".", ",");
        destacarResultado(resultado, "sucesso");
});



// FUNCIONALIDADE 5 - GERAR INGRESSOS

const btnGerarIngressos = document.getElementById("btnGerarIngressos");

btnGerarIngressos.addEventListener("click", function() {

    const evento = document.getElementById("eventoCompra");
    const quantidade = document.getElementById("quantidadeIngressos");
    const resultado = document.getElementById("resultadoIngressos");

    const qtd = Number(quantidade.value);

    if (evento.value === "" || quantidade.value === "") {
        resultado.textContent = "Selecione o evento e informe a quantidade!";
        return;
    }

    if (!Number.isInteger(qtd) || qtd <= 0 || qtd > 100) {
        resultado.textContent = "Informe uma quantidade entre 1 e 100!";
        return;
    }

    let lista = "";

    for (let i = 1; i <= qtd; i++) {
        lista += "Ingresso " + i + " - " +
        evento.options[evento.selectedIndex].text + "\n";
    }

    resultado.textContent = lista;

});

const btnSimularLotacao = document.getElementById("btnSimularLotacao");

btnSimularLotacao.addEventListener("click", function() {

    const capacidade = Number(document.getElementById("capacidadeMaxima").value);
    const lote = Number(document.getElementById("vendaLote").value);
    const resultado = document.getElementById("resultadoLotacao");

    if (
        document.getElementById("capacidadeMaxima").value === "" ||
        document.getElementById("vendaLote").value === ""
    ) {
        resultado.textContent = "Preencha todos os campos!";
        return;
    }

    if (
        !Number.isInteger(capacidade) ||
        !Number.isInteger(lote) ||
        capacidade <= 0 ||
        lote <= 0
    ) {
        resultado.textContent = "Informe valores inteiros maiores que zero!";
        return;
    }

    let vendidos = 0;
    let numeroLote = 0;
    let mensagem = "";

    while (vendidos < capacidade) {
        numeroLote++;

        const vendaAtual = Math.min(lote, capacidade - vendidos);
        vendidos += vendaAtual;

        mensagem += "Lote " + numeroLote + ": " +
            vendaAtual + " ingressos vendidos. Total: " +
            vendidos + "\n";
    }

    mensagem += "Evento com lotação máxima atingida!";
    resultado.textContent = mensagem;

});

const btnPersonalizar = document.getElementById("btnPersonalizar");

btnPersonalizar.addEventListener("click", function() {

    const nome = document.getElementById("nomeVisitante").value.trim();
    const mensagem = document.getElementById("mensagemPersonalizada");

    if (nome === "") {
        mensagem.textContent = "Por favor, digite seu nome!";
        return;
    }

    mensagem.textContent = "Seja bem-vindo(a), " + nome +
        "! Prepare-se para viver grandes experiências com o Conecta Eventos.";

});

const btnTema = document.getElementById("btnTema");

btnTema.addEventListener("click", function() {

    document.body.classList.toggle("tema-claro");

    if (document.body.classList.contains("tema-claro")) {
        btnTema.textContent = "Ativar tema escuro";
    } else {
        btnTema.textContent = "Ativar tema claro";
    }

});

const btnInformacoes = document.getElementById("btnInformacoes");

btnInformacoes.addEventListener("click", function() {

    const tabela = document.querySelector("#programacao table");

    if (tabela.style.display === "none") {
        tabela.style.display = "table";
        btnInformacoes.textContent = "Esconder programação";
    } else {
        tabela.style.display = "none";
        btnInformacoes.textContent = "Mostrar programação";
    }

});

const btnLimparTudo = document.getElementById("btnLimparTudo");

btnLimparTudo.addEventListener("click", function() {

    const campos = document.querySelectorAll("#ingressos input, #ingressos select");

    campos.forEach(function(campo) {
        campo.value = "";
    });

    const resultados = [
        "resultadoCompra",
        "resultadoIdade",
        "resultadoAcesso",
        "resultadoCategoria",
        "resultadoIngressos",
        "resultadoLotacao"
    ];

    resultados.forEach(function(id) {
        document.getElementById(id).textContent = "";
    });


document.getElementById("nomeVisitante").value = "";
document.getElementById("mensagemPersonalizada").textContent = "";

document.querySelectorAll(
    ".resultado-sucesso, .resultado-erro, .resultado-info"
).forEach(function(elemento) {
    elemento.classList.remove(
        "resultado-sucesso",
        "resultado-erro",
        "resultado-info"
    );
});

});

function destacarResultado(elemento, tipo) {

    elemento.classList.remove(
        "resultado-sucesso",
        "resultado-erro",
        "resultado-info"
    );

    elemento.classList.add("resultado-" + tipo);
}
