document.getElementById("fih")
let velocity = 0;
fih.addEventListener("click", function() {
    let currentTop = parseInt(getComputedStyle(fih).top);
    let newTop = currentTop - 50;
    fih.style.top = newTop + "px";
}
