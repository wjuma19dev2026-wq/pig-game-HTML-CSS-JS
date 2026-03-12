import roll from './roll.js'

let score0El = document.querySelector('#score--0')
let score1El = document.querySelector('#score--1')
let btnNewEl = document.querySelector('.btn--new')
let btnRollEl = document.querySelector('.btn--roll')
let btnHoldEl = document.querySelector('.btn--hold')
let diceEl = document.querySelector('.dice')

/**
 * Initial state
 * @type { {currentScore: number}  } state Este es el estado inicial de la aplicacion
 */
const state = {
  currentScore: 0,
}

diceEl.classList.add('hide')
score0El.textContent = '0'
score1El.textContent = '0'

// TODO: DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  // rollProccess
  btnRollEl.addEventListener('click', () => roll(diceEl, state))
})
