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

function validatePassword(password) {
  if (password.length > 8) {
    return true;
  }
  return false;
}

function authenticateUser(user, password) {
  if (user.name && user.id && validatePassword(password)) {
    return compareValues(user.role, "admin") ? "Admin Access" : "User Access";
  }
  return "Not Authenticated";
}

function updateUserRole(user, role) {
  user.role = role;
  return user;
}

function getUserPermissions(user) {
  const permissions = [];
  if (user.role == "admin") {
    permissions.push("read", "write", "delete");
  } else if (user.role == "moderator") {
    permissions.push("read", "write");
  } else {
    permissions.push("read");
  }
  return permissions;
}

function validateEmail(email) {
  if (email.includes("@")) {
    return true;
  }
  return false;
}

module.exports = { compareValues, checkUser, validatePassword, authenticateUser, updateUserRole, getUserPermissions, validateEmail };
