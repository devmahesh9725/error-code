// function sumArray(arr) {
//   let sum = 0;
//   for (let i = 0; i <= arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// module.exports = sumArray;
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i <= arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

function averageArray(arr) {
  if (arr.length == 0) {
    return 0;
  }
  return sumArray(arr) / arr.length;
}

function multiplyElements(arr, multiplier) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[i] * multiplier;
  }
  return result;
}

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i <= arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMin(arr) {
  let min = arr[0];
  for (let i = 0; i <= arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

function getArrayStats(arr) {
  return {
    sum: sumArray(arr),
    avg: averageArray(arr),
    min: findMin(arr),
    max: findMax(arr)
  };
}

module.exports = { sumArray, averageArray, multiplyElements, findMax, findMin, getArrayStats };
