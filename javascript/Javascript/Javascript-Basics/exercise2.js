"use strict";

//Basic Calculator
// Instructon:
// Ask for two numbers and an operator(+, -,*,/)
// Use if...else to calculate result
// Show result with alert().

let firstNumber = Number(prompt("Kindly enter first number."));
let operator = prompt("Now enter an operator(+, -, *, or /)");
let secondNumber = Number(prompt("Please enter second number."));

// firstNumber = Number(firstNumber)
// secondNumber = Number(secondNumber)

let output = null;

if (operator === "+") {
  output = firstNumber + secondNumber;
} else if (operator === "-") {
  output = firstNumber - secondNumber;
} else if (operator === "*") {
  output = firstNumber * secondNumber;
} else if (operator === "/") {
  output = firstNumber / secondNumber;
} else {
  alert("Invalid operator.");
}

if (output !== null) {
  alert("Your result is" + " " + output + "!");
}
