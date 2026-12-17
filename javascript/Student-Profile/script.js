"use strict";

const students = [
  {
    firstName: "Daniel",
    lastName: "Michael",
    age: 23,
    score: 40,
    courses: ["Chemistry", "Physics", "English", "Mathematics", "Biology"],
  },
  {
    firstName: "Alice",
    lastName: "Johnson",
    age: 18,
    score: 88,
    courses: ["History", "Math"],
  },
  {
    firstName: "Temidayo",
    lastName: "Samuel",
    age: 21,
    score: 76,
    courses: ["Chemistry", "Economics"],
  },
  {
    firstName: "Smith",
    lastName: "Leo",
    age: 22,
    score: 100,
    courses: ["Computer Science", "Art"],
  },
  {
    firstName: "Anthony",
    lastName: "Maxwell",
    age: 28,
    score: 98,
    courses: ["Computer Science", "Art"],
  },
];

const studentInfo = students.map(
  ({ firstName, lastName, age, score, courses }) => {
    return `${firstName} ${lastName} is ${age}, taking: ${courses.join(
      ", "
    )} and scored ${score}.`;
  }
);

studentInfo.forEach((info) => {
  console.log(info);
});

const container = document.getElementById("studentWrapper");

students.forEach(({ firstName, lastName, age, score, courses }) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <h1>Name: ${firstName} ${lastName} </h1>
        <p>Age: ${age} </p>
        <p>Score: ${score} </p>
          <p class='courses'>Courses: ${courses.join(", ")} </p>
        `;

  container.appendChild(card);
});
