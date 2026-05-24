
let numeroSecreto =
  Math.floor(Math.random() * 100) + 1;


let totalTentativas = 0;

function verificar() {

  let palpite = Number(
    document.getElementById("palpite").value
  );

  totalTentativas++;

  if (palpite > numeroSecreto) {

    document.getElementById("mensagem")
      .innerHTML = "Muito alto!";

  } else if (palpite < numeroSecreto) {

    document.getElementById("mensagem")
      .innerHTML = "Muito baixo!";

  } else {

    document.getElementById("mensagem")
      .innerHTML =
      "Acertou o número!";

  }

  document.getElementById("tentativas")
    .innerHTML =
    "Tentativas: " + totalTentativas;
}