function organizar() {


  let texto =
    document.getElementById("numeros").value;


  let lista = texto.split(",");


  lista = lista.map(Number);


  let crescente =
    [...lista].sort((a, b) => a - b);


  let decrescente =
    [...lista].sort((a, b) => b - a);


  document.getElementById("crescente")
    .innerHTML =
    "Crescente: " + crescente;

  document.getElementById("decrescente")
    .innerHTML =
    "Decrescente: " + decrescente;
}