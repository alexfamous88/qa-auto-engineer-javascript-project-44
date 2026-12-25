#!/usr/bin/env node

import readlineSync from "readline-sync";

const getRandomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

const isEven = (number) => {
  return number % 2 === 0 ? true : false;
};

const app = () => {
  let rightQuestionsCount = 0;

  console.log("Welcome to the Brain Games!");
  const name = readlineSync.question("May I have your name? ");
  console.log(`Hello, ${name}!`);

  console.log('Answer "yes" if the number is even, otherwise answer "no".');
  while (rightQuestionsCount < 3) {
    const questionNumber = getRandomNumber(1, 100);
    const correctAnswer = isEven(questionNumber) ? "yes" : "no";
    console.log(`Question: ${questionNumber}`);
    const answer = readlineSync.question("Your answer: ");
    if (answer === correctAnswer) {
      console.log("Correct!");
      rightQuestionsCount += 1;
    } else {
      console.log(`'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'.`);
      console.log(`Let's try again, ${name}!`);
      break;
    }
  }
  if (rightQuestionsCount === 3) console.log(`Congratulations, ${name}!`);
};

app();
