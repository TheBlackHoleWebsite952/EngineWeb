console.log("FLOPPY FISH JS IS ALIVE!");
let fih = document.getElementById("fih");
let velocity = 0;
let gravity = 0.2;
let gameStarted2 = false;
let scoreDisplay = document.getElementById("scoreDisplay");
let score = 0;
let start = document.getElementById("start");
let gameArea2 = document.getElementById("gameArea2");

gameArea2.addEventListener("pointerdown", function() {
  if (gameStarted2) {
    velocity = -8;
  }
});

start.addEventListener("pointerdown", function() {
  fih.style.top = "150px";
  velocity = 0;
  score = 0;
  scoreDisplay.textContent = "Score: " + score;
  gameStarted2 = true;
});

setInterval(function() {
  if (gameStarted2) {
    velocity += gravity;
    let currentTop = parseFloat(getComputedStyle(fih).top);
    let newTop = currentTop + velocity;
    fih.style.top = newTop + "px";

    if (fih.offsetTop + fih.offsetHeight > gameArea2.clientHeight) {
      fih.style.top = (gameArea2.clientHeight - fih.offsetHeight) + "px";
      velocity = 0;
    }
     if (fih.offsetTop < 0) {
      fih.style.top = "0px";
      velocity = 0;
  }
  }
}, 20);
