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
const question3 = prompt(`Which of the following is an animal?
    [1] Nissan Altima
    [2] September
    [3] Cat`);
const answer3 = Number(question3);
if (Number.isNaN(answer3)) {
  alert("You must enter a number.");
} else if (answer3 < 1 || answer3 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else if (answer3 === 3) {
  score++;
  alert(`Correct!`);
} else {
  alert(`Booo Wrong!`);
}
const question4 = prompt(`Why did the chicken cross the road?
    [1] To get to the other side.
    [2] Pure instinct
    [3] The horses name was Friday`);
const answer4 = Number(question4);
if (Number.isNaN(answer4)) {
  alert("You must enter a number.");
} else if (answer4 < 1 || answer4 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else if (answer4 === 3) {
  score++;
  alert(`Correct!`);
} else {
  alert(`Booo Wrong!`);
}

if (score === 0) {
  alert(`The user answered 0 questions correctly.`);
} else if (score > 0 && score < 4) {
  alert(`The user answered some questions correctly.`);
} else {
  alert(`The user answered all questions correctly.`);
}
alert(`Score: ${score}/4`);
