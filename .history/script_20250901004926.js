const board = document.getElementById("game-board");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const levelText = document.getElementById("level");
const recordText = document.getElementById("record");

let sequence = [];
let playerSequence = [];
let level = 0;
let record = 0;
let canClick = false;

// Crear 12 botones dinámicamente
const totalButtons = 12;
for (let i = 0; i < totalButtons; i++) {
  const btn = document.createElement("button");
  btn.classList.add("button");
  btn.dataset.index = i;
  board.appendChild(btn);

  btn.addEventListener("click", () => handlePlayerClick(i));
}

const buttons = document.querySelectorAll(".button");

// Iniciar juego
startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);

function startGame() {
  sequence = [];
  level = 0;
  nextRound();
}

function resetGame() {
  sequence = [];
  playerSequence = [];
  level = 0;
  canClick = false;
  updateUI();
}

function nextRound() {
  level++;
  playerSequence = [];
  updateUI();

  // agregar un nuevo paso aleatorio
  const randomIndex = Math.floor(Math.random() * totalButtons);
  sequence.push(randomIndex);

  playSequence();
}

function playSequence() {
  canClick = false;
  let delay = 500;

  sequence.forEach((index, i) => {
    setTimeout(() => {
      flashButton(index);
    }, delay * (i + 1));
  });

  setTimeout(() => {
    canClick = true;
  }, delay * (sequence.length + 1));
}

function flashButton(index) {
  const btn = buttons[index];
  btn.classList.add("active");
  setTimeout(() => btn.classList.remove("active"), 300);
}

function handlePlayerClick(index) {
  if (!canClick) return;

  playerSequence.push(index);
  flashButton(index);

  // verificar si coincide con la secuencia
  const currentStep = playerSequence.length - 1;
  if (playerSequence[currentStep] !== sequence[currentStep]) {
    gameOver();
    return;
  }

  if (playerSequence.length === sequence.length) {
    setTimeout(nextRound, 800);
  }
}

function gameOver() {
  alert("¡Perdiste! Llegaste al nivel " + level);
  if (level > record) {
    record = level;
  }
  resetGame();
  updateUI();
}

function updateUI() {
  levelText.textContent = "Nivel: " + level;
  recordText.textContent = "Récord: " + record;
}

