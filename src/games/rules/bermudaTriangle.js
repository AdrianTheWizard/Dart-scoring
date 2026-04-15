import { calculateScore } from '../gameEngine';

export default {
  name: 'Bermuda Triangle',

  initGame(players) {
    return {
      players: players.map((name) => ({
        name,
        zones: { 12: false, 13: false, bull: false },
        score: 0
      })),
      currentPlayer: 0
    };
  },

  applyThrow(game, { number, multiplier }) {
    const next = JSON.parse(JSON.stringify(game));
    const player = next.players[next.currentPlayer];
    const hit = number === 12 || number === 13 || number === 25;

    if (hit) {
      if (number === 25) player.zones.bull = true;
      else player.zones[number] = true;
      player.score += calculateScore(number, multiplier);
    }

    next.currentPlayer = (next.currentPlayer + 1) % next.players.length;
    return next;
  },

  isGameOver(game) {
    return game.players.every((player) =>
      player.zones[12] && player.zones[13] && player.zones.bull
    );
  },

  getWinner(game) {
    return game.players.reduce((best, player) => {
      if (!best || player.score > best.score) return player;
      return best;
    }, null);
  },

  getPlayerSummary(player) {
    const closed = ['12', '13', 'bull'].filter((zone) => player.zones[zone]).join(', ') || 'None';
    return [`Score: ${player.score}`, `Closed: ${closed}`];
  }
};
