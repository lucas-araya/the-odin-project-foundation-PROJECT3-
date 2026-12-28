const piedra = document.querySelector(".piedra");
const papel = document.querySelector(".papel");
const tijera = document.querySelector(".tijera");
const caja = document.querySelector(".resultado");

piedra.addEventListener("click",()=> {
    let computadora = getComputerChoice();
    let humano = "piedra";
    playRound(humano,computadora);
});

papel.addEventListener("click",()=> {
    let computadora = getComputerChoice();
    let humano = "papel";
    playRound(humano,computadora);
});

tijera.addEventListener("click",()=> {
    let computadora = getComputerChoice();
    let humano = "tijeras";
    playRound(humano,computadora);
});

let humanScore = 0;
let computerScore =0;
const marcador = document.querySelector(".marcador");
const ph = marcador.querySelector(".marca-humano");
const pc = marcador.querySelector(".marca-compu");

ph.textContent = humanScore;
pc.textContent = computerScore;


console.log(humanScore + "AND" + computerScore);

function playRound(humanChoice,computerChoice){


    if(humanChoice === computerChoice){
        caja.textContent = "empate"

    } else if (
        humanChoice === "piedra" && computerChoice === "tijeras" ||
        humanChoice === "papel" && computerChoice === "piedra" ||
        humanChoice === "tijeras" && computerChoice === "papel"
    ) {
        caja.textContent = "ganaste"
        humanScore++;

        ph.textContent = humanScore;

    }else {
        caja.textContent = "perdiste"
        computerScore++;

        pc.textContent = computerScore;
    }

    if(humanScore == 5){
        caja.textContent ="gano humano";
        humanScore = 0;
        computerScore = 0;
        ph.textContent
        pc.textContent

    }else if(computerScore == 5){
        caja.textContent ="gano compu";
        humanScore = 0;
        computerScore = 0;
        ph.textContent
        pc.textContent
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
