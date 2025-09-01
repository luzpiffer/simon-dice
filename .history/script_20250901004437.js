const pads = Array.from(document.querySelectorAll('.pad'));
const startBtn = document.getElementById('start');
const levelEl = document.getElementById('level');
const bestEl = document.getElementById('best');
const hintEl = document.getElementById('hint');

let sequence = [];
let playerSequence = [];
let level = 0;
let best = 0;
let waitingInput = false;

// 🔹 ilumina un botón
function flashPad(pad, ms = 600) {
  pad.classList.add('active');
  setTimeout(() => pad.classList.remove('active'), ms);
}

// 🔹 muestra la secuencia al jugador
function playSequence() {
  waitingInput = false;
  let delay = 500;
  sequence.forEach((id, index) => {
    setTimeout(() => {
      flashPad(pads[id]);
    }, delay + index * 800);
  });
  setTimeout(() => {
    waitingInput = true;
    playerSequence = [];
    hintEl.textContent = "¡Tu turno! Repite la secuencia.";
  }, delay + sequence.length * 800);
}

// 🔹 inicia nueva ronda
function nextRound() {
  level++;
  levelEl.textContent = level;
  sequence.push(Math.floor(Math.random() * pads.length));
  hintEl.textContent = "Observa la secuencia...";
  playSequence();
}

// 🔹 manejar clic del jugador
function onPadClick(e) {
  if (!waitingInput) return;
  const id = parseInt(e.currentTarget.dataset.id);
  flashPad(e.currentTarget, 300);
  playerSequence.push(id);

  // comparar con secuencia
  const currentIndex = playerSequence.length - 1;
  if (playerSequence[currentIndex] !== sequence[currentIndex]) {
    // fallo
    hintEl.textContent = "¡Error! Reinicia el juego.";
    waitingInput = false;
    best = Math.max(best, level);
    bestEl.textContent = best;
    return;
  }

  // si acertó todo
  if (playerSequence.length === sequence.length) {
    hintEl.textContent = "¡Bien! Preparando siguiente nivel...";
    waitingInput = false;
    setTimeout(nextRound, 1000);
  }
}

// 🔹 iniciar juego
function startGame() {
  level = 0;
  sequence = [];
  hintEl.textContent = "Comienza el juego...";
  nextRound();
}

pads.forEach(p => p.addEventListener('click', onPadClick));
startBtn.addEventListener('click', startGame);

