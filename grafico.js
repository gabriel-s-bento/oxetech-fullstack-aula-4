const barras = document.querySelectorAll(".barra");

const valores = Array.from(barras).map((b) => Number(b.dataset.valor));
const max = Math.max(...valores);

barras.forEach((barra) => {
  const valor = Number(barra.dataset.valor);

  const altura = (valor / max) * 100;

  barra.style.height = altura + "%";
});
