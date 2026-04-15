import { calculateScore } from '../gameEngine';

function createStandardGame(startingScore) {
  return {
    name: `${startingScore}`,
    initGame(players) {
      return {
        players: players.map((name) => ({ name, score: startingScore, finished: false })),
        currentPlayer: 0
      };
    },

    applyThrow(game, { number, multiplier }) {
      const next = JSON.parse(JSON.stringify(game));
      const player = next.players[next.currentPlayer];
      if (player.finished) return next;

      const points = calculateScore(number, multiplier);
      const remaining = player.score - points;

      if (remaining === 0) {
        player.score = 0;
        player.finished = true;
      } else if (remaining > 0) {
        player.score = remaining;
      }

      next.currentPlayer = (next.currentPlayer + 1) % next.players.length;
      return next;
    },

    isGameOver(game) {
      return game.players.some((p) => p.finished);
    },

    getWinner(game) {
      return game.players.find((p) => p.finished) || null;
    },

    getCurrentTarget(game) {
      const player = game.players[game.currentPlayer];
      return {
        type: 'any',
        allowedMultipliers: [1, 2, 3],
        label: `Score ${player.score} remaining`
      };
    }
  };
}

export default createStandardGame;
