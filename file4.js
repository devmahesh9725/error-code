function removeDuplicates(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        arr.splice(j, 1);
      }
    }
  }
  return arr;
}

const data = [1, 2, 2, 3, 3, 3, 4];
const result = removeDuplicates(data);
console.log(result);

module.exports = removeDuplicates;
