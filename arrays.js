// Arrays in js
// ways to create an array
let pname = ["Apple", "LG", "Realme", "Samsung"]; // literal syntax
let prices = [80000, 40000, 50000, 30000];
// or
// let prices = new Array(80000, 40000, 50000, 30000); //object syntax

// to get array value
console.log(pname[3]);
pname[3] = "vivo"; //changing the existing values
console.log(pname);
// retriving the array vlaues
for (let brand of pname) {
  console.log(brand);
}

// for each loop
pname.forEach((val, idx) => {
  console.log(val);
});
// enhanced one
pname.forEach((val, idx) => {
  console.log(idx, val);
});

// to add elements 1.push,2.unshift,3.splice
pname.push("One Plus"); //adds ending of an array
console.log(pname);
pname.unshift("Google pixle"); //adds at the beginning of an array
console.log(pname);
pname.splice(1, 0, "Redme");
pname.splice(2, 0, "xiaomi", "oppo");
console.log(pname);

// deleting elements form an array 1.pop,2.shift,3.splice,4.delete
pname.pop();
console.log(pname);
pname.shift();
console.log(pname);
pname.splice(0, 2); //exclusive means the element is not included
console.log(pname);
pname.splice(2, 1);
console.log(pname);
pname.splice(3, 1);
console.log(pname);
// delete pname[0];
// console.log(pname);

// slice
console.log(pname.slice(0, 3));
console.log(pname.slice(0, 2));

// retriving the data from arrays 1.at,2.indexOf
console.log(pname);
console.log(pname.at(2));
console.log(pname.indexOf("Realme"));

// sorting
prices.sort;
console.log(prices);

// ES 6 array methods
// 1.reduce ->it is a call back function means we will write the logic with the function
let sum = prices.reduce((total, val) => {
  return total + val;
});
console.log(sum);

// map
let offered_price = prices.map((val) => {
  return val - 5000;
});
console.log(offered_price);

// concatinating two arrays
let pname1 = ["Redme", "Google pixel"];
let new_arr = pname + pname1;
console.log(new_arr);

// spread
let brands = [...pname, pname1];
console.log(brands);
