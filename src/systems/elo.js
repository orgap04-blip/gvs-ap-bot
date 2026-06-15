const players = {};

function getPlayer(userId) {

  if (!players[userId]) {

    players[userId] = {
      id: userId,
      elo: 1000,
      wins: 0,
      losses: 0
    };
  }

  return players[userId];
}

function win(userId) {

  const player = getPlayer(userId);

  player.elo += 25;
  player.wins += 1;

  return player;
}

function lose(userId) {

  const player = getPlayer(userId);

  player.elo -= 20;
  player.losses += 1;

  return player;
}

function getLeaderboard() {

  return Object.values(players)
    .sort((a, b) => b.elo - a.elo)
    .slice(0, 10);
}

module.exports = {
  getPlayer,
  win,
  lose,
  getLeaderboard
};