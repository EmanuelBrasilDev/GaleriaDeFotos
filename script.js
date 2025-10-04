// Seleciona todos os botões e itens
const botoes = document.querySelectorAll(".filtros button");
const itens = document.querySelectorAll(".galeria .item");

// Função de filtro
botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    // Remove classe ativa dos botões
    botoes.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    const filtro = botao.getAttribute("data-filter");

    itens.forEach(item => {
      if (filtro === "all" || item.classList.contains(filtro)) {
        item.style.display = "block";
        item.classList.add("animar");
      } else {
        item.style.display = "none";
      }
    });
  });
});