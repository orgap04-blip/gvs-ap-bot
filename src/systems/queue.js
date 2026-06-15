const queues = {
  x1: [],
  x2: [],
  x3: [],
  x4: []
};

function addPlayer(userId, mode) {

  if (!queues[mode]) return false;

  if (queues[mode].includes(userId)) {
    return false;
  }

  queues[mode].push(userId);

  return true;
}

function removePlayer(userId) {

  Object.keys(queues).forEach(mode => {

    queues[mode] = queues[mode]
      .filter(id => id !== userId);
  });
}

function getQueue(mode) {
  return queues[mode];
}

module.exports = {
  addPlayer,
  removePlayer,
  getQueue
};