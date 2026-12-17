"use strict";

//Guess The Number Game
// Instruction:
// Generate a random number between 1 and 5
// Ask the user to guess
// Tell them if they get it right or wrong using alert().

let randomNumber = Math.floor(Math.random() * 5) + 1;
let guess = Number(prompt("Guess a number!"));

if (guess === randomNumber) {
  alert("You guessed right!");
} else {
  alert(`Wrong guess. The number was ${randomNumber}`);
}
