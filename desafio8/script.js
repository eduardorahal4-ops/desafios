function analisar() {


  let frase =
    document.getElementById("frase").value;


  let quantidadeCaracteres =
    frase.length;


  let listaPalavras =
    frase.split(" ");

  let quantidadePalavras =
    listaPalavras.length;


  let fraseInvertida =
    frase
      .split("")
      .reverse()
      .join("");


  let fraseLimpa =
    frase
      .toLowerCase()
      .replace(/ /g, "");


  let invertidaLimpa =
    fraseLimpa
      .split("")
      .reverse()
      .join("");


  let resultado = "";

  if (fraseLimpa === invertidaLimpa) {

    resultado = "É um palíndromo!";

  } else {

    resultado = "Não é palíndromo.";

  }


  document.getElementById("caracteres")
    .innerHTML =
    "Caracteres: " + quantidadeCaracteres;

  document.getElementById("palavras")
    .innerHTML =
    "Palavras: " + quantidadePalavras;

  document.getElementById("invertida")
    .innerHTML =
    "Invertida: " + fraseInvertida;

  document.getElementById("palindromo")
    .innerHTML =
    resultado;
}