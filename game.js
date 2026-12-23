
let humanScore = 0;
let computerScore =0;

for(i = 0 ; i < 5; i++){
    playGame();
}

console.log(humanScore + "AND" + computerScore);

function playGame(){
    let humano = getHumanChoice().toLowerCase();
    let computadora = getComputerChoice();

    playRound(humano,computadora);
}

function playRound(humanChoice,computerChoice){


    if(humanChoice === computerChoice){
        console.log("Empate");

    } else if (
        humanChoice === "piedra" && computerChoice === "tijeras" ||
        humanChoice === "papel" && computerChoice === "piedra" ||
        humanChoice === "tijeras" && computerChoice === "papel"
    ) {
        console.log("Ganaste");
        humanScore++;
    }else {
        console.log("Perdiste");
        computerScore++;
    }
}



/**metodo para elegior aleatoriamente eleccion humana */
function getComputerChoice(){
    let number = Math.floor(Math.random() * 3);

    if(number == 0){
        return "tijeras";
    }else if(number == 1){
        return "piedra";
    }else if( number == 2){
        return "papel";
    }
}

/**metodo para elegir opciones humanas */

function getHumanChoice(){
    console.log("eliga su opcion: piedra papel o tijeras");
    let a = prompt();
    return a;
}

