const promptSync = require('prompt-sync'); //pulls from prompt sync install library
const prompt = promptSync();

//typscript for player, use interface so will show errors  
interface Player {
  name: string;
  lives: number;
  score: number;
}

//summary of objects and functions for entire game using class. game needs these objects in order to work
class SimpleGame { //uses the interface  
  player: Player; //must match the interface above
  secretNumber: number;

  // Constructor - sets up the game when it starts
  constructor(playerName: string) {
    this.player = {
      name: playerName,
      lives: 5,
      score: 0
    };
    this.secretNumber = this.getRandomNumber();
  }

  // Function that picks a random number between 1 and 10
  getRandomNumber(): number {
    const randomNum: number = Math.floor(Math.random() * 10) + 1;
    return randomNum;
  }

  // Function that checks if the guess is right
  checkGuess(guess: number): boolean {
    if (guess === this.secretNumber) {
      return true;
    } else {
      return false;
    }
  }

  // Function, welcomes the player and lets them know how many lives they start with and prompts them to guess
  playGame(): void {
    console.log('\n=== NUMBER GUESSING GAME ===\n');
    console.log(`Welcome, ${this.player.name}!`);
    console.log('I am thinking of a number between 1 and 10.');
    console.log(`You have ${this.player.lives} lives.\n`);

    // tells the game to continue playing until the lives run out
    while (this.player.lives > 0) {
      const input: string = prompt('Enter your guess: ');
      const guess: number = Number(input);

      const isCorrect: boolean = this.checkGuess(guess);

      if (isCorrect) {
        this.player.score = this.player.score + 10;
        console.log('🎉 Correct! You win!');
        console.log(`Your score: ${this.player.score}\n`);
        break;
      } else {
        this.player.lives = this.player.lives - 1;
        console.log(`X Wrong! Lives left: ${this.player.lives}`);
        
        if (guess < this.secretNumber) {
          console.log('Hint: Try a HIGHER number\n');
        } else {
          console.log('Hint: Try a LOWER number\n');
        }
      }

      // Check if game over
      if (this.player.lives === 0) {
        console.log(`💀 Game Over! The number was ${this.secretNumber}\n`);
      }
    }
  }
}

// Start the game here
function main(): void {
  const name: string = prompt('What is your name? ');
  const game: SimpleGame = new SimpleGame(name);
  game.playGame();
}

// Run the game
main();