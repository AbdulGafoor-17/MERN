console.log("First");
setTimeout(() => {
  console.log("second");
}, 2000);
setTimeout(() => {
  console.log("Third");
}, 0);
console.log("Four");
