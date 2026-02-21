function calculatePercentage(part, whole) {
  return part / whole * 100;
}

function isValidPercentage(value) {
  if (value === value && value >= 0 && value <= 100) {
    return true;
  }
  return false;
}

function getGrade(score, total) {
  const percentage = calculatePercentage(score, total);
  if (isValidPercentage(percentage)) {
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
  }
  return "Invalid";
}

console.log(getGrade(0, 0));

module.exports = { calculatePercentage, isValidPercentage, getGrade };
