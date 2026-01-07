const counter = (() => {
  let counter = 0;
  return function () {
    counter += 1;
    return counter;
  };
})(); // Self Invoking Functions
console.log(counter());
console.log(counter());
console.log(counter());
