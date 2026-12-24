# Number Guessing Game

A simple command-line game built with Node.js. The computer picks a random number between 1 and 100, and you have a limited number of chances to guess it.

Project page URL: https://roadmap.sh/projects/number-guessing-game

## Requirements

- [Node.js](https://nodejs.org/) 22 or later

There are no dependencies to install.

## How to run

1. Clone the repository:

   ```bash
   git clone https://github.com/IsraelMancha/number-guessing-game.git
   ```

2. Go to the project folder:

   ```bash
   cd number-guessing-game
   ```

3. Start the game:

   ```bash
   node index.js
   ```

## How to play

1. Choose a difficulty level by typing `1`, `2` or `3`:

   | Option | Difficulty | Chances |
   | ------ | ---------- | ------- |
   | 1      | Easy       | 10      |
   | 2      | Medium     | 5       |
   | 3      | Hard       | 3       |

2. Type a number between 1 and 100 and press Enter.
3. After each wrong guess, the game tells you whether the number is higher or lower.
4. The game ends when you guess the number or run out of chances.
