function calcular() {


  let valor1 = Number(document.getElementById("valor1").value);
  let valor2 = Number(document.getElementById("valor2").value);


  let soma = valor1 + valor2;
  let subtracao = valor1 - valor2;
  let multiplicacao = valor1 * valor2;
  let divisao = valor1 / valor2;


  document.getElementById("soma").innerHTML =
    "Soma: " + soma;

  document.getElementById("subtracao").innerHTML =
    "Subtração: " + subtracao;

  document.getElementById("multiplicacao").innerHTML =
    "Multiplicação: " + multiplicacao;

  document.getElementById("divisao").innerHTML =
    "Divisão: " + divisao;
}