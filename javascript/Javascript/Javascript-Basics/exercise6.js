"use strict";

//Grade Checker
// Instruction:
// Ask user to enter a score(0 - 100)
// Use if...else to show:
// 70 - 100: 'Excellent'
// 50 - 69: 'Good'
// Below 50: 'Needs Improvement'.

let grade = Number(prompt("Enter your score (0 - 100)"));

if (grade >= 70 && grade <= 100) {
  alert("Excellent!");
} else if (grade >= 50 && grade <= 69) {
  alert("Good!");
} else if (grade < 50 && grade >= 0) {
  alert("You need improvement.😒");
} else {
  alert("Enter a valid score. Score must be within 0 to 100.");
}
