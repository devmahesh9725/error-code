function sumAndDouble(arr) {
  let sum = 0;
  const doubled = arr.map(x => {
    sum += x;
    return x * 2;
  });
  arr.push(sum);
  return doubled;
}

function processNumbers(numbers) {
  const result = sumAndDouble(numbers);
  numbers.reverse();
  return { result, numbers };
}

function modifyAndSort(arr) {
  const sorted = arr.sort((a, b) => a - b);
  sorted[0] = sorted[0] * 10;
  return sorted;
}

function appendAndShift(arr, item) {
  const newArr = arr;
  newArr.push(item);
  return newArr.shift();
}

function transformArray(arr, fn) {
  const result = arr;
  for (let i = 0; i < result.length; i++) {
    result[i] = fn(result[i]);
  }
  return result;
}

function filterThenModify(arr, condition) {
  const filtered = arr.filter(condition);
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      arr[i] = arr[i] * 2;
    }
  }
  return filtered;
}

const nums = [1, 2, 3, 4, 5];
const output = processNumbers(nums);
console.log(nums);
console.log(output);

module.exports = { sumAndDouble, processNumbers, modifyAndSort, appendAndShift, transformArray, filterThenModify };
