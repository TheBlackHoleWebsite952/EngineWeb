let fih = document.getElementById("fih");
let velocity = 0;
let gravity = 0.2;
let gameStarted2 = false;
let scoreDisplay = document.getElementById("scoreDisplay");
let score
let start = document.getElementById("start")
let gameArea2 = document.getElementById("gameArea2")
gameArea2.addEventListener("pointerdown", function() {
   velocity = -8;
});

start.addEventListener("pointerdown", function() {
   fih.style.top = "150px";
   velocity = 0;
   score = 0;
   scoreDisplay.textContent = "Score: " + score;
   gameStarted2 = true;
});

setInterval(function() {
   velocity += gravity;
   let currentTop = parseFloat(getComputedStyle(fih).top);
   let newTop = currentTop + velocity;
   fih.style.top = newTop + "px";
}, 20);
setInterval(function() {
  if (gameStarted2 === true){
      velocity += gravity;
   let currentTop = parseFloat(getComputedStyle(fih).top);
   let newTop = currentTop + velocity;
   fih.style.top = newTop + "px";
  }
}, 20);
