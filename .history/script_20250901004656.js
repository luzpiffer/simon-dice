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

// 🎵 Web Audio API para sonidos
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioCtx();

// tonos distintos para cada botón
const frequencies = [261, 293, 329, 349, 392, 440, 494, 523]; // notas C4–C5

function playSound(index, duration = 300) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = frequencies[index];
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration/1000);
  osc.stop(audioCtx.currentTime + duration/1000);
}

// ilumina + sonido
function flashPad(pad, id, ms = 500) {
  pad.classList.add('active');
  playSound(id, ms);
  setTimeout(() => pad.classList.remove('active'), ms);
}

// muestra la secuencia
function playSequence() {
  waitingInput = false;
  let delay = 500;
  sequence.forEach((id, index) => {
    setTimeout(() => {
      flashPad(pads[id], id);
    }, delay + index * 700);
  });
  setTimeout(() => {
    waitingInput = true;
    playerSequence = [];
    hintEl.textContent = "¡Tu turno!";
  }, delay + sequence.length * 700);
}

// nueva ronda
function nextRound() {
  level++;
  levelEl.textContent = level;
  sequence.push(Math.floor(Math.random() * pads.length));
  hintEl.textContent = "Observa la secuencia...";
  playSequence();
}

// clic del jugador
function onPadClick(e) {
  if (!waitingInput) return;
  const id = parseInt(e.currentTarget.dataset.id);
  flashPad(e.currentTarget, id, 300);
  playerSequence.push(id);

  const currentIndex = playerSequence.length - 1;
  if (playerSequence[currentIndex] !== sequence[currentIndex]) {
    hintEl.textContent = "❌ Error. Reinicia el juego.";
    waitingInput = false;
    best = Math.max(best, level);
    bestEl.textContent = best;
    return;
  }

  if (playerSequence.length === sequence.length) {
    hintEl.textContent = "✅ Bien hecho. Siguiente nivel...";
    waitingInput = false;
    setTimeout(nextRound, 1000);
  }
}

// iniciar juego
function startGame() {
  level = 0;
  sequence = [];
  hintEl.textContent = "Comienza el juego...";
  nextRound();
}

pads.forEach(p => p.addEventListener('click', onPadClick));
startBtn.addEventListener('click', startGame);

