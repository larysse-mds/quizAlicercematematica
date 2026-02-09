const perguntas = [
  {
    pergunta: "Quanto é 123 + 456?",
    alternativas: ["569", "589", "579", "599"],
    correta: 2
  },
  {
    pergunta: "Quanto é 789 - 234?",
    alternativas: ["555", "545", "535", "525"],
    correta: 0
  },
  {
    pergunta: "Quanto é 234 + 567?",
    alternativas: ["801", "811", "821", "831"],
    correta: 0
  },
  {
    pergunta: "Quanto é 874 - 123?",
    alternativas: ["767", "787", "751", "797"],
    correta: 2
  },
  {
    pergunta: "Quanto é 345 + 234?",
    alternativas: ["569", "589", "579", "599"],
    correta: 2
  },
  {
    pergunta: "Quanto é 678 - 456?",
    alternativas: ["232", "222", "242", "252"],
    correta: 1
  },
  {
    pergunta: "Quanto é 456 + 321?",
    alternativas: ["767", "777", "787", "797"],
    correta: 1
  },
  {
    pergunta: "Quanto é 850 - 325?",
    alternativas: ["515", "520", "525", "530"],
    correta: 2
  },
  {
    pergunta: "Quanto é 567 + 189?",
    alternativas: ["746", "756", "766", "776"],
    correta: 1
  },
  {
    pergunta: "Quanto é 999 - 456?",
    alternativas: ["533", "578", "543", "563"],
    correta: 2
  }
];

let indice = 0;
let estrelas = 0;

function mostrarPergunta() {
  const atual = perguntas[indice];

  document.getElementById("question").textContent = atual.pergunta;
  document.getElementById("feedback").innerHTML = "";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("visual-display").innerHTML = "";

  // Atualizar barra de progresso
  const porcentagem = ((indice + 1) / perguntas.length) * 100;
  document.getElementById("progress").style.width = porcentagem + "%";

  // Criar opções
  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  atual.alternativas.forEach((texto, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = texto;
    btn.onclick = () => verificarResposta(i);
    optionsContainer.appendChild(btn);
  });
}

function verificarResposta(escolha) {
  const correta = perguntas[indice].correta;
  const botoes = document.querySelectorAll(".option-btn");

  botoes.forEach(b => b.disabled = true);

  const feedbackDiv = document.getElementById("feedback");

  if (escolha === correta) {
    estrelas++;
    feedbackDiv.innerHTML = "✅ <strong>Muito bem! +1 estrela 🌟</strong>";
    feedbackDiv.className = "feedback feedback-correto";
  } else {
    feedbackDiv.innerHTML = 
      "❌ <strong>Quase! A resposta certa era:</strong><br>" +
      perguntas[indice].alternativas[correta];
    feedbackDiv.className = "feedback feedback-incorreto";
  }

  document.getElementById("score").textContent = "🌟 Estrelas: " + estrelas;
  document.getElementById("nextBtn").style.display = "block";
}

function proximaPergunta() {
  indice++;

  if (indice < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  const container = document.querySelector(".quiz-container");
  container.innerHTML = `
    <div class="resultado-final">
      <h2>🎉 Missão Cumprida! 🚀</h2>
      <div class="resultado-score">
        <p>Você conquistou:</p>
        <p class="stars-final">🌟 ${estrelas} de ${perguntas.length} Estrelas!</p>
      </div>
      <div class="resultado-message">
        ${estrelas === perguntas.length ? 
          "<p>🏆 Parabéns! Você foi perfeito!</p>" :
          estrelas >= 8 ? 
          "<p>🎊 Muito bem! Você foi ótimo!</p>" :
          estrelas >= 5 ? 
          "<p>👏 Bom trabalho! Continue estudando!</p>" :
          "<p>💪 Próxima vez vai ser melhor! Tente novamente!</p>"
        }
      </div>
      <button onclick="location.reload()" class="btn-reiniciar">
        Fazer o Quiz Novamente
      </button>
    </div>
  `;
}

window.onload = mostrarPergunta;