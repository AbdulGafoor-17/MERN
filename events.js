function msg() {
  alert("Button Clicked!");
}
let btnVal = document.getElementById("btn");
btnVal.addEventListener("click", msg);

function msg2() {
  alert("Hello!");
}
let btnVal2 = document.getElementById("btn2");
btnVal2.addEventListener("click", msg2);

// for h1 tag
let hVal = document.getElementById("head");
function onHover() {
  hVal.style.color = "red";
}
function onHoverdOut() {
  hVal.style.color = "pink";
}
hVal.addEventListener("mouseover", onHover);
hVal.addEventListener("mouseout", onHoverdOut);

// input
let inpVal = document.getElementById("inp");
let display = document.getElementById("output");
const inputLogic = () => {
  let userVal = inpVal.value;
  console.log(userVal);
  display.textContent = userVal;
};
inpVal.addEventListener("input", inputLogic);
