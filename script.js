// Ajuste de fonte
function aumentarFonte() {
  const html = document.documentElement;
  let tamanhoAtual = parseFloat(window.getComputedStyle(html).fontSize);
  html.style.fontSize = (tamanhoAtual + 2) + "px";
}

function diminuirFonte() {
  const html = document.documentElement;
  let tamanhoAtual = parseFloat(window.getComputedStyle(html).fontSize);
  if (tamanhoAtual > 10) {
    html.style.fontSize = (tamanhoAtual - 2) + "px";
  }
}

// Contraste
function alternarContraste() {
  document.body.classList.toggle("alto-contraste");
}

// Modal acessível
const modal = document.getElementById("modal");
const abrirModalBtn = document.getElementById("abrir-modal");
const fecharModalBtn = document.getElementById("fechar-modal");

abrirModalBtn.addEventListener("click", () => {
  modal.setAttribute("aria-hidden", "false");
  fecharModalBtn.focus();
});

fecharModalBtn.addEventListener("click", () => {
  modal.setAttribute("aria-hidden", "true");
  abrirModalBtn.focus();
});

// Fechar modal com tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
    modal.setAttribute("aria-hidden", "true");
    abrirModalBtn.focus();
  }
});
