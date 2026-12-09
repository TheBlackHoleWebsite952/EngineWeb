document.getElementById("fih")
fih.addEventListener("click", function() {
    let currentTop = parseInt(fih.style.top);
    let newTop = currentTop - 50;
    fih.style.top = newTop + "px";
}
