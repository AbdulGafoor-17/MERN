// objects in js
const movie = {
  name: "Animal",
  hero: "Ranbir Kapoor",
  director: "Sandeep Reddy Vanga",
};
console.log(movie["hero"]);
console.log(movie.director);
console.log(movie);
// for in loop
for (let val in movie) {
  console.log(`${val} : ${movie[val]}`);
}

// advanced methods "object.keys"
// for retrieving only keys
Object.keys(movie).forEach((key) => {
  console.log(key);
});
// for retrieving only values
Object.values(movie).forEach((val) => {
  console.log(val);
});
// object.entries for retrieving both key and values
Object.entries(movie).forEach((keyValues) => {
  console.log(keyValues[0] + " " + keyValues[1]);
});

for (let [key, val] of Object.entries(movie)) {
  console.log(`${key}: ${val}`);
}

// Nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};

console.log(myObj.cars[0].models);

// cart object
const cartItems = {
  products: [
    { pid: 1001, pname: "Drone", price: 10000 },
    { pid: 1002, pname: "AC", price: 50000 },
  ],
  shippingAdd: {
    street: "Ambedkar Colony",
    city: "vadlamudi",
    pincodee: 522213,
  },
  userInfo: { name: "Devilliers", id: 17 },
};
console.log(cartItems.userInfo.name);
console.log(cartItems.products);
console.log(cartItems.products[0].pname);
console.log(cartItems.shippingAdd);
console.log(cartItems.shippingAdd.city);
