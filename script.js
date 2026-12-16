let p1Score = 0;
let p2Score = 0;
let round = 1;
let maxRounds = 5;
let turn = 1;

let kickerChoice = null;
let keeperChoice = null;
let locked = false;

const p1ScoreEl = document.getElementById("p1Score");
const p2ScoreEl = document.getElementById("p2Score");
const roundInfo = document.getElementById("roundInfo");
const resultMessage = document.getElementById("resultMessage");
const ball = document.getElementById("ball");
const keeperImg = document.getElementById("keeperImg");
const kickerImg = document.getElementById("kickerImg");

function updateUI() {
    p1ScoreEl.textContent = p1Score;
    p2ScoreEl.textContent = p2Score;
    roundInfo.textContent = `Round ${round} / ${maxRounds} - ${turn === 1 ? "Kicker" : "Keeper"}'s Turn`;
    resultMessage.textContent = turn === 1 
        ? "ဘယ်နေရာကို ကန်မလဲ ရွေးပါ" 
        : "ဂိုးသမား ဘယ်နေရာ ဖမ်းမလဲ ရွေးပါ";
}

function makeChoice(choice) {
    if (locked) return;

    if (turn === 1) {
        kickerChoice = choice;
        turn = 2;
        resultMessage.textContent = "ဂိုးသမား ရွေးချယ်ရန်...";
        roundInfo.textContent = `Round ${round} / ${maxRounds} - Keeper's Turn`;
    } else {
        keeperChoice = choice;
        locked = true;
        resultMessage.textContent = "⚽ ကန်နေပါပြီ...";
        resolveKick();
    }
}

function resolveKick() {
    // Kicker Animation
    kickerImg.classList.add("kick");

    // Keeper Jump
    keeperImg.classList.remove("keeper-left", "keeper-center", "keeper-right");
    keeperImg.classList.add(`keeper-${keeperChoice}`);

    // Ball Target
    let targetLeft = "50%";
    let targetBottom = "58%";

    if (kickerChoice === "left") targetLeft = "34%";
    else if (kickerChoice === "center") targetLeft = "50%";
    else if (kickerChoice === "right") targetLeft = "66%";

    setTimeout(() => {
        ball.style.left = targetLeft;
        ball.style.bottom = targetBottom;
    }, 150);

    // Result after animation
    setTimeout(() => {
        if (kickerChoice === keeperChoice) {
            p2Score++;
            resultMessage.textContent = "🧤 ဂိုးသမား ဖမ်းမိသွားပါပြီ! (Keeper +1)";
        } else {
            p1Score++;
            resultMessage.textContent = "🎉 ဂိုးဝင်သွားပါပြီ! (Kicker +1)";
        }
        updateScoreDisplay();

        setTimeout(() => {
            // Reset positions for next round
            ball.style.left = "92px";
            ball.style.bottom = "18px";
            kickerImg.classList.remove("kick");
            keeperImg.classList.remove("keeper-left", "keeper-center", "keeper-right");
            keeperImg.classList.add("keeper-center");

            round++;
            if (round > maxRounds) {
                endGame();
            } else {
                turn = 1;
                kickerChoice = null;
                keeperChoice = null;
                locked = false;
                updateUI();
            }
        }, 1600);
    }, 850);
}

function updateScoreDisplay() {
    p1ScoreEl.textContent = p1Score;
    p2ScoreEl.textContent = p2Score;
}

function endGame() {
    if (p1Score > p2Score) {
        resultMessage.textContent = `🏆 Kicker အနိုင်ရသွားပါပြီ! (${p1Score} - ${p2Score})`;
    } else if (p2Score > p1Score) {
        resultMessage.textContent = `🏆 Keeper အနိုင်ရသွားပါပြီ! (${p1Score} - ${p2Score})`;
    } else {
        resultMessage.textContent = `🤝 သရေပွဲပါ! (${p1Score} - ${p2Score})`;
    }
    roundInfo.textContent = "Game Over";
}

function resetGame() {
    p1Score = 0;
    p2Score = 0;
    round = 1;
    turn = 1;
    kickerChoice = null;
    keeperChoice = null;
    locked = false;

    ball.style.left = "92px";
    ball.style.bottom = "18px";
    kickerImg.classList.remove("kick");
    keeperImg.classList.remove("keeper-left", "keeper-center", "keeper-right");
    keeperImg.classList.add("keeper-center");

    updateScoreDisplay();
    updateUI();
}

// Start
keeperImg.classList.add("keeper-center");
updateUI();
