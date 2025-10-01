const personagens = {
  harry: { nome: "Harry Potter", descricao: "Corajoso, leal e sempre pronto para enfrentar os desafios. Você é um verdadeiro líder!", img: "img/harry.jpg" },
  hermione: { nome: "Hermione Granger", descricao: "Inteligente, dedicada e justa. Sempre usa o conhecimento para o bem!", img: "img/hermione.jpg" },
  ron: { nome: "Ron Weasley", descricao: "Divertido, fiel e companheiro. Você valoriza a amizade acima de tudo.", img: "img/ron.jpg" }
};

const perguntas = [
  { texto: "Qual é o seu passatempo favorito?", opcoes: [
    { texto: "Ler livros de magia", pontos: { harry: 3, hermione: 3, ron: 1 } },
    { texto: "Jogar Quadribol", pontos: { harry: 3, hermione: 1, ron: 2 } },
    { texto: "Comer no Salão Principal", pontos: { harry: 1, hermione: 1, ron: 3 } }
  ]},
  { texto: "Qual feitiço você usaria primeiro?", opcoes: [
    { texto: "Expelliarmus", pontos: { harry: 3, hermione: 2, ron: 1 } },
    { texto: "Alohomora", pontos: { harry: 1, hermione: 3, ron: 2 } },
    { texto: "Lumos", pontos: { harry: 2, hermione: 3, ron: 2 } }
  ]},
  { texto: "Qual casa de Hogwarts você gostaria de estar?", opcoes: [
    { texto: "Grifinória", pontos: { harry: 3, hermione: 3, ron: 3 } },
    { texto: "Corvinal", pontos: { harry: 1, hermione: 3, ron: 1 } },
    { texto: "Sonserina", pontos: { harry: 2, hermione: 2, ron: 3 } }
  ]},
  { texto: "Qual animal você gostaria como companheiro?", opcoes: [
    { texto: "Coruja", pontos: { harry: 3, hermione: 2, ron: 1 } },
    { texto: "Gato", pontos: { harry: 1, hermione: 3, ron: 2 } },
    { texto: "Rato", pontos: { harry: 1, hermione: 1, ron: 3 } }
  ]},
  { texto: "Qual qualidade você mais valoriza?", opcoes: [
    { texto: "Coragem", pontos: { harry: 3, hermione: 2, ron: 2 } },
    { texto: "Inteligência", pontos: { harry: 1, hermione: 3, ron: 1 } },
    { texto: "Lealdade", pontos: { harry: 2, hermione: 2, ron: 3 } }
  ]},
  { texto: "Qual lugar em Hogwarts você mais gosta?", opcoes: [
    { texto: "Salão Principal", pontos: { harry: 2, hermione: 1, ron: 3 } },
    { texto: "Biblioteca", pontos: { harry: 1, hermione: 3, ron: 1 } },
    { texto: "Campo de Quadribol", pontos: { harry: 3, hermione: 1, ron: 2 } }
  ]},
  { texto: "Qual vilão você teria mais medo?", opcoes: [
    { texto: "Voldemort", pontos: { harry: 3, hermione: 2, ron: 2 } },
    { texto: "Belatrix Lestrange", pontos: { harry: 2, hermione: 3, ron: 1 } },
    { texto: "Draco Malfoy", pontos: { harry: 1, hermione: 1, ron: 3 } }
  ]},
  { texto: "Qual seria sua matéria favorita?", opcoes: [
    { texto: "Defesa Contra as Artes das Trevas", pontos: { harry: 3, hermione: 2, ron: 2 } },
    { texto: "Feitiços", pontos: { harry: 2, hermione: 3, ron: 1 } },
    { texto: "Trato das Criaturas Mágicas", pontos: { harry: 2, hermione: 2, ron: 3 } }
  ]},
  { texto: "Seus amigos dizem que você é...", opcoes: [
    { texto: "Corajoso", pontos: { harry: 3, hermione: 2, ron: 2 } },
    { texto: "Estudioso", pontos: { harry: 1, hermione: 3, ron: 1 } },
    { texto: "Engraçado", pontos: { harry: 1, hermione: 1, ron: 3 } }
  ]},
  { texto: "Se pudesse escolher, qual objeto mágico teria?", opcoes: [
    { texto: "Varinha das Varinhas", pontos: { harry: 3, hermione: 2, ron: 1 } },
    { texto: "Pedra da ressurreição", pontos: { harry: 1, hermione: 3, ron: 1 } },
    { texto: "Capa da Invisibilidade", pontos: { harry: 2, hermione: 2, ron: 3 } }
  ]}
];

