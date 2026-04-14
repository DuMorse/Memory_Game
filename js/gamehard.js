const imagePairs = [
  { id: 'adria', img: './img/adria2.png' },
  { id: 'adria', img: './img/esporteadria.png' },
  { id: 'anaduda', img: './img/anaduda2.png' },
  { id: 'anaduda', img: './img/esporteanaduda.png' },
  { id: 'bia', img: './img/bia2.png' },
  { id: 'bia', img: './img/esportebia.png' },
  { id: 'biaf', img: './img/biaf2.png' },
  { id: 'biaf', img: './img/esportebiaf.png' },
  { id: 'carol', img: './img/carol2.png' },
  { id: 'carol', img: './img/esportecarol.png' },
  { id: 'thaisa', img: './img/thaisa2.png' },
  { id: 'thaisa', img: './img/esportethaisa.png' },
  { id: 'tati', img: './img/tati2.png' },
  { id: 'tati', img: './img/esportetati.png' },
  { id: 'rebeca', img: './img/rebeca2.png' },
  { id: 'rebeca', img: './img/esporterebeca.png' },
  { id: 'rayssa', img: './img/rayssa2.png' },
  { id: 'rayssa', img: './img/esporterayssa.png' },
  { id: 'marta', img: './img/marta2.png' },
  { id: 'marta', img: './img/esportemarta.png' },
];

const rows = 4, cols = 5;
const flipBackDelay = 800;

const selectedPairs = imagePairs
  .sort(() => Math.random() - 0.5)
  .slice(0, (rows * cols));

const deck = [...selectedPairs].sort(() => Math.random() - 0.5);

const board = document.getElementById('board');
const timerEl = document.getElementById('timer');

let first = null, lock = false, matches = 0, moviment = 0;

deck.forEach(({ id, img }) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.pairId = id;

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-face card-front" style="background-image:url('${img}')"></div>
      <div class="card-face card-back"></div>
    </div>`;
  board.appendChild(card);
});

board.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (!card || lock || card.classList.contains('flipped')) return;

  card.classList.add('flipped');

  if (!first) {
    first = card;
    moviment++;
    atualizarmoviment();
  } else {
    lock = true;

    const match = first.dataset.pairId === card.dataset.pairId;

    if (match) {
      matches += 2;
      updateScore();
      resetTurn();
      if (matches === deck.length) victory();
    } else {
      setTimeout(() => {
        first.classList.remove('flipped');
        card.classList.remove('flipped');
        resetTurn();
      }, flipBackDelay);
    }
  }
});

function resetTurn() {
  first = null;
  lock = false;
}

function updateScore() {
}

function atualizarmoviment() {
  document.getElementById('moviment').innerText = "Movimentos: " + moviment;
}

let seconds = 0;
const tick = setInterval(() => {
  seconds++;
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  timerEl.textContent = `${m}:${s}`;
}, 1000);


function victory() {
  setTimeout(() => {

    clearInterval(tick);

    const apelido = localStorage.getItem("apelido") || "Anônimo";

    let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

    // 🔥 pega resultado do easy
    let resultado = JSON.parse(localStorage.getItem("resultadoAtual"));

    let totalMovimentos = moviment;
    let totalTempo = seconds;

    if (resultado) {
      totalMovimentos += resultado.movimentos;
      totalTempo += resultado.tempo;
    }

    // 🔥 salva resultado FINAL (easy + hard)
    ranking.push({
      nome: apelido,
      movimentos: totalMovimentos,
      tempo: totalTempo
    });

    // ordena
    ranking.sort((a, b) => {
      if (a.movimentos !== b.movimentos) {
        return a.movimentos - b.movimentos;
      }
      return a.tempo - b.tempo;
    });

    ranking = ranking.slice(0, 10);

    localStorage.setItem("ranking", JSON.stringify(ranking));

    // limpa temporário
    localStorage.removeItem("resultadoAtual");

    localStorage.setItem('origem', 'jogo-dificil');

    // 🚀 vai pro placar
    window.location.href = "placar.html";

  }, 1000);
}