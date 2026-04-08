const jogos = require('./auraxx.json');

function exibir(lista) {
    lista.forEach(function(j) {
        console.log(j.titulo.padEnd(22) + " | " + j.autor.padEnd(15) + " | R$ " + j.preco.toFixed(2));
    });
}

function adicionar(novo) {
    jogos.push(novo);
}

function filtrarPreco(max) {
    const filtrados = [];
    jogos.forEach(function(j) {
        if (j.preco < max) {
            filtrados.push(j);
        }
    });
    console.log("--- FILTRADOS (Menor que " + max + ") ---");
    exibir(filtrados);
}

function aplicarDesconto(porcentagem) {
    jogos.forEach(function(j) {
        j.preco = Number((j.preco * (1 - porcentagem / 100)).toFixed(2));
    });
}

console.log("--- LISTA INICIAL ---");
exibir(jogos);

adicionar({ titulo: "Cyberpunk 2077", autor: "CDPR", preco: 150 });

console.log("\n--- APOS ADICIONAR NOVO ---");
exibir(jogos);

filtrarPreco(100);

console.log("\n--- COM 10% DE DESCONTO ---");
aplicarDesconto(10);
exibir(jogos);