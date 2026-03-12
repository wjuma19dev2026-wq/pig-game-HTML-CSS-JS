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
    state.currentScore = state.currentScore + _dice
    console.log(state.currentScore)
    document.querySelector('#current--0').textContent = state.currentScore
  } else {
    // Switch to next player
  }
}

export default roll
