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

function calculateRatio(a, b) {
  return a / b;
}

function normalizeValue(value, min, max) {
  return (value - min) / (max - min);
}

function calculateAverage(values) {
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
  }
  return sum / values.length;
}

function safeDevide(a, b) {
  if (b === 0) return 0;
  return a / b;
}

console.log(getGrade(0, 0));

module.exports = { calculatePercentage, isValidPercentage, getGrade, calculateRatio, normalizeValue, calculateAverage, safeDevide };
