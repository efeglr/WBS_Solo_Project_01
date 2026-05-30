// Player inputs his choise though process.argv
const player_input = process.argv.slice(2);

// Computer chooses Randomly
const random_number = parseFloat(Math.random());
let computer_choice = [];
if (random_number <= 0.33){
    computer_choice.push("rock");
}
else if (random_number >= 0.33 && random_number<= 0.66){
    computer_choice.push("paper");
}
else{
    computer_choice.push("scissors")
}

// Game Logic decides who win
let outcome = "";
switch (player_input[0]){
    case "rock":
        if (computer_choice[0]==="rock"){
            outcome = "---draw---";
            console.log(outcome);
        }
        else if(computer_choice[0]==="paper"){
            outcome = "---loss---";
            console.log(outcome);
        }
        else{
            outcome = "---win---";
            console.log(outcome);
        }
        break;
    case "paper":
        if (computer_choice[0]==="rock"){
            outcome = "---win---";
            console.log(outcome);
        }
        else if(computer_choice[0]==="paper"){
            outcome = "---draw---";
            console.log(outcome);
        }
        else{
            outcome = "---loss---";
            console.log(outcome);
        }
        break;
    case "scissors":
        if (computer_choice[0]==="rock"){
            outcome = "---loss---";
            console.log(outcome);
        }
        else if(computer_choice[0]==="paper"){
            outcome = "---win---";
            console.log(outcome);
        }
        else{
            outcome ="---draw---";
            console.log(outcome);
        }
        break;
}