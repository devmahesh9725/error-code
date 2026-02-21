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

const nums = [1, 2, 3, 4, 5];
const output = processNumbers(nums);
console.log(nums);
console.log(output);

module.exports = { sumAndDouble, processNumbers };
