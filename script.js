function computerChoice() {
  let num = Math.random();
  let value;

  if (num <= 0.33) {
    value = "Rock"
  } else if (num <= 0.66) {
    value = "Paper"
  } else {
    value = "Scissors"
  }
  return value;
}

function getHumanChoice() {
  let choice = prompt("Rock, Paper or Scissors?", " ")
  choice = choice.charAt(0).toUpperCase() + choice.toLowerCase().slice(1)
  return choice
}

let humanScore = 0
let computerScore = 0
let roundCounter = 0


function playGame(event) {

  const hS = event.target.id;
  const cS = computerChoice();
  roundCounter++;

  if(!event.target.matches("button")) return;

function playRound(hS, cS) {

  if (
    (hS == "Rock" && cS == "Scissors") ||
    (hS == "Scissors" && cS == "Paper") ||
    (hS == "Paper" && cS == "Rock")
  ) {
    humanScore++;
    return `You won! You picked ${hS} and computer picked ${cS}`;
  } else if (hS == cS) {
    return `It's a tie! You both picked ${hS}`;
  } else {
    computerScore++;
    return `You lost! ${cS} beats ${hS}`;
  }


}

const resultText = playRound(hS, cS);

if (humanScore === 5) {
  humanScore = 0;
  computerScore = 0;
  roundCounter = 0;
  result.textContent = "You won the match!"
  round.textContent = `Round: ${roundCounter}`;
} else if (computerScore === 5) {
  humanScore = 0;
  computerScore = 0;
  roundCounter = 0;
  result.textContent = "You lost the match!"
  round.textContent = `Round: ${roundCounter}`;
} else {
  result.textContent = resultText;
  round.textContent = `Round: ${roundCounter}`;
}

score.textContent = `Your score: ${humanScore} || Computer Score: ${computerScore}`;



/*

  for (let i = 0; i < 5; i++) {
    console.log("Round " + (i + 1));
    const hS = getHumanChoice()
    const cS = computerChoice()
    playRound(hS, cS);
    console.log("Your score: " + humanScore + " Computer Score " + computerScore);
    console.log(" ");
  }


  
  if (humanScore > computerScore) {
    return "You win!"
  } else if (computerScore > humanScore) {
    return "You lose!"
  } else {
    return "It's a draw!"
  }

*/

}


const rock = document.querySelector("#Rock");
const paper = document.querySelector("#Paper");
const scissors = document.querySelector("#Scissors");
const buttonParent = document.querySelector("#buttonParent");
const result = document.querySelector("#results");
const score = document.querySelector("#scoreCounter");
const round = document.querySelector("#roundCounter");

buttonParent.addEventListener("click", playGame);



