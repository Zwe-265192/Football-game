let p1Score = 0;
let p2Score = 0;
let round = 1;
let maxRounds = 5;
let turn = 1; // 1 = Kicker chooses, 2 = Keeper chooses

let kickerChoice = null;
let keeperChoice = null;
let choicesLocked = false;

const p1ScoreEl = document.getElementById("p1Score");
const p2ScoreEl = document.getElementById("p2Score");
const roundInfo = document.getElementById("roundInfo");
const resultMessage = document.getElementById("resultMessage");
const ball = document.getElementById("ball");
const keeperImg = document.getElementById("keeperImg");
const choiceBtns = document.querySelectorAll(".choice-btn");

function updateUI() {
    p1ScoreEl.textContent = p1Score;
    p2ScoreEl.textContent = p2Score;
    roundInfo.textContent = `Round ${round} / ${maxRounds} - ${turn === 1 ? "Kicker" : "Keeper"}'s Turn`;
}

function makeChoice(choice) {
    if (choicesLocked) return;

    if (turn === 1) {
        kickerChoice = choice;
        turn = 2;
        resultMessage.textContent = "Keeper ရွေးချယ်ရန်...";
        updateUI();
    } else {
        keeperChoice = choice;
        choicesLocked = true;
        resultMessage.textContent = "⚽ ကန်နေပါပြီ...";
        resolveKick();
    }
}

function resolveKick() {
    // Move Ball
    ball.style.left = kickerChoice === "left" ? "15%" : kickerChoice === "right" ? "85%" : "50%";
    ball.style.bottom = "65%";

    // Move Keeper
    keeperImg.classList.remove("keeper-left", "keeper-center", "keeper-right");
    keeperImg.classList.add(`keeper-${keeperChoice}`);

    // Result
    setTimeout(() => {
        if (kickerChoice === keeperChoice) {
            // Saved
            p2Score++;
            resultMessage.textContent = `🧤 ဂိုးသမား ဖမ်းမိသွားပါပြီ! (Keeper +1)`;
        } else {
            // Goal
            p1Score++;
            resultMessage.textContent = `🎉 ဂိုးဝင်သွားပါပြီ! (Kicker +1)`;
        }
        updateUI();

        // Reset for next round
        setTimeout(() => {
            ball.style.left = "50%";
            ball.style.bottom = "5px";
            keeperImg.classList.remove("keeper-left", "keeper-center", "keeper-right");

            round++;
            if (round > maxRounds) {
                endGame();
            } else {
                turn = 1;
                kickerChoice = null;
                keeperChoice = null;
                choicesLocked = false;
                resultMessage.textContent = "ဘယ်နေရာကို ကန်မလဲ ရွေးပါ";
                updateUI();
            }
        }, 1500);
    }, 700);
}

function endGame() {
    choiceBtns.forEach(btn => btn.disabled = true);
    if (p1Score > p2Score) {
        resultMessage.textContent = `🏆 Kicker အနိုင်ရသွားပါပြီ! (${p1Score} - ${p2Score})`;
    } else if (p2Score > p1Score) {
        resultMessage.textContent = `🏆 Keeper အနိုင်ရသွားပါပြီ! (${p1Score} - ${p2Score})`;
    } else {
        resultMessage.textContent = `🤝 သရေပွဲပါ! (${p1Score} - ${p2Score})`;
    }
}

function resetGame() {
    p1Score = 0;
    p2Score = 0;
    round = 1;
    turn = 1;
    kickerChoice = null;
    keeperChoice = null;
    choicesLocked = false;
    choiceBtns.forEach(btn => btn.disabled = false);
    ball.style.left = "50%";
    ball.style.bottom = "5px";
    keeperImg.classList.remove("keeper-left", "keeper-center", "keeper-right");
    resultMessage.textContent = "ဘယ်နေရာကို ကန်မလဲ ရွေးပါ";
    updateUI();
}

updateUI();
