function formatText(text, options = {}) {
  const padding = options.padding || 5;
  const uppercase = options.uppercase || false;
  
  let result = text.padStart(padding);
  if (uppercase === true) {
    result = result.toUpperCase();
  }
  
  return result;
}

function createUser(name, age = 0, active = true) {
  return {
    name: name || "Anonymous",
    age: age || 18,
    active: active && true
  };
}

const user1 = createUser("Alice", 0, false);
console.log(user1);

const text1 = formatText("test", { padding: 0, uppercase: false });
console.log(text1);

module.exports = { formatText, createUser };
