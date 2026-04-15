import { calculateScore } from '../gameEngine';

const targets = [15, 16, 17, 18, 19, 20, 25];

export default {
  name: 'Cut-Throat Cricket',

  initGame(players) {
    return {
      players: players.map((name) => ({
        name,
        score: 0,
        hits: targets.reduce((acc, target) => ({ ...acc, [target]: 0 }), {})
      })),
      currentPlayer: 0
    };
  },

  applyThrow(game, { number, multiplier }) {
    const next = JSON.parse(JSON.stringify(game));
    const player = next.players[next.currentPlayer];
    const points = calculateScore(number, multiplier);

    if (targets.includes(number)) {
      const currentHits = player.hits[number];
      const newHits = Math.min(3, currentHits + multiplier);
      const scored = newHits - currentHits;
      player.hits[number] = newHits;

      const closed = newHits >= 3;
      if (closed) {
        next.players.forEach((opponent, idx) => {
          if (idx !== next.currentPlayer && opponent.hits[number] < 3) {
            opponent.score += points;
          }
        });
      }
    }

    next.currentPlayer = (next.currentPlayer + 1) % next.players.length;
    return next;
  },

  isGameOver(game) {
    return game.players.every((player) =>
      targets.every((target) => player.hits[target] >= 3)
    );
  },

  getWinner(game) {
    return game.players.reduce((best, player) => {
      if (!best || player.score < best.score) return player;
      return best;
    }, null);
  },

  getCurrentTarget(game) {
    const player = game.players[game.currentPlayer];
    const openTargets = targets
      .filter((target) => player.hits[target] < 3)
      .map((target) => ({ number: target, allowedMultipliers: [1, 2, 3], label: `Hit ${target === 25 ? 'Bull' : target}` }));

    if (openTargets.length === 0) {
      return { type: 'any', allowedMultipliers: [1, 2, 3], label: 'All targets closed' };
    }

    return { type: 'multi', targets: openTargets, label: 'Close remaining Cut-Throat targets' };
  },

  getPlayerSummary(player) {
    const closed = targets.filter((target) => player.hits[target] >= 3).join(', ') || 'None';
    return [`Score: ${player.score}`, `Closed: ${closed}`];
  }
};
