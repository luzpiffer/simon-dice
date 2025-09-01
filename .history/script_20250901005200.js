const pads = Array.from(document.querySelectorAll('.pad'));
const startBtn = document.getElementById('start');
const levelEl = document.getElementById('level');
const bestEl = document.getElementById('best');
const hintEl = document.getElementById('hint');

const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modal-message");
const modalClose = document.getElementById("modal-close");

let sequence = [];
let playerSequence = [];
let level = 0;
let best = 0;
let waitingInput = false;

// 🎵 Audio
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioCtx();
const frequencies = [261, 293, 329, 349, 392, 440, 494, 523, 555, 587, 622, 659];

function playSound(index, duration=300){
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type="sine"; osc.frequency.value=frequencies[index];
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start();
    gain.gain.setValueAtTime(0.2,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+duration/1000);
    osc.stop(audioCtx.currentTime+duration/1000);
}

function flashPad(pad, id, ms=500){
    pad.classList.add('active');
    playSound(id, ms);
    setTimeout(()=> pad.classList.remove('active'), ms);
}

// Secuencia
function playSequence(){
    waitingInput=false;
    let delay=500;
    sequence.forEach((id,index)=>{
        setTimeout(()=>flashPad(pads[id], id), delay + index*700);
    });
    setTimeout(()=>{
        waitingInput=true;
        playerSequence=[];
        hintEl.textContent="¡Tu turno!";
    }, delay + sequence.length*700);
}

function nextRound(){
    level++;
    levelEl.textContent=level;
    sequence.push(Math.floor(Math.random()*pads.length));
    hintEl.textContent="Observa la secuencia...";
    playSequence();
}

function handleClick(e){
    if(!waitingInput) return;
    const id = parseInt(e.currentTarget.dataset.id);
    flashPad(e.currentTarget,id,300);
    playerSequence.push(id);

    const currentIndex = playerSequence.length-1;
    if(playerSequence[currentIndex] !== sequence[currentIndex]){
        waitingInput=false;
        best = Math.max(best, level-1);
        bestEl.textContent=best;
        showModal("¡Perdiste!");
        return;
    }

    if(playerSequence.length === sequence.length){
        waitingInput=false;
        if(level===20){ // ejemplo, ganaste al nivel 20
            best = Math.max(best, level);
            bestEl.textContent=best;
            showModal("¡Ganaste!");
        } else {
            hintEl.textContent="✅ Bien hecho. Siguiente nivel...";
            setTimeout(nextRound,1000);
        }
    }
}

pads.forEach(p=>p.addEventListener('click',handleClick));
startBtn.addEventListener('click',()=>{
    level=0; sequence=[]; hintEl.textContent="Comienza el juego...";
    nextRound();
});

// Modal
function showModal(msg){
    modalMessage.textContent=msg;
    modal.style.display="flex";
}
modalClose.addEventListener("click", ()=>{
    modal.style.display="none";
});

