function createCounters() {
  const counters = [];
  for (var i = 0; i < 5; i++) {
    counters.push(function() {
      return i;
    });
  }
  return counters;
}

function createAccumulators() {
  const accums = [];
  for (var j = 0; j < 3; j++) {
    let sum = 0;
    accums.push(function(n) {
      sum += n;
      return sum + j;
    });
  }
  return accums;
}

function createAsyncCallbacks() {
  const cbs = [];
  for (var k = 0; k < 4; k++) {
    cbs.push({
      getValue: function() {
        return k;
      },
      increment: function() {
        return k++;
      }
    });
  }
  return cbs;
}

const c = createCounters();
const acc = createAccumulators();
console.log(c[0]());
console.log(c[1]());
console.log(c[4]());

module.exports = { createCounters, createAccumulators, createAsyncCallbacks };
