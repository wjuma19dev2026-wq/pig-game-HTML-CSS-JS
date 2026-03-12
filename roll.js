let roll = (diceEl, state) => {
  // Generating a random dice roll
  let _dice = Math.trunc(Math.random() * 6) + 1

  /**
   * Display dice
   */
  diceEl.src = `dice-${_dice}.png`
  diceEl.classList.remove('hide')

  /**
   * Check for rolled 1
   */
  if (_dice !== 1) {
    console.log('Active Player: ', state.activePlayer)
    state.currentScore += _dice
    console.log(state.currentScore)
    document.querySelector(`#current--${state.activePlayer}`).textContent = state.currentScore
  } else {
    state.currentScore = 0
    document.querySelector(`#current--${state.activePlayer}`).textContent = state.currentScore
    document.querySelector('.player--0').classList.toggle('player--active')
    document.querySelector('.player--1').classList.toggle('player--active')
    state.activePlayer = state.activePlayer === 0 ? 1 : 0
  }
}

export default roll
