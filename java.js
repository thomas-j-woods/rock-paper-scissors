
const buttons = document.querySelectorAll('button')
const list = document.querySelector('ol')
let playerScore = 0
let computerScore = 0

function getComputerChoice(){
let computer = Math.floor(Math.random()*3)
if(computer === 0){return "rock"}
else if(computer === 1){return "paper"}
else {return "scissors"}

}






function playGame(buttonChoice){
    
    const listItem = document.createElement('li');

    if(playerScore >= 5 || computerScore >= 5){
        if(computerScore > playerScore) {
            listItem.textContent='Computer Wins';
            list.appendChild(listItem);
            return}
        else{listItem.textContent='Player Wins'
            list.appendChild(listItem);
            return
        }
    }

        function playRound(){

            const humanChoice = buttonChoice.toLowerCase()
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
        
    
    listItem.textContent = `Player Score: ${playerScore}; Computer Score: ${computerScore}`
    list.appendChild(listItem)
}

buttons.forEach(button => {
    button.addEventListener('click',() => { 
        const choice = button.textContent
        playGame(choice)
    })  
})