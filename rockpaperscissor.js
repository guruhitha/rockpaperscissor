console.log("Rock Paper Scissor Game Loaded");

let computerScore = 0;
let humanScore = 0;

function getComputerChioce() {

    const choices = ["rock", "paper", "scissor"];
    const randomChoice = Math.floor(Math.random() * choices.length);


    return choices[randomChoice];
}

function getHumanChoice() {

    let humanChoice = prompt("Enter (rock, paper, scissor): ").toLowerCase();

    return humanChoice;

}

function playRound(humanChoise, computerChoise) {

    if (humanChoise === computerChoise) {
        console.log("It's a tie! Both chose " + humanChoise);
        return;
    }

    if ((humanChoise === "rock" && computerChoise === "scissor") ||
        (humanChoise === "paper" && computerChoise === "rock") ||
        (humanChoise === "scissor" && computerChoise === "paper")) {
        console.log("Human wins this round! " + humanChoise + " Beats " + computerChoise);
        humanScore++;
    } else {
        console.log("Computer wins this round! " + computerChoise + " Beats " + humanChoise);
        computerScore++;
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        console.log("Round " + (i + 1) + ":");
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChioce();
        console.log("Human choice: " + humanChoice);
        console.log("Computer choice: " + computerChoice);
        playRound(humanChoice, computerChoice);
        console.log("Current Score - Human: " + humanScore + ", Computer: " + computerScore);
        console.log("########################################################################");


    }

    if (humanScore > computerScore) {
        console.log("Human wins the game! Final Score . " + humanScore + " - " + computerScore);
    } else if (computerScore > humanScore) {
        console.log("Computer wins the game!");
    } else {
        console.log("The game is a tie!");
    }

}

playGame();

