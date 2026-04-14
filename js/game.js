


function mostrarMensagem(texto) {
  const msg = document.getElementById('mensagem-par');
  msg.textContent = texto;
  msg.classList.remove('escondido');
  setTimeout(() => {
    msg.classList.add('escondido');
  }, 3000);
}

const mensagens = {
  'adria1.png': 'Ádria Santos (Atletismo) Ganhou  quatro medalhas de ouro, oito medalhas de prata e uma de bronze no atletismo mesmo perdendo a visão aos poucos por causa de uma doença degenerativa, até ficar completamente cega em 1994.',
  'bia1.png': 'Bia Souza (Judô) Conquistou a primeira medalha de ouro do Brasil no judô nos Jogos Olímpicos Paris 2024 na categoria feminina +78kg no judô.',
  'anaduda1.png': 'Ana Patrícia e Duda (Vôlei de praia) Conquistaram a glória olímpica com o ouro no vôlei de praia feminino em Paris 2024',
  'biaf1.png': 'Bia Ferreira (Boxe)Bicampeã de boxe em Jogos Pan-Americanos, Bia Ferreira ainda soma dois títulos mundiais na modalidade olímpica, em 2019 e 2023',
  'carol1.png': 'Carol Santiago (Natação)Uma nadadora paralímpica brasileira que conquistou três ouros (50 metros livre, 100 metros livre e 100 metros peito), uma prata (revezamento 4x100 metros livre misto 49 pontos) e um bronze (100 metros costas).',
  'marta1.png': 'Marta Vieira (futebol) Ela tem seis prêmios de melhor jogadora do mundo (maior vencedora) Maior artilheira da história das Copas do Mundo (17 gols) Maior artilheira da história da seleção brasileira (122 gols)v Duas medalhas de prata nas Olimpíadas (2004 e 2008)',
  'rayssa1.png': 'Rayssa Leal (Skate) Uma skatista brasileira que já conquistou vários títulos, incluindo o tricampeonato do SLS Super Crown, dois títulos mundiais e duas medalhas olímpicas. ',
  'rebeca1.png': 'Rebeca Andrade (Ginástica Artística) Uma ginasta brasileira que já conquistou medalhas de ouro, prata e bronze em competições olímpicas e mundiais',
  'tati1.png': 'Tati Weston-Webb (Surfe) A surfista brasileira conquistou a medalha de prata no surfe feminino nos Jogos Olímpicos de Paris 2024. Esta foi a primeira medalha olímpica do surfe feminino brasileiro. ',
  'thaisa1.png': 'Thaísa Menezes (vôlei feminino) Com dois ouros olímpicos, em Pequim 2008 e Londres 2012, além de uma prata e um bronze em Mundiais, a central de 37 anos e 1,96m atravessou gerações para se tornar uma gigante do voleibol nacional e internacional.',

};

const sons = {
  'anaduda1.png': new Audio('./img/audios/anaduda.mp3'),
  'bia1.png': new Audio('./img/audios/bia.mp3'),
  'biaf1.png': new Audio('./img/audios/biaf.mp3'),
  'carol1.png': new Audio('./img/audios/carol.mp3'),
  'marta1.png': new Audio('./img/audios/marta.mp3'),
  'rayssa1.png': new Audio('./img/audios/rayssa.mp3'),
  'rebeca1.png': new Audio('./img/audios/rebeca.mp3'),
  'tati1.png': new Audio('./img/audios/tati.mp3'),
  'thaisa1.png': new Audio('./img/audios/thaisa.mp3'),
  'adria1.png': new Audio('./img/audios/adria.mp3')



};



const nomes = Object.keys(mensagens);
const deckBase = nomes.map(nome => `./img/${nome}`);

let deck = [...deckBase, ...deckBase].sort(() => Math.random() - 0.5);

const board = document.getElementById('board');
const timerEl = document.getElementById('timer');

let first = null, lock = false, matches = 0, moviment = 0;

deck.forEach(src => {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.image = src;
  card.innerHTML = `
    <div class="card-inner">
      <div class="card-face card-front" style="background-image:url('${src}')"></div>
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

    const img1 = first.dataset.image.split('/').pop();
    const img2 = card.dataset.image.split('/').pop();

    if (img1 === img2) {
      const mensagem = mensagens[img1] || ' ';
      mostrarMensagem(mensagem);

      if(sons[img1]) {
        sons[img1].play();
      }
      matches += 2;
      resetTurn();

      if (matches === deck.length) {
        setTimeout(() => {
          victory();
        }, 1500);
      }

    } else {
      setTimeout(() => {
        first.classList.remove('flipped');
        card.classList.remove('flipped');
        resetTurn();
      }, 800);
    }
  }
});

function resetTurn() {
  first = null;
  lock = false;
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
  clearInterval(tick);

  const apelido = localStorage.getItem("apelido") || "Anônimo";

  localStorage.setItem("resultadoAtual", JSON.stringify({
    nome: apelido,
    movimentos: moviment,
    tempo: seconds
  }));

  localStorage.setItem('origem', 'jogo-facil');

  window.location.href = "modo2.html";
}
