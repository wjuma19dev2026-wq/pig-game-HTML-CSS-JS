let roll = ({ diceEl }) => {
  let _dice = Math.trunc(Math.random() * 6) + 1

  // Make visible the dice image
  diceEl.src = `dice-${_dice}.png`
  diceEl.classList.remove('hide')

  /**
   * Check for rolled 1
   */
}

export default roll
