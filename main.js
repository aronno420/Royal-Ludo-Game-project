import { Ludo } from './asset/Ludo.js';

// GET SCREENS
const welcomeScreen = document.getElementById("welcome-screen");
const introScreen = document.getElementById("intro-screen");
const rulesScreen = document.getElementById("rules-screen");
const gameScreen = document.getElementById("game-screen");

// GET BUTTONS
const startIntroBtn = document.getElementById("start-intro-btn");
const rulesBtn = document.getElementById("rules-btn");
const playNowBtn = document.getElementById("play-now-btn");

// INITIAL STATE
welcomeScreen.style.display = "flex";
introScreen.style.display = "none";
rulesScreen.style.display = "none";
gameScreen.style.display = "none";

// START GAME
startIntroBtn.addEventListener("click", function () {
    welcomeScreen.style.display = "none";
    introScreen.style.display = "flex";
});

// PLAY RULES
rulesBtn.addEventListener("click", function () {
    introScreen.style.display = "none";
    rulesScreen.style.display = "flex";
});

// PLAY NOW
playNowBtn.addEventListener("click", function () {
    rulesScreen.style.display = "none";
    gameScreen.style.display = "block"; // অথবা flex, আপনার লেআউট অনুযায়ী

    try {
        // Original Ludo Game Start
        const ludo = new Ludo();
    } catch (error) {
        console.error("Ludo game initialization error:", error);
    }
});
