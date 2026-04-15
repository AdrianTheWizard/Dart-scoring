export default {
  name: 'Around The Clock',

  initGame(players) {
    return {
      players: players.map((name) => ({
        name,
        currentTarget: 1,
        finished: false
      })),
      currentPlayer: 0
    };
  },

  applyThrow(game, { number }) {
    const next = JSON.parse(JSON.stringify(game));
    const player = next.players[next.currentPlayer];

    if (!player.finished && number === player.currentTarget) {
      player.currentTarget += 1;
      if (player.currentTarget > 20) {
        player.finished = true;
      }
    }

    next.currentPlayer = (next.currentPlayer + 1) % next.players.length;
    return next;
  },

  isGameOver(game) {
    return game.players.every((player) => player.finished);
  },

  getWinner(game) {
    return game.players.find((player) => player.finished) || null;
  },

  getCurrentTarget(game) {
    const player = game.players[game.currentPlayer];
    return {
      number: player.currentTarget,
      allowedMultipliers: [1, 2, 3],
      label: `Hit ${player.currentTarget}`
    };
  }
};
