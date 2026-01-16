console.log("Welcome to Basketball Scoreboard");

const homePlusOneBtn = document.getElementById("home-plus-one");
const homePlusTwoBtn = document.getElementById("home-plus-two");
const homePlusThreeBtn = document.getElementById("home-plus-three");
const guestPlusOneBtn = document.getElementById("guest-plus-one");
const guestPlusTwoBtn = document.getElementById("guest-plus-two");
const guestPlusThreeBtn = document.getElementById("guest-plus-three");
const homeScoreDisplay = document.querySelector(".home span");
const guestScoreDisplay = document.querySelector(".guest span");

let homeScore = 0;
let guestScore = 0;

function updetHomeByOne() {
    homeScore += 1;
    homeScoreDisplay.textContent = homeScore;
}
function updetHomeByTwo() {
    homeScore += 2;
    homeScoreDisplay.textContent = homeScore;
}
function updetHomeByThree() {
    homeScore += 3;
    homeScoreDisplay.textContent = homeScore;
}
function updetGuestByOne() {
    guestScore += 1;
    guestScoreDisplay.textContent = guestScore;
}
function updetGuestByTwo() {
    guestScore += 2;
    guestScoreDisplay.textContent = guestScore;
}
function updetGuestByThree() {
    guestScore += 3;
    guestScoreDisplay.textContent = guestScore;
}
function resetScore() {
    homeScore = 0;
    guestScore = 0;
    homeScoreDisplay.textContent = homeScore;
    guestScoreDisplay.textContent = guestScore;
}