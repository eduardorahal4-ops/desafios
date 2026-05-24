let opcoes = [
  "Pedra",
  "Papel",
  "Tesoura"
];

let pontosJogador = 0;

let pontosComputador = 0;

function jogar(escolhaJogador) {


  let numeroAleatorio =
    Math.floor(Math.random() * 3);

  let escolhaComputador =
    opcoes[numeroAleatorio];

  let resultado = "";


  if (escolhaJogador === escolhaComputador) {

    resultado = "Empate!";

  }


  else if (

    (escolhaJogador === "Pedra" &&
     escolhaComputador === "Tesoura")

    ||

    (escolhaJogador === "Papel" &&
     escolhaComputador === "Pedra")

    ||

    (escolhaJogador === "Tesoura" &&
     escolhaComputador === "Papel")

  ) {

    resultado = "Você venceu!";

    pontosJogador++;

  }

 
  else {

    resultado = "Computador venceu!";

    pontosComputador++;

  }


  document.getElementById("resultado")
    .innerHTML =
    `
      Você escolheu: ${escolhaJogador} <br>
      Computador escolheu: ${escolhaComputador} <br>
      ${resultado}
    `;


  document.getElementById("placar")
    .innerHTML =
    `
      Jogador: ${pontosJogador} <br>
      Computador: ${pontosComputador}
    `;
}