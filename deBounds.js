// deBounce
// request data gathering logic
let but = document.getElementById("demo");
let clickResult = document.getElementById("sample");
let triggerResult = document.getElementById("simple");

// Business Logic
let clickCount = 0;
let triggerCount = 0;
function deBounce(fn, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn();
    }, delay);
  };
}
const deBounceRes = deBounce(() => {
  triggerCount += 1;
  triggerResult.innerHTML = `Triggered ${triggerCount}`;
}, 1000);
but.addEventListener("click", () => {
  clickCount += 1;
  clickResult.innerHTML = `User entered characters ${clickCount}`;
  deBounceRes();
});
