function sacar() {

  let valor = Number(
    document.getElementById("valor").value
  );


  let notas100 = Math.floor(valor / 100);
  valor = valor % 100;

  let notas50 = Math.floor(valor / 50);
  valor = valor % 50;

  let notas20 = Math.floor(valor / 20);
  valor = valor % 20;

  let notas10 = Math.floor(valor / 10);
  valor = valor % 10;

  let notas5 = Math.floor(valor / 5);
  valor = valor % 5;


  document.getElementById("resultado")
    .innerHTML = `
      ${notas100} nota(s) de 100 <br>
      ${notas50} nota(s) de 50 <br>
      ${notas20} nota(s) de 20 <br>
      ${notas10} nota(s) de 10 <br>
      ${notas5} nota(s) de 5
    `;
}