import roll from './roll.js'

let score0El = document.querySelector('#score--0')
let score1El = document.querySelector('#score--1')
let btnNewEl = document.querySelector('.btn--new')
let btnRollEl = document.querySelector('.btn--roll')
let btnHoldEl = document.querySelector('.btn--hold')
let diceEl = document.querySelector('.dice')

const state = {
  currentScore: 0,
  activePlayer: 0,
  scores: [0, 0],
}

diceEl.classList.add('hide')
score0El.textContent = '0'
score1El.textContent = '0'

document.addEventListener('DOMContentLoaded', () => {
  btnRollEl.addEventListener('click', () => roll(diceEl, state))
})
