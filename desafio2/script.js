function calcularIMC() {

  let peso = Number(document.getElementById("peso").value);

  let altura = Number(document.getElementById("altura").value);


  let imc = peso / (altura * altura);


  let imcFormatado = imc.toFixed(2);


  let classificacao = "";


  if (imc < 18.5) {

    classificacao = "Magreza";

  } else if (imc < 25) {

    classificacao = "Normal";

  } else if (imc < 30) {

    classificacao = "Sobrepeso";

  } else {

    classificacao = "Obesidade";

  }


  document.getElementById("resultado").innerHTML =
    "Seu IMC é: " + imcFormatado;

  document.getElementById("classificacao").innerHTML =
    "Classificação: " + classificacao;
}