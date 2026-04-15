export function calculateScore(number, multiplier) {
  if (number === 25) return multiplier === 2 ? 50 : 25;
  return number * multiplier;
}

export function nextPlayer(game) {
  return {
    ...game,
    currentPlayer: (game.currentPlayer + 1) % game.players.length
  };
}

export function cloneGame(game) {
  return JSON.parse(JSON.stringify(game));
}
