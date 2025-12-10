const input = require('sync-input')
const wordList = ["python", "java", "swift", "javascript"];
let lost = 0;
let won = 0;
let runGame = true;

while (runGame) {
    runGame = printMainMenu();
    if (!runGame) break;

    let userGuesses = [];
    let attempts = 8;
    let selectedWord = selectWord();
    let escapedSelectedWord = selectedWord.split("");
    let previewHiddenWord = Array(selectedWord.length).fill("-");

    while (!checkWinningCon(previewHiddenWord) && !checkIsDead(attempts)) {
        console.log(previewHiddenWord.join(""));
        let userGuess = input("Input a letter: ");
        let doCalculate = checkUserInput(userGuess, userGuesses);
        if (doCalculate) {
            attempts = calculateUserGuess(userGuess, selectedWord, escapedSelectedWord, previewHiddenWord, attempts);
        }
    }

    if (checkWinningCon(previewHiddenWord)) {
        displayWin(previewHiddenWord);
        won++;
    }
    if (checkIsDead(attempts)) {
        displayLose();
        lost++;
    }
}

//-------------------------------------------------------

function printMainMenu() {
    while (true) {
        console.log("H A N G M A N");
        let userMainInput = input("Type \"play\" to play the game, \"results\" to show the scoreboard, and \"exit\" to quit: ")
        if (userMainInput === "exit") {
            return false;
        }
        if (userMainInput === "results") {
            console.log(`You won: ${won} times.`);
            console.log(`You lost: ${lost} times.`)
            continue;
        }
        if (userMainInput === "play") {
            return true;
        }
    }
}

function checkUserInput(userGuess, userGuesses) {
    if (userGuess.length > 1) {
        console.log("Please, input a single letter.");
        console.log("\n");
        return false;
    }
    const lowerRegex = /^[a-z]$/;
    if (!lowerRegex.test(userGuess)) {
        console.log("Please, enter a lowercase letter from the English alphabet.");
        console.log("\n");
        return false
    }
    if (userGuesses.includes(userGuess)) {
        console.log("You've already guessed this letter.");
        console.log("\n");
        return false;
    }
    userGuesses.push(userGuess);
    return true;
}

function displayWin(previewHiddenWord) {
    let winningWord = previewHiddenWord.join("");
    console.log(`You guessed the word ${winningWord}!`);
    console.log("You survived!");
}

function displayLose() {
    console.log("You lost!");
}

function calculateUserGuess(userGuess, selectedWord, escapedSelectedWord, previewHiddenWord, attempts) {
    let found = false;
    for (let i = 0; i < selectedWord.length; i++) {
        if (userGuess === escapedSelectedWord[i]) {
            if (previewHiddenWord[i] === "-") {
                previewHiddenWord[i] = userGuess;
                found = true;
            }
        }
    }
    if (!found) {
        if (previewHiddenWord.includes(userGuess)) {
            console.log("No improvements.");
            attempts -= 1;
        } else {
            console.log("That letter doesn't appear in the word.\n");
            attempts -= 1;
        }
    }
    console.log("\n");
    return attempts;
}

function selectWord() {
    const randomNumber = Math.floor(Math.random() * wordList.length);
    return wordList[randomNumber];
}

function checkWinningCon(previewHiddenWord) {
    for (let i = 0; i < previewHiddenWord.length; i++) {
        if (previewHiddenWord[i] === "-") {
            return false;
        }
    }
    return true;
}

function checkIsDead(attempts) {
    if (attempts === 0) {
        return true;
    }
    return false;
}
