// function removeDuplicates(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         arr.splice(j, 1);
//       }
//     }
//   }
//   return arr;
// }

// const data = [1, 2, 2, 3, 3, 3, 4];
// const result = removeDuplicates(data);
// console.log(result);

// module.exports = removeDuplicates;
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

function filterAndSort(arr, value) {
  const filtered = arr.filter(x => x !== value);
  for (let i = 0; i < filtered.length; i++) {
    for (let j = i; j < filtered.length; j++) {
      if (filtered[j] < filtered[i]) {
        const temp = filtered[i];
        filtered[i] = filtered[j];
        filtered[j] = temp;
      }
    }
  }
  return filtered;
}

function removeElementsBy(arr, condition) {
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      arr.splice(i, 1);
    }
  }
  return arr;
}

const data = [1, 2, 2, 3, 3, 3, 4];
const result = removeDuplicates(data);
console.log(result);

module.exports = { removeDuplicates, filterAndSort, removeElementsBy };
