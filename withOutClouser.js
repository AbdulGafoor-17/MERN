// With Out Closure
let counter = 1; //Global variable
const counterRes = () => {
  let counter = 0; //local variable
  counter += 1;
  return counter;
};
// The first priority is for local variable then global
console.log(counterRes());
console.log(counterRes());
console.log(counterRes());
