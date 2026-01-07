// Multi-Line strings
// let description =
//   "Vignan'S Lara is an Engineering college located in vadlamudi,Guntur District.
//   Here placements are quite decent.";
// console.log(description);
let description = `Vignan'S Lara is an Engineering college located in vadlamudi,Guntur District.
Here placements are quite decent.`;
console.log(description);

// String Interpolation
let firstName = "Abdul Gafoor";
let lastName = "Shaik Darga";
console.log(firstName + " " + lastName);
console.log(`${firstName} ${lastName}`);

// Array Destructing
let age = [19, 20, 33];
let [Alice, Bob, charlie] = age;
console.log(Alice);
console.log(Bob);
console.log(charlie);

// object Destructing
let movie = {
  name: "K.G.F",
  director: "Prasanth Neel",
  producer: "Hombale Films",
};
let { name, director, producer } = movie;
console.log(name);
console.log(director);
console.log(producer);
