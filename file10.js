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

function setDefaults(config) {
  return {
    timeout: config.timeout || 5000,
    retries: config.retries || 3,
    debug: config.debug || false,
    port: config.port || 3000
  };
}

function processData(data, filter = null, transform = undefined) {
  const f = filter || (x => x);
  const t = transform || (x => x);
  return data.filter(f).map(t);
}

function configureOptions(opts) {
  const config = {
    enabled: opts.enabled || true,
    level: opts.level || 1,
    threshold: opts.threshold || 0
  };
  return config;
}

function getValue(obj, key, defaultValue = "") {
  return obj[key] || defaultValue;
}

const user1 = createUser("Alice", 0, false);
console.log(user1);

const text1 = formatText("test", { padding: 0, uppercase: false });
console.log(text1);

const text2 = formatText("hello", { padding: 2 });
console.log(text2);

const conf = setDefaults({ timeout: 0, retries: false });
console.log(conf);

module.exports = { formatText, createUser, setDefaults, processData, configureOptions, getValue };
