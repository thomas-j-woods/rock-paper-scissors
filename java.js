



function getComputerChoice(){

let computer = Math.floor(Math.random()*3)

if(computer === 0){return "rock"}
else if(computer === 1){return "paper"}
else {return "scissors"}

}


function getHumanChoice(){

    human = window.prompt("Enter choice")
    return human
}



function playGame(){

    let playerScore = 0
    let computerScore = 0

        function playRound(){

            const humanChoice = getHumanChoice().toLowerCase()
            const computerChoice = getComputerChoice()

            if(humanChoice == computerChoice){console.log(`Tie! (${computerChoice}) No points awarded`)}
            else if (humanChoice == 'rock' && computerChoice == 'paper'){computerScore++ 
                console.log(`Computer Wins! ${computerChoice} beats ${humanChoice}`)}
            else if (humanChoice == 'paper' && computerChoice == 'scissors'){computerScore++ 
                console.log(`Computer Wins! ${computerChoice} beats ${humanChoice}`)}
            else if (humanChoice == 'scissors' && computerChoice =='rock'){computerScore++ 
                console.log(`Computer Wins! ${computerChoice} beats ${humanChoice}`)}

            else if (computerChoice == 'rock' && humanChoice == 'paper'){playerScore++ 
                console.log(`Player Wins! ${humanChoice} beats ${computerChoice}`)}
            else if (computerChoice == 'paper' && humanChoice == 'scissors'){playerScore++ 
                console.log(`Player Wins! ${humanChoice} beats ${computerChoice}`)}
            else if (computerChoice == 'scissors' && humanChoice == 'rock'){playerScore++ 
                console.log(`Player Wins! ${humanChoice} beats ${computerChoice}`)}

        }

    playRound()
    playRound()
    playRound()
    playRound()
    playRound()

    return `Player Score: ${playerScore}; Computer Score: ${computerScore}`
}

console.log(playGame())
