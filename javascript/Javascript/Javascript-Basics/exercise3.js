"use strict";

// let name = prompt("What is your name?");
// alert(`Dear ${name}, welcome to Javascript!`);
// alert("Hello " + name + ' ' + "welcome to Javascript!");

//Voting Eligibility Checker
// Instruction:
// Ask for user's age
// If age is 18 or above, show 'Eligible'
// Else, show 'Not Eligible.'

let age = prompt("Better person, how old are you?");

let result;
if (age < 18) {
  result =
    "You are not eligible to vote yet, please wait till you are 18 and try again.";
} else if (age >= 18) {
  result = "You are eligible to vote.";
} else {
  alert("Please type your age.");
}

if (result !== undefined) {
  alert(result);
}
