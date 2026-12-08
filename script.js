let button = document.getElementById("startButton");
let scoreDisplay = document.getElementById("scoreDisplay")
let timerDisplay = document.getElementById("timerDisplay")
let highScore = Number(localStorage.getItem("highScore")) || 0;
let highScoreDisplay = document.getElementById("highScoreDisplay")
highScoreDisplay.textContent = "High Score: " + highScore
let timer
let gameStarted = false
let timeLeft = 30
let target = document.getElementById("target")
let score = 0;
let p = document.getElementById("gameMessage");
button.addEventListener("click", function() {
    alert("This is Mouse Archery! Have fun!")
    clearInterval(timer)
    timeLeft = 30
    timerDisplay.textContent = "TIME: " + timeLeft;
    score = 0
    gameStarted = true
    target.style.display = "block"
    timerDisplay.style.display = "block"
    p.textContent = "Let the game begin!"
    scoreDisplay.textContent = "Score: " + score;
timer = setInterval(function() {
        timeLeft--
        timerDisplay.textContent = "TIME: " + timeLeft;
        if (timeLeft === 0){
             clearInterval(timer)
             gameStarted = false
             if (score > highScore){
                 highScore = score
                 highScoreDisplay.textContent = "High Score: " + highScore
                 localStorage.setItem("highScore", score);
             }
             p.textContent = "GAME OVER!"
             target.style.display = "none";
}

}, 1000);
     
});

target.addEventListener("click", function() {
    if (gameStarted === true) {
        score++;
        scoreDisplay.textContent = "Score: " + score;
        let randomX = Math.floor(Math.random() * (400 - target.offsetWidth))
        let randomY = Math.floor(Math.random() * (300 - target.offsetHeight))
        target.style.left = randomX + "px"
        target.style.top = randomY + "px"
}
});

