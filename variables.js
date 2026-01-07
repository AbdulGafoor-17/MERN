// Variables in js
var pname = "realme";
// ES 6 keywords
let pDescription = "Awesome product";
const price = 30000;

// DrawBacks of "var"
// 1
var pname = "Samsung";
console.log(pname);
// 2 variable declared inside loop using "var" is accessed outside loop
for (var i = 1; i <= 10; i++) {
  console.log("Inner i value:", i);
}
console.log("Outer i value:", i);
// for (const i = 1; i <= 10; i++) {
//   console.log("Inner i value:", i);
// }

const pCard = "ap109392112";
console.log(pCard);
