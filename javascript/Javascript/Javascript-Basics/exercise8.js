"use strict";

//FizzBuzz Challenge
// Instruction:
// Use a for loop to go through numbers from 1 to 15
// For each number:
// If it is divisible by 3, log 'Fizz'
// If it is divisible by 5, log 'Buzz'
// If it is divisible by both 3 and 5, log 'FizzBuzz'

// Otherwise, log the number itself.

// Use console.log() to print output.

for (let i = 1; i <= 15; i++) {
  let remainder1 = i % 3;
  let remainder2 = i % 5;

  if (remainder1 === 0 && remainder2 === 0) {
    console.log("FizzBuzz");
  } else if (remainder1 === 0) {
    console.log("Fizz");
  } else if (remainder2 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
