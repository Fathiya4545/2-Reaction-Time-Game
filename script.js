
const gameArea = document.getElementById("game-area");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const roundText = document.getElementById("round");
const bestText = document.getElementById("best");
const scoreText = document.getElementById("score");
const result = document.getElementById("results");

let startTime;
let timeoutId;
let waiting = false;
let round = 1;
let score = 0;
const maxRounds = 5;
let gameActive = false;

let bestScore = localStorage.getItem("bestReaction");

if(bestScore){
    bestText.textContent = bestScore;
}

function startRound(){

    if(round > maxRounds){

        result.innerHTML =
        `🏆 You Win!<br>
         Final Score: ${score}/${maxRounds}`;

        gameArea.style.background = "#3498db";
        gameArea.textContent = "Game Complete";

        gameActive = false;
        return;
    }

    roundText.textContent = round;

    gameArea.style.background = "#e74c3c";
    gameArea.textContent = "Wait for Green...";

    waiting = true;

    const randomDelay =
    Math.floor(Math.random()*4000)+1000;

    timeoutId = setTimeout(() => {

        gameArea.style.background = "#2ecc71";
        gameArea.textContent = "CLICK NOW!";

        startTime = Date.now();
        waiting = false;

    }, randomDelay);
}

startBtn.addEventListener("click", () => {

    if(gameActive) return;

    gameActive = true;
    result.textContent = "";

    startRound();
});

restartBtn.addEventListener("click", () => {

    clearTimeout(timeoutId);

    round = 1;
    score = 0;

    scoreText.textContent = score;
    roundText.textContent = round;

    result.textContent = "";
    gameArea.textContent = "Press Start";
    gameArea.style.background = "#e74c3c";

    gameActive = false;
});

gameArea.addEventListener("click", () => {

    if(!gameActive) return;

    if(waiting){

        clearTimeout(timeoutId);

        result.innerHTML =
        "❌ You Lost!<br>Clicked too early.";

        gameArea.textContent =
        "Too Early!";

        gameArea.style.background =
        "#c0392b";

        gameActive = false;
        return;
    }

    if(gameArea.textContent === "CLICK NOW!"){

        const reactionTime =
        Date.now() - startTime;

        score++;
        scoreText.textContent = score;

        if(
            !bestScore ||
            reactionTime < bestScore
        ){
            bestScore = reactionTime;

            localStorage.setItem(
                "bestReaction",
                reactionTime
            );

            bestText.textContent =
            reactionTime;
        }

        result.innerHTML =
        `⚡ Round ${round}: ${reactionTime} ms`;

        round++;

        setTimeout(() => {
            startRound();
        }, 1000);
    }
});