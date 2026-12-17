"use strict";

//Multiplication Table Generator
// Instruction:
// Ask the user to enter a number
// Use a for loop to print multiplication table from 1 to 12
// Use console.log() (not alert).

let number = Number(prompt("Enter a number"));
if (!isNaN(number)) {
  for (let i = 1; i <= 12; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
  }
} else {
  console.log("Kindly enter a valid number.");
}
