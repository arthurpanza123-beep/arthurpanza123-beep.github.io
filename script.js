const questions = [
  {
    type: "radio",
    question: "Quantos anos tem o Falso 9?",
    options: [
      "1 a 2 anos",
      "3 a 4 anos",
      "5 a 6 anos",
      "Mais de 6 anos"
    ]
  },
  {
    type: "radio",
    question: "Qual foi a primeira paródia do Falso 9?",
    options: [
      "Paródia de futebol",
      "Paródia musical",
      "Paródia de jogador",
      "Não lembro"
    ]
  },
  {
    type: "radio",
    question: "Quantos vídeos o Falso 9 tem atualmente?",
    options: [
      "Menos de 50",
      "50 a 100",
      "100 a 300",
      "Mais de 300"
    ]
  },
  {
    type: "input",
    question: "Qual é o seu nome?",
    placeholder: "Digite seu nome completo"
  },
  {
    type: "input",
    question: "Qual é o seu CPF?",
    placeholder: "000.000.000-00"
  }
];

let current = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const q = questions[current];
  questionEl.innerText = q.question;
  optionsEl.innerHTML = "";

  if (q.type === "radio") {
    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.innerHTML = `
        <input type="radio" name="option" value="${opt}">
        ${opt}
      `;
      optionsEl.appendChild(label);
    });
  }

  if (q.type === "input") {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = q.placeholder;
    input.id = "textAnswer";
    optionsEl.appendChild(input);
  }
}

nextBtn.addEventListener("click", () => {
  let valid = false;

  if (questions[current].type === "radio") {
    valid = document.querySelector("input[name='option']:checked");
  } else {
    const input = document.getElementById("textAnswer");
    valid = input && input.value.trim() !== "";
  }

  if (!valid) {
    alert("Preencha a resposta para continuar");
    return;
  }

  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    questionEl.innerText = "Tudo pronto!";
    optionsEl.innerHTML = `
      <p style="margin-top:15px">
        Obrigado por responder. Clique abaixo para continuar.
      </p>
    `;
    nextBtn.innerText = "ENTRAR NO WHATSAPP";
    nextBtn.onclick = () => {
      window.location.href = "https://wa.me/55XXXXXXXXXX";
    };
  }
});

loadQuestion();