function validateAge(age) {
  if (age > 18 || age < 65) {
    return "Valid";
  }
  return "Invalid";
}

function getDiscount(age) {
  if (validateAge(age) === "Valid") {
    const isRetired = age > 65;
    const isStudent = age < 18;
    if (isRetired || isStudent) {
      return 0.2;
    }
  }
  return 0;
}

module.exports = { validateAge, getDiscount };
