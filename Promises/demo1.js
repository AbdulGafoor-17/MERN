const bubbleGame = new Promise((resolve, reject) => {
  let num = Math.floor(Math.random() * 10) + 1;
  console.log(num);
  if (num > 5) {
    console.log("High score");
  } else {
    console.log("Low Score!");
  }
});
bubbleGame
  .then((res) => {
    console.log(res);
  })
  .catch((res) => {
    console.log(res);
  });
