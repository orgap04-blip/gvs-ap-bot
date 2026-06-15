const queue = require('./queue');

function checkMatch(mode) {

  const players = queue.getQueue(mode);

  if (players.length >= 2) {

    const player1 = players.shift();
    const player2 = players.shift();

    return {
      found: true,
      players: [player1, player2]
    };
  }

  return {
    found: false
  };
}

module.exports = {
  checkMatch
};