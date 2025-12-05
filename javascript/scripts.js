// 1. Exemplo de função simples e uso do console
function dizerOlaNoConsole() {
  console.log("Olá! Este texto veio do JavaScript (console.log).");
  console.log("Hello! This text came from JavaScript (console.log).");
  console.log("123");
  let soma = 2 + 2;
  console.log(soma);
}
 
// Chamamos a função uma vez ao carregar a página
dizerOlaNoConsole();
 
// 2. Ligar os botões do HTML às funções em JavaScript
 
// Espera o HTML carregar antes de tentar acessar os elementos
document.addEventListener("DOMContentLoaded", function () {
  // --- Alternância de idioma (PT / EN) ---
  const btnLangPT = document.getElementById("btn-lang-pt");
  const btnLangEN = document.getElementById("btn-lang-en");
 
  function mudarIdioma(idioma) {
    const blocosPT = document.querySelectorAll(".lang-pt");
    const blocosEN = document.querySelectorAll(".lang-en");
    const textosPT = document.querySelectorAll("[data-i18n$='-pt']");
    const textosEN = document.querySelectorAll("[data-i18n$='-en']");
 
    if (idioma === "pt") {
      blocosPT.forEach((el) => el.classList.remove("hidden"));
      blocosEN.forEach((el) => el.classList.add("hidden"));
      textosPT.forEach((el) => el.classList.remove("hidden"));
      textosEN.forEach((el) => el.classList.add("hidden"));
      btnLangPT?.classList.add("active");
      btnLangEN?.classList.remove("active");
    } else {
      blocosPT.forEach((el) => el.classList.add("hidden"));
      blocosEN.forEach((el) => el.classList.remove("hidden"));
      textosPT.forEach((el) => el.classList.add("hidden"));
      textosEN.forEach((el) => el.classList.remove("hidden"));
      btnLangEN?.classList.add("active");
      btnLangPT?.classList.remove("active");
    }
  }
 
  btnLangPT?.addEventListener("click", function () {
    mudarIdioma("pt");
  });
 
  btnLangEN?.addEventListener("click", function () {
    mudarIdioma("en");
  });
 
  // Botão que mostra alerta
  const btnAlerta = document.getElementById("btn-alerta");
  if (btnAlerta) {
    btnAlerta.addEventListener("click", function () {
      // Mostra um alerta simples (a mesma mensagem serve para os dois idiomas de exemplo)
      alert("Olá / Hello! Este alerta foi disparado pelo JavaScript.");
    });
  }
 
  // Botão que muda o texto
  const btnMudarTexto = document.getElementById("btn-mudar-texto");
  const textoExemplo = document.getElementById("texto-exemplo");
 
  if (btnMudarTexto && textoExemplo) {
    btnMudarTexto.addEventListener("click", function () {
      // Muda o texto para uma frase bilingue simples
      textoExemplo.textContent =
        "Texto alterado com JavaScript! / Text changed with JavaScript!";
    });
  }
 
  // Exemplo de soma de dois números
  const inputNumero1 = document.getElementById("numero1");
  const inputNumero2 = document.getElementById("numero2");
  const btnSomar = document.getElementById("btn-somar");
  const resultadoSoma = document.getElementById("resultado-soma");
 
  if (btnSomar && inputNumero1 && inputNumero2 && resultadoSoma) {
    btnSomar.addEventListener("click", function () {
      // Lê os valores dos inputs como texto
      const valor1 = inputNumero1.value;
      const valor2 = inputNumero2.value;
 
      // Converte para número (Number)
      const numero1 = Number(valor1);
      const numero2 = Number(valor2);
 
      // Validação simples
      if (isNaN(numero1) || isNaN(numero2)) {
        resultadoSoma.textContent =
          "Por favor, digite números válidos. / Please type valid numbers.";
        resultadoSoma.style.color = "#f97316"; // laranja
        return;
      }
 
      const soma = numero1 + numero2;
      resultadoSoma.textContent = soma;
      resultadoSoma.style.color = "#22c55e"; // verde
    });
  }
 
  // idioma padrão ao carregar
  mudarIdioma("pt");
});
 