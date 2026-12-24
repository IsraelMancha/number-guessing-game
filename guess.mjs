import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

try {
  const numberToGuess = Math.floor(Math.random() * 100) + 1;
  let chances;
  let difficulty;

  console.log(
    `Welcome to the Number Guessing Game!\n I'm thinking of a number between 1 and 100.\n You have 5 chances to guess the correct number.`,
  );

  for (
    let c = 0;
    difficulty !== "1" && difficulty !== "2" && difficulty !== "3";
    c++
  ) {
    async function requestDifficulty() {
      let userDifficulty = await rl.question(
        "Please select the difficulty level:\n1. Easy (10 chances)\n2. Medium (5 chances)\n3. Hard (3 chances)\n\n",
      );
      return userDifficulty;
    }

    difficulty = await requestDifficulty();

    if (difficulty === "1") {
      chances = 10;
    } else if (difficulty === "2") {
      chances = 5;
    } else if (difficulty === "3") {
      chances = 3;
    }
  }

  for (let i = 0; i < chances; i++) {
    let userNumber = await rl.question(
      "Please write a number to guess between 1 and 100\n",
    );

    if (numberToGuess > userNumber && i < chances - 1) {
      console.log("Number to guess is higher. Try again\n");
    } else if (numberToGuess < userNumber && i < chances - 1) {
      console.log("Number to guess is lower. Try again\n");
    } else if (numberToGuess === userNumber) {
      console.log("Congratulations! You have won");
      break;
    }
  }
  console.log("Good luck for the next game!");
} finally {
  rl.close();
}
