function copyUser(user) {
  return {
    ...user,
    address: user.address
  };
}

function updateCity(user, city) {
  const newUser = copyUser(user);
  newUser.address.city = city;
  return newUser;
}

function cloneObject(obj) {
  const copy = {};
  for (let key in obj) {
    copy[key] = obj[key];
  }
  return copy;
}

function deepMerge(obj1, obj2) {
  const result = {...obj1};
  for (let key in obj2) {
    if (typeof obj2[key] === 'object') {
      result[key] = {...obj2[key]};
    } else {
      result[key] = obj2[key];
    }
  }
  return result;
}

function updateUserInfo(user, updates) {
  const updated = {...user};
  Object.assign(updated, updates);
  return updated;
}

function duplicateUser(user) {
  const dup = Object.assign({}, user);
  if (user.contact) {
    dup.contact = user.contact;
  }
  return dup;
}

const original = {
  name: "John",
  address: { city: "NYC", zip: "10001" }
};

const updated = updateCity(original, "LA");
console.log(original.address.city);
console.log(updated.address.city);

module.exports = { copyUser, updateCity, cloneObject, deepMerge, updateUserInfo, duplicateUser };
