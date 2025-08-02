let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let hiSc = 0;
let color = ["red", "yellow", "green", "purple"];

let h3 = document.querySelector("h3");
let btns = document.querySelectorAll(".btn");
document.addEventListener("keypress", function () {
    if (started == false) {
        started == true;
        console.log("Game is started");
    }
    levelUp();
});
function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);
}

function userFlash(btn) {
    btn.classList.add("user");
    setTimeout(function () {
        btn.classList.remove("user");
    }, 300);
}

function levelUp() {
    level++;
    userSeq = [];
    h3.innerText = `level ${level}`;
    let randIdx = Math.floor(Math.random() * 3);
    let randColor = color[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        highestScore();
        h3.innerHTML = `Game over! press any to resatart. Your score = ${level - 1}<br> your highest score is ${hiSc - 1}`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}
function btnPress() {
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}
for (btn of btns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

function highestScore() {
    if (hiSc <= level) {
        hiSc = level;
    }
}