let fih = document.getElementById("fih");
let velocity = 0;
let gravity = 0.5;
fih.addEventListener("pointerdown", function() {
   velocity = -8;
});

setInterval(function() {
   velocity += gravity;
   let currentTop = parseFloat(getComputedStyle(fih).top);
   let newTop = currentTop + velocity;
   fih.style.top = newTop + "px";
}, 20);
