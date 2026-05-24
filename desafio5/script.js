let segundos = 0;

let intervalo;

function iniciar() {

  if (intervalo) return;

  intervalo = setInterval(function() {

    segundos++;

    atualizarTempo();

  }, 1000);

}

function pausar() {

  clearInterval(intervalo);

  intervalo = null;

}

function resetar() {

  clearInterval(intervalo);

  segundos = 0;

  atualizarTempo();

}

function atualizarTempo() {

  let minutos =
    Math.floor(segundos / 60);

  let segRestantes =
    segundos % 60;

  minutos =
    String(minutos).padStart(2, "0");

  segRestantes =
    String(segRestantes).padStart(2, "0");

  document.getElementById("tempo")
    .innerHTML =
    minutos + ":" + segRestantes;
}