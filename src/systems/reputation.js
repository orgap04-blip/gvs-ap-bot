const reputation = {};

function getRep(userId) {

  if (!reputation[userId]) {
    reputation[userId] = 100;
  }

  return reputation[userId];
}

function removeRep(userId) {

  if (!reputation[userId]) {
    reputation[userId] = 100;
  }

  reputation[userId] -= 5;
}

module.exports = {
  getRep,
  removeRep
};