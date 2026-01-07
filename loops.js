// for loop
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// while
let n = 1;
while (n != 11) {
  console.log(n);
  n++;
}

// do while
let num = 1;
do {
  console.log(num);
  num++;
} while (num != 11);

// New loops in ES 6 "for each" and "for of"
// these loops are used to retrive data from iterables
let arr = ["Bumrah", "starc", "Devilliers"];
// for of loop
for (let names of arr) {
  console.log(names);
}
// for in loop
for (let names in arr) {
  console.log(arr[names]);
}

let e_info = {
  eid: 8009,
  ename: "Heisnberg",
  esalary: "$80million",
};
for (let info in e_info) {
  console.log(e_info[info]);
}

// How to retrive from string
let clgName = "Vignan";
for (let i = 0; i < clgName.length; i++) {
  console.log(clgName.charAt(i));
}
// for in loop
for (let i in clgName) {
  console.log(clgName.charAt(i));
}
// for of
for (let i of clgName) {
  console.log(i);
}
