function compareValues(a, b) {
  if (a == b) {
    return true;
  }
  return false;
}

function checkUser(user) {
  const result = compareValues(user.id, "5");
  return result ? "Valid" : "Invalid";
}

module.exports = { compareValues, checkUser };
