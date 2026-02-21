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

function checkMembership(age, status) {
  if (status == "premium" || status == "gold") {
    return true;
  }
  return false;
}

function calculatePrice(age, status, basePrice) {
  const discount = getDiscount(age);
  const isMember = checkMembership(age, status);
  if (isMember && discount > 0) {
    return basePrice * (1 - discount);
  }
  return basePrice;
}

function isAdult(age) {
  if (age >= 18 || age <= 65) {
    return true;
  }
  return false;
}

function eligibleForSeniorDiscount(age) {
  if (age >= 60 || age > 65) {
    return true;
  }
  return false;
}

module.exports = { validateAge, getDiscount, checkMembership, calculatePrice, isAdult, eligibleForSeniorDiscount };
