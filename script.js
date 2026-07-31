function mascaraMoeda(input) {
    let valor = input.value.replace(/\D/g, "");

    if (valor !== "") {
        valor = (parseFloat(valor) / 100)
            .toFixed(2)
            .replace(".", ",");

        valor = valor.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");

        input.value = "R$ " + valor;
    } else {
        input.value = "";
    }
}

function mascaraTaxa(input) {
    let valor = input.value.replace(/[^\d,]/g, "");

    if (valor !== "") {
        input.value = valor + "%";
    } else {
        input.value = "";
    }
}

function limparValor(valor) {
    if (!valor) return 0;

    valor = valor
        .replace(/R\$\s?/g, "")
        .replace(/\./g, "")
        .replace(",", ".")
        .replace("%", "");

    return parseFloat(valor) || 0;
}

function formatar(valor) {
    return valor.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function calcular() {

    let c = limparValor(document.getElementById("capital").value);
    let m = limparValor(document.getElementById("montante").value);
    let i = limparValor(document.getElementById("taxa").value);
    let t = parseFloat(document.getElementById("tempo").value) || 0;

    const campos = [
        { nome: "capital", valor: c },
        { nome: "montante", valor: m },
        { nome: "taxa", valor: i },
        { nome: "tempo", valor: t }
    ];

    const vazios = campos.filter(campo => campo.valor === 0);

    if (vazios.length !== 1) {
        alert("Preencha exatamente 3 campos.");
        return;
    }

    const alvo = vazios[0].nome;

    if (alvo === "montante") {

        m = c * Math.pow(1 + (i / 100), t);

    }

    else if (alvo === "capital") {

        c = m / Math.pow(1 + (i / 100), t);

    }

    else if (alvo === "taxa") {

        i = (Math.pow(m / c, 1 / t) - 1) * 100;

    }

    else if (alvo === "tempo") {

    if (m <= c) {
        alert("O montante deve ser maior que o capital para calcular o tempo.");
        return;
    }

    t = Math.log(m / c) /
        Math.log(1 + (i / 100));
}

    document.getElementById("capital").value =
        c ? "R$ " + formatar(c) : "";

    document.getElementById("montante").value =
        m ? "R$ " + formatar(m) : "";

    document.getElementById("taxa").value =
        i ? formatar(i) + "%" : "";

    document.getElementById("tempo").value =
        t ? formatar(t) : "";

    document.getElementById("resultado").innerHTML = `
        <h3>Resultado</h3>
        <p><strong>Capital:</strong> R$ ${formatar(c)}</p>
        <p><strong>Montante:</strong> R$ ${formatar(m)}</p>
        <p><strong>Taxa:</strong> ${formatar(i)}%</p>
        <p><strong>Tempo:</strong> ${formatar(t)}</p>
    `;
}

function calcularTaxaEfetiva() {

    let i = limparValor(document.getElementById("taxaNominal").value);
    let k = parseFloat(document.getElementById("k").value) || 0;
    let t = parseFloat(document.getElementById("periodos").value) || 0;

    if (i <= 0 || k <= 0 || t <= 0) {
        alert("Preencha todos os campos da taxa efetiva.");
        return;
    }

    let ik = (i / 100) / k;

    let I = (Math.pow(1 + ik, t) - 1) * 100;

    document.getElementById("resultadoTaxa").innerHTML = `
    <h3>Conversão de Taxa</h3>
    <p><strong>Taxa por período:</strong> ${formatar(ik * 100)}%</p>
    <p><strong>Taxa efetiva:</strong> ${formatar(I)}%</p>
    `;
}

function limparCampos() {

    document.getElementById("capital").value = "";
    document.getElementById("montante").value = "";
    document.getElementById("taxa").value = "";
    document.getElementById("tempo").value = "";

    document.getElementById("resultado").innerHTML = "";

    document.getElementById("taxaNominal").value = "";
    document.getElementById("k").value = "";
    document.getElementById("periodos").value = "";

    document.getElementById("resultadoTaxa").innerHTML = "";
}