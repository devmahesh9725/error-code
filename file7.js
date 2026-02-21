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

const original = {
  name: "John",
  address: { city: "NYC", zip: "10001" }
};

const updated = updateCity(original, "LA");
console.log(original.address.city);
console.log(updated.address.city);

module.exports = { copyUser, updateCity };
