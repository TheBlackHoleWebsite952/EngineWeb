let fih = document.getElementById("fih");
let velocity = 0;
let gravity = 0.2;
let gameArea2 = document.getElementById("gameArea2")
gameArea2.addEventListener("pointerdown", function() {
   velocity = -8;
});

setInterval(function() {
   velocity += gravity;
   let currentTop = parseFloat(getComputedStyle(fih).top);
   let newTop = currentTop + velocity;
   fih.style.top = newTop + "px";
}, 20);
