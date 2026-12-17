'use script';

const score0Element = document.querySelector('#score--0');
const score1Element = document.getElementById('score--1');
const current0Element = document.getElementById('current--0');
const current1Element = document.getElementById('current--1');
const player1Element = document.querySelector('.player--1');
const player0Element = document.querySelector('.player--0');
const diceElement = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const playerWinnerMsg = document.getElementById('player--winner-text');

//Starting conditions
// score0Element.textContent = 0;
// score1Element.textContent = 0;
// diceElement.classList.add('hidden');

// const scores = [0, 0];
// let currentScore = 0;
// let activePlayer = 0;
// let playing = true;

// const switchPlayer = function () {
//   document.getElementById(`current--${activePlayer}`).textContent = 0;
//   currentScore = 0;
//   activePlayer = activePlayer === 0 ? 1 : 0;
//   player0Element.classList.toggle('player--active');
//   player1Element.classList.toggle('player--active');
// };

// btnRoll.addEventListener('click', function () {
//   if (playing) {
//     //Generating a random dice roll
//     const dice = Math.trunc(Math.random() * 6) + 1;
//     const formats = {
//       1: 'png',
//       2: 'png',
//       3: 'png',
//       4: 'jpeg',
//       5: 'jpeg',
//       6: 'png',
//     };

//     //Display dice
//     diceElement.classList.remove('hidden');
//     diceElement.src = `assets/dice${dice}.${formats[dice]}`;

//     //Check for rolled 1
//     if (dice !== 1) {
//       // Add dice to current score
//       currentScore = currentScore + dice;
//       document.getElementById(`current--${activePlayer}`).textContent =
//         currentScore;
//     } else {
//       // Switch to next player
//       switchPlayer();
//     }
//   }
// });

// btnHold.addEventListener('click', function () {
//   if (playing) {
//     scores[activePlayer] += currentScore;

//     document.getElementById(`score--${activePlayer}`).textContent =
//       scores[activePlayer];

//     if (scores[activePlayer] >= 20) {
//       playing = false;
//       diceElement.classList.add('hidden');
//       document
//         .querySelector(`.player--${activePlayer}`)
//         .classList.add('player--winner');
//       document
//         .querySelector(`.player--${activePlayer}`)
//         .classList.remove('player--active');
//     } else {
//       switchPlayer();
//     }
//   }
// });

//starting conditions

let scores, activePlayer, currentScore, playing;

const initialization = function () {
  scores = [0, 0];
  activePlayer = 0;
  currentScore = 0;
  playing = true;

  score0Element.textContent = 0;
  score1Element.textContent = 0;
  current0Element.textContent = 0;
  current1Element.textContent = 0;

  diceElement.classList.add('hidden');
  player0Element.classList.add('player--active');
  player1Element.classList.remove('player--active');
  player0Element.classList.remove('player--winner');
  player1Element.classList.remove('player--winner');
  playerWinnerMsg.textContent = '';
  playerWinnerMsg.classList.add('hidden');
};

initialization();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent =
    currentScore;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0Element.classList.toggle('player--active');
  player1Element.classList.toggle('player--active');
};

btnRoll.addEventListener('click', function () {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1;
    const format = {
      1: 'png',
      2: 'png',
      3: 'png',
      4: 'jpeg',
      5: 'jpeg',
      6: 'png',
    };

    diceElement.classList.remove('hidden');
    diceElement.src = `assets/dice${dice}.${format[dice]}`;

    if (dice !== 1) {
      currentScore = currentScore + dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      currentScore = 0;
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    scores[activePlayer] += currentScore;

    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    if (scores[activePlayer] >= 100) {
      playing = false;
      diceElement.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
      playerWinnerMsg.classList.remove('hidden');
      playerWinnerMsg.textContent = `${
        document.getElementById(`name--${activePlayer}`).textContent
      } won!`;
    } else {
      currentScore = 0;
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', initialization);
