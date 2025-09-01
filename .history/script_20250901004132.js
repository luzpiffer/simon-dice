const board = document.getElementById('board');
const pads = Array.from(document.querySelectorAll('.pad'));
const startBtn = document.getElementById('start');
const levelEl = document.getElementById('level');
const bestEl = document.getElementById('best');
const hintEl = document.getElementById('hint');

let best = 0; // lo usaremos en pasos siguientes

// Efecto de "iluminar" un pad por un rato
function flashPad(el, ms = 250) {
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), ms);
}

// Manejar clicks del usuario
function onPadClick(e) {
  const pad = e.currentTarget;
  const color = pad.dataset.color;
  flashPad(pad);
  hintEl.textContent = `Click detectado: ${color}`;
  // En el siguiente paso, estos clicks se compararán contra la secuencia.
}

pads.forEach(p => p.addEventListener('click', onPadClick));

// Botón iniciar (por ahora sólo resetea visualmente el nivel)
startBtn.addEventListener('click', () => {
  levelEl.textContent = '0';
  hintEl.textContent = '¡Listo! En el siguiente paso generamos la secuencia.';
  // En el Paso 2 vamos a generar y reproducir una secuencia.
});
