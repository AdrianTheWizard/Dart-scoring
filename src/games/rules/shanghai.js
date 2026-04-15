import { calculateScore } from '../gameEngine';

const numbers = Array.from({ length: 20 }, (_, index) => index + 1);

export default {
  name: 'Shanghai',

  initGame(players) {
    return {
      players: players.map((name) => ({
        name,
        score: 0,
        currentTurnHits: []
      })),
      currentPlayer: 0,
      currentNumberIndex: 0,
      turnThrows: 0
    };
  },

  applyThrow(game, { number, multiplier }) {
    const next = JSON.parse(JSON.stringify(game));
    const target = numbers[next.currentNumberIndex];
    const player = next.players[next.currentPlayer];
    const points = calculateScore(number, multiplier);
    const isTargetHit = number === target;

    if (isTargetHit) {
      player.score += multiplier;
      player.currentTurnHits.push(multiplier);
    }

    next.turnThrows += 1;

    if (next.turnThrows >= 3) {
      const hasShanghai = [1, 2, 3].every((value) => player.currentTurnHits.includes(value));
      if (hasShanghai) {
        player.score += 50;
        player.shanghaiWin = true;
      }
      player.currentTurnHits = [];
      next.turnThrows = 0;
      next.currentPlayer = (next.currentPlayer + 1) % next.players.length;

      if (next.currentPlayer === 0) {
        next.currentNumberIndex = Math.min(next.currentNumberIndex + 1, numbers.length - 1);
      }
    }

    return next;
  },

  isGameOver(game) {
    return game.players.some((player) => player.shanghaiWin) || game.currentNumberIndex >= numbers.length - 1 && game.turnThrows === 0 && game.currentPlayer === 0;
  },

  getWinner(game) {
    const winner = game.players.find((player) => player.shanghaiWin);
    if (winner) return winner;
    return game.players.reduce((best, player) => {
      if (!best || player.score > best.score) return player;
      return best;
    }, null);
  },

  getCurrentTarget(game) {
    const target = numbers[game.currentNumberIndex];
    return {
      number: target,
      allowedMultipliers: [1, 2, 3],
      label: `Shanghai target: ${target}`
    };
  },

  getRoundLabel(game) {
    const target = numbers[game.currentNumberIndex];
    return `Current number: ${target}`;
  }
};
