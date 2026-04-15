import { calculateScore } from '../gameEngine';

const rounds = [
  { number: 20, multiplier: 1, label: '20' },
  { number: 16, multiplier: 1, label: '16' },
  { number: 7, multiplier: 2, label: 'Double 7' },
  { number: 14, multiplier: 1, label: '14' },
  { number: 17, multiplier: 1, label: '17' },
  { number: 19, multiplier: 1, label: '19' },
  { number: 25, multiplier: 1, label: '25' },
  { number: 25, multiplier: 2, label: 'Bull' }
];

export default {
  name: 'Halve-It',

  initGame(players) {
    return {
      players: players.map((name) => ({ name, score: 0 })),
      currentPlayer: 0,
      currentRound: 0
    };
  },

  applyThrow(game, { number, multiplier }) {
    const next = JSON.parse(JSON.stringify(game));
    const player = next.players[next.currentPlayer];
    const round = rounds[next.currentRound];
    const hit = number === round.number && multiplier === round.multiplier;

    if (hit) {
      player.score += calculateScore(number, multiplier);
    } else {
      player.score = Math.floor(player.score / 2);
    }

    next.currentPlayer = (next.currentPlayer + 1) % next.players.length;
    if (next.currentPlayer === 0) {
      next.currentRound = Math.min(next.currentRound + 1, rounds.length - 1);
    }

    return next;
  },

  isGameOver(game) {
    return game.currentRound >= rounds.length;
  },

  getWinner(game) {
    return game.players.reduce((best, player) => {
      if (!best || player.score > best.score) return player;
      return best;
    }, null);
  },

  getCurrentTarget(game) {
    const round = rounds[Math.min(game.currentRound, rounds.length - 1)];
    return round ? `Round: ${round.label}` : 'Finished';
  }
};