const falasChapeu = {
  harry: "Humm... coragem, lealdade e um coração decidido. Vejo em você um espírito indomável... Harry Potter!",
  hermione: "Inteligência, disciplina e senso de justiça. Sua mente é sua maior magia... Hermione Granger!",
  ron: "Lealdade, humor e um coração gigante. Você nunca abandona seus amigos... Ron Weasley!"
};

class Quiz {
  constructor(personagens, perguntas, refs) {
    this.personagens = personagens;
    this.perguntas = perguntas;
    this.r = refs;
    this.reset();
  }

  reset() {
    this.i = 0;
    this.p = { harry: 0, hermione: 0, ron: 0 };
    this.sel = null;
  }

  updateProgress() {
    const total = this.perguntas.length;
    const pct = (this.i / total) * 100;
    this.r.progressFill.style.width = pct + '%';
  }

  mostrarPergunta() {
    const q = this.perguntas[this.i];
    if (!q) return;
    this.r.questionEl.textContent = q.texto;
    this.r.optionsEl.innerHTML = "";
    this.sel = null;
    this.r.nextBtn.disabled = true;
    this.r.nextBtn.classList.add("disabled");
    q.opcoes.forEach(op => {
      const b = document.createElement("button");
      b.textContent = op.texto;
      b.classList.add("option-btn");
      b.addEventListener("click", () => {
        this.sel = op;
        this.r.optionsEl.querySelectorAll(".option-btn").forEach(x => x.classList.remove("selected"));
        b.classList.add("selected");
        this.r.nextBtn.disabled = false;
        this.r.nextBtn.classList.remove("disabled");
      });
      this.r.optionsEl.appendChild(b);
    });
    this.updateProgress();
  }

  proximaPergunta() {
    if (!this.sel) return alert("Escolha uma opção antes de continuar!");
    for (let k in this.sel.pontos) this.p[k] += this.sel.pontos[k];
    this.sel = null;
    this.r.optionsEl.classList.add('fade-out');
    setTimeout(() => {
      this.i++;
      this.updateProgress();
      if (this.i < this.perguntas.length) {
        this.mostrarPergunta();
        this.r.optionsEl.classList.remove('fade-out');
        this.r.optionsEl.classList.add('fade-in');
        setTimeout(() => this.r.optionsEl.classList.remove('fade-in'), 600);
      } else {
        this.r.progressFill.style.width = '100%';
        this.mostrarResultado();
      }
    }, 300);
  }

  mostrarResultado() {
    this.r.quiz.classList.add("hidden");
    this.r.result.classList.remove("hidden");
    const vencedor = Object.keys(this.p).reduce((a, b) => this.p[a] > this.p[b] ? a : b);
    this.r.resultImg.src = this.personagens[vencedor].img;
    this.r.resultName.textContent = this.personagens[vencedor].nome;
    this.r.resultDesc.textContent = this.personagens[vencedor].descricao;
    const ord = Object.entries(this.p).sort((a, b) => a[1] - b[1]);
    const nomes = { harry: "Harry", hermione: "Hermione", ron: "Ron" };
    const txt = ord.map(([k, v]) => `${nomes[k]} (${v})`).join(', ');
    this.r.resultScore.textContent = `Pontuações: ${txt}`;
    if (sortingHat && hatLine) {
      const fala = falasChapeu[vencedor] || `Vejo qualidades únicas... Você seria ${this.personagens[vencedor].nome}!`;
      speakHat(fala, 40);
    }
  }

  reiniciar() {
    this.reset();
    this.r.resultImg.removeAttribute('src');
    this.r.resultName.textContent = '';
    this.r.resultDesc.textContent = '';
    this.r.resultScore.textContent = '';
    this.r.result.classList.add("hidden");
    this.r.intro.classList.remove("hidden");
    this.r.quiz.classList.add("hidden");
    this.r.progressFill.style.width = '0%';
    cancelTalking();
    if (sortingHat) {
      sortingHat.classList.add("hidden");
    }
    if (hatLine) hatLine.textContent = '';
  }

  start() {
    this.i = 0;
    this.r.intro.classList.add("hidden");
    this.r.result.classList.add("hidden");
    this.r.quiz.classList.remove("hidden");
    this.updateProgress();
    this.mostrarPergunta();
  }
}

