const game = ["rock", "paper", "scissors"];

let humanScore = 0;
let computerScore = 0;
let gameOver = false;

const resultsDiv = document.querySelector("#results");
const buttons = document.querySelectorAll("button.choice");

function getComputerChoice() {
  let choice = Math.floor(Math.random() * game.length);
  return game[choice];
}

function setResults(html) {
  resultsDiv.innerHTML = html;
}

function render(message = "") {
  setResults(`<p>${message}</p>
    <p><strong>Score</strong> — You: ${humanScore}, Computer: ${computerScore}</p>
    ${gameOver ? `<p><em>Game over. Refresh to play again.</em></p>` : ""}`);
}

function disableButtons() {
  buttons.forEach((btn) => (btn.disable = true));
}

function checkWinner() {
  if (humanScore >= 5) {
    gameOver = true;
    render("You won the game!");
    disableButtons();
    return true;
  }
  if (computerScore >= 5) {
    gameOver = true;
    render("You lost the game!");
    disableButtons();
    return false;
  }
  return false;
}

function playRound(humanChoice, computerChoice) {
  if (gameOver) return;

  if (!game.includes(humanChoice)) {
    render(`Invalid choice: "${humanChoice}".`);
    return;
  }

  let message = "";

  if (humanChoice === computerChoice) {
    message = `Tie! You both chose ${humanChoice}`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    message = `You won! ${humanChoice} beats ${computerChoice}.`;
  } else {
    computerScore++;
    message = `You lost! ${computerChoice} beats ${humanChoice}.`;
  }

  if (!checkWinner()) {
    render(message);
  }
}

function handleButtonClick(e) {
  if (gameOver) return;

  const humanChoice = e.currentTarget.dataset.choice;
  const computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);
}

buttons.forEach((btn) => btn.addEventListener("click", handleButtonClick));

render("Make your choice to start.");
