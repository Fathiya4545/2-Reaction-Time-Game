
const gameArea = document.getElementById("game-area");
const startBtn = document.getElementById("start-btn");
const roundText = document.getElementById("round");
const bestText = document.getElementById("best");
const result = document.getElementById("results");

let startTime;
let timeoutId;
let waiting = false;

// Best Score
let bestScore = localStorage.getItem("bestReaction") || null;

if (bestScore) {
    bestText.textContent = bestScore;
}

startBtn.addEventListener("click", () => {

    result.textContent = "";

    gameArea.style.background = "red";
    gameArea.textContent = "Wait for Green...";

    waiting = true;

    const randomDelay = Math.floor(Math.random() * 4000) + 1000;

    timeoutId = setTimeout(() => {

        gameArea.style.background = "green";
        gameArea.textContent = "CLICK NOW!";

        startTime = Date.now();
        waiting = false;

    }, randomDelay);

});

gameArea.addEventListener("click", () => {

    if (waiting) {

        clearTimeout(timeoutId);

        result.textContent = "❌ Too Early! Try Again.";

        gameArea.style.background = "red";
        gameArea.textContent = "Click Start Again";

        waiting = false;

        return;
    }

    if (gameArea.style.background === "green") {

        const reactionTime = Date.now() - startTime;

        // Update Best Score
        if (!bestScore || reactionTime < bestScore) {

            bestScore = reactionTime;

            localStorage.setItem(
                "bestReaction",
                reactionTime
            );

            bestText.textContent = reactionTime;
        }

        result.textContent =
            `⚡ Your Reaction Time: ${reactionTime} ms`;

        gameArea.style.background = "blue";
        gameArea.textContent = "Game Over";

        startBtn.textContent = "Play Again";
    }

});