// function show message
function fnc() {
  console.log("Holla!");
}
fnc();

// sum of Numbers
function sum(a, b) {
  let sum = a + b;
  console.log("Sum of two Numbers=", sum);
}
sum(3, 4);

// return a value from function
function multiplication(a, b) {
  return a * b;
}
console.log(multiplication(9, 3));

// ES 6 new functions
// Arrow function
let arrowDemo = () => {
  console.log("This is a simple Arrow function");
};
arrowDemo();

// Arrow function with parameters
// let addNumbers = (a, b) => {
//   console.log(`Sum of ${a} and ${b} is ${a + b}`);
// };
// addNumbers(9, 1);

// In a simple way
let addNumbers = (a, b) => console.log(`Sum of ${a} and ${b} is ${a + b}`);
addNumbers(9, 1);
// return with arrow
let sub = (a, b) => {
  return a - b;
};
console.log(sub(10, 5));

let arr = [4, 2, 3, 2];
let arr2 = arr.slice();
console.log(arr);
console.log(arr2);
arr2[2] = 10;
console.log(arr);
console.log(arr2);

// rest parameter
// default parameter
