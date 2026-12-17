"use strict";

//Even or Odd Checker
// Instruction:
// Ask the user to enter a number
// Use % to check if the number is even or odd
// Show the result with alert().

let number = Number(prompt("Enter a number"));

const remainder = number % 2;

if (remainder === 0) {
  alert(`${number} is an even number.`);
} else {
  alert(`${number} is an odd number.`);
}
