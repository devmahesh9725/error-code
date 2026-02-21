function createCounters() {
  const counters = [];
  for (var i = 0; i < 5; i++) {
    counters.push(function() {
      return i;
    });
  }
  return counters;
}

const c = createCounters();
console.log(c[0]());
console.log(c[1]());
console.log(c[4]());

module.exports = createCounters;
