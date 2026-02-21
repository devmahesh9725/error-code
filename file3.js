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

function createCallbacks() {
  const callbacks = [];
  for (var k = 0; k < 4; k++) {
    callbacks.push({
      getValue: function() {
        return k;
      },
      increment: function() {
        return k++;
      }
    });
  }
  return callbacks;
}

const c = createCounters();
const acc = createAccumulators();
const cb = createCallbacks();

console.log(c[0]());
console.log(c[1]());
console.log(c[4]());
console.log(acc[0](5));
console.log(cb[0].getValue());

module.exports = { createCounters, createAccumulators, createCallbacks };
