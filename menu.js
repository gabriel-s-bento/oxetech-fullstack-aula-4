const botao = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-lateral");
const overlay = document.getElementById("overlay");

function toggleMenu() {
  const aberto = menu.classList.toggle("ativo");
  overlay.classList.toggle("ativo");

  botao.setAttribute("aria-expanded", aberto);
}

botao.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);
