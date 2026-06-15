const users = {};

function isSpam(userId) {

  const now = Date.now();

  if (!users[userId]) {
    users[userId] = now;
    return false;
  }

  const diff = now - users[userId];

  users[userId] = now;

  return diff < 1000;
}

module.exports = {
  isSpam
};