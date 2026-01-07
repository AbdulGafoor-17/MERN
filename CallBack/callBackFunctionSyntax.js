// call back as ananomous
let prices = [20000, 30000, 40000];
const reducedPrices = prices.map((val) => {
  //ananomous function(function without name)
  return val - 5000;
});
console.log(reducedPrices);

// call back function with name
function sample() {
  console.log("Hasta La vista!");
}

function demo(callBack) {
  return callBack;
}
demo(sample());
