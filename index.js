let score = 0;
const question1 = prompt(`Which of the following is true?
  [1] The sky is purple.
  [2] Bunnies are adorable.
  [3] Cristiano Ronaldo is the GOAT.`);
const answer1 = Number(question1);
if (Number.isNaN(answer1)) {
  alert("You must enter a number.");
} else if (answer1 < 1 || answer1 > 3) {
  alert("Your number must be 1, 2, or 3.");
}
if (answer1 === 2) {
  alert(`Correct!`);
  score++;
} else {
  alert(`Booo Wrong!`);
}
const question2 = prompt(`What does "laboratorio" mean in english?
  [1] Laboratory.
  [2] Labor.
  [3] Label.`);
const answer2 = Number(question2);
if (Number.isNaN(answer2)) {
  alert("You must enter a number.");
} else if (answer2 < 1 || answer2 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else if (answer2 === 1) {
  score++;
  alert(`Correct!`);
} else {
  alert(`Booo Wrong!`);
}
if (score === 0) {
  alert(`The user answered 0 questions correctly.`);
} else if (score > 0 && score < 2) {
  alert(`The user answered some questions correctly.`);
} else {
  alert(`The user answered all questions correctly.`);
}