function typeText(el, text, speed = 18, onDone) {
  el.textContent = "";
  let i = 0;
  const t = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(t);
      if (typeof onDone === "function") onDone();
    }
  }, speed);
}

let _talkRAF = null;
let _talkStartTime = 0;

function startTalking() {
  cancelTalking();
  _talkStartTime = performance.now();

  const loop = (now) => {
    const t = (now - _talkStartTime) / 1000;
    const osc1 = Math.max(0, Math.sin(2.8 * Math.PI * t));
    const osc2 = Math.max(0, Math.sin(4.6 * Math.PI * t + 0.7));
    const syllable = Math.max(0, Math.sin(1.7 * Math.PI * t));
    const jitter = 0.18 * (Math.random() - 0.5);
    const base = 1.05 * osc1 + 0.65 * osc2;
    const shaped = (0.75 + 0.65 * syllable) * base + jitter;
    let open = Math.min(3.2, Math.max(0, shaped));
    open = Math.pow(open, 1.12);
    const hat = document.getElementById("sortingHat");
    if (hat) hat.style.setProperty("--mouth-open", open.toFixed(3));
    _talkRAF = requestAnimationFrame(loop);
  };

  _talkRAF = requestAnimationFrame(loop);
}

function cancelTalking() {
  if (_talkRAF) cancelAnimationFrame(_talkRAF);
  _talkRAF = null;
  const hat = document.getElementById("sortingHat");
  if (hat) hat.style.setProperty("--mouth-open", "0");
}

function speakHat(line, speed = 18) {
  const sortingHat = document.getElementById("sortingHat");
  const hatLine = document.getElementById("hatLine");
  if (!sortingHat || !hatLine) return;
  sortingHat.classList.remove("hidden");
  startTalking();
  typeText(hatLine, line, speed, () => {
    cancelTalking();
  });
}

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultImg = document.getElementById("resultImg");
const resultName = document.getElementById("resultName");
const resultDesc = document.getElementById("resultDesc");
const resultScore = document.getElementById("resultScore");
const progressFill = document.getElementById("progressFill");
const sortingHat = document.getElementById("sortingHat");
const hatLine = document.getElementById("hatLine");
const hatClose = document.getElementById("hatClose");

if (hatClose && sortingHat) {
  hatClose.addEventListener("click", function () {
    sortingHat.classList.add("hidden");
    cancelTalking();
    if (hatLine) hatLine.textContent = "";
  });
}

const app = new Quiz(personagens, perguntas, {
  intro, quiz, result, questionEl, optionsEl, nextBtn, resultImg, resultName, resultDesc, resultScore, progressFill
});

const startBtn = document.getElementById("startBtn");
if (startBtn) startBtn.addEventListener("click", function () { app.start(); });
if (nextBtn) nextBtn.addEventListener("click", function () { app.proximaPergunta(); });
const restartBtn = document.getElementById("restartBtn");
if (restartBtn) {
  restartBtn.addEventListener("click", () => {
    location.reload();
  });
}

const preloader = document.getElementById("preloader");
const preloaderStartBtn = document.getElementById("preloaderStartBtn");
if (preloader && preloaderStartBtn) {
  preloaderStartBtn.addEventListener("click", function () {
    preloader.classList.add("hidden");
    app.start();
  });
}

const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.7 + 0.3;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }
  draw() {
    ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

const particlesArray = [];
for (let i = 0; i < 100; i++) particlesArray.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(function (p) { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

window.addEventListener('resize', function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const elementosMoveis = [
  "pomo1", "pomo2", "pomo3", "bruxo1", "bruxo2", "bruxo3",
  "nuvem1", "nuvem2", "nuvem3", "dementador1", "dementador2", "dementador3"
].map(function (id) { return document.getElementById(id); }).filter(Boolean);

function moverAleatorioConstante(el) {
  const top = Math.random() * 90;
  const left = Math.random() * 90;
  const duracao = 4000 + Math.random() * 6000;
  el.style.transition = `top ${duracao}ms linear, left ${duracao}ms linear`;
  el.style.top = top + "%";
  el.style.left = left + "%";
  setTimeout(function () { moverAleatorioConstante(el); }, duracao);
}

elementosMoveis.forEach(function (el) {
  el.style.position = "absolute";
  el.style.transition = "top 6s linear, left 6s linear";
  moverAleatorioConstante(el);
});