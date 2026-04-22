// * const prompt = require("prompt-sync")({ sigint: true });
import promptSync from "prompt-sync";
const prompt = promptSync({ sigint: true });

// * Game elements/assets constants
const HAT = "^";
const HOLE = "O";
const GRASS = "░";
const PLAYER = "*";

// * UP / DOWN / LEFT / RIGHT / QUIT keyboard constants
const UP = "W";
const DOWN = "S";
const LEFT = "A";
const RIGHT = "D";
const QUIT = "Q";

// * MSG_UP / MSG_DOWN / MSG_LEFT / MSG_RIGHT / MSG_ QUIT / MSG_INVALID message constants

const FEEDBACK_UP = "You moved up.";
const FEEDBACK_DOWN = "You moved down.";
const FEEDBACK_LEFT = "You moved left.";
const FEEDBACK_RIGHT = "You moved right.";
const FEEDBACK_QUIT = "You have quit the game.";
const FEEDBACK_INVALID = "Invalid entry";

// * WIN / LOSE / OUT / QUIT messages constants

const FEEDBACK_WIN_MSG = "Congratulations, you won!";
const FEEDBACK_LOSE_MSG = "You fell into a hole. Game over.";
const FEEDBACK_OUT_MSG = "You stepped out of the platform. Game over";
const FEEDBACK_QUIT_MSG = "You quit the game. Thank you for playing.";

// * MAP ROWS, COLUMNS AND PERCENTAGE
const ROWS = 10;
const COLS = 10;
const PERCENT = .2; //Percentage on the number of holes in the game map

class Field {
  // * constructor, a built-in method of a class (invoked when an object of a class is instantiated)
  constructor(field = [[]]) {
    this.field = field;
    this.gamePlay = false;
    // player's current location (row and column)
    this.locationX = 0;
    this.locationY = 0;
  }

  // * generateField is a static method, returning a 2D array of the fields
  static generateField(rows, cols, percentage) {
    const map = [[]];

    for (let i = 0; i < rows; i++) {
      map[i] = [];  // generate the row for the map

      for (let j = 0; j < cols; j++) {
        map[i][j] = Math.random() > PERCENT ? GRASS : HOLE;   //populate GRASS per column in each row (Math.random: 0 - 0.99), ~80% GRASS, ~20% HOLE
      }

    }

    return map;  //return the generated 2D array

  }

  // welcomeMessage is a static method, displays a string
  static welcomeMsg(msg) {
    console.log(msg);

  }

  // setHat positions the hat along a random x and y position within field array

  setHat() {
    const x = Math.floor(Math.random() * (ROWS - 1)) + 1;            //establish a random position of X in the field (0.9 * 7 = 6.3 (round down to 6))
    const y = Math.floor(Math.random() * (COLS - 1)) + 1;            //establish a random position of X in the field

    this.field[x][y] = HAT;        //establish a random position of Y in the field

    //set the HAT along the derived random position this.field[x][y]

  }

  // * printField displays the updated status of the field position

  printField() {

    // Do you all remember the code we used to print the field without the [] and the ''
    // An array has built-in methods to iterate through each element

    this.field.forEach(row => console.log(row.join('')));

  }

  // * updateMove displays the move (key) entered by the user

  updateMove(direction) {
    console.log(direction);
  }

  // * updateGame Assessment Challenge
  //check the following condition:
  // 1. Whether the player fell into a hole, end the game
  // 2. Whether the player moved out of the map, end the game (done)
  // 3. Whether the player moved to the HAT, wins the game
  // 4. Whether the player moved to a GRASS spot, update the players's position continue with the game

  updateGame(direction) {

    // start from the player's current position
    let newX = this.locationX;
    let newY = this.locationY;

    // find out where the player is trying to move to

    switch (direction) {
      case UP: newX--;
        break;
      case DOWN: newX++;
        break;
      case LEFT: newY--;
        break;
      case RIGHT: newY++;
        break;
      default:
        console.log("invalid input!");
        break;
    }

    // check first if the player moved out of the map 10 rows * 10 columns, end the game

    // what does it mean out of the map?
    // a. check while player position on the top row, then player pressed W (UP), the row 0 -> row -1
    // b. check while player position on the bottom row, then player pressed S(BOTTOM), the row 9 -> row 10
    // c. check while player position on the leftmost column, then player pressed A(LEFT) the col 0 -> col -1
    // d. check while player position on the rightmost column, then player pressed D(RIGHT) the col 9 -> col 10
    // if any of those is true (use OR || to get the boolean), the player has stepped off the map
    // then inform the player, dont run updateGame immediately

    if (newX < 0 || newX >= ROWS || newY < 0 || newY >= COLS) {
      console.log(FEEDBACK_OUT_MSG);
      this.#end();
      return;
    }

    const destination = this.field[newX][newY];

    // check if the player fell into a hole, end the game
    // The destination is whatever the player is moving into, can be hole, hat or grass
    // Only if it is a hole TRUE, replace the previous player's position with grass
    // Then replace the hole with * to show the player's position now is inside the hole and dead!!
    // Show final state of the map and the LOSE message
    // End the game

    if (destination === HOLE) {
      this.field[this.locationX][this.locationY] = GRASS;
      this.field[newX][newY] = PLAYER;
      this.printField();
      console.log(FEEDBACK_LOSE_MSG);
      this.#end();
      return;
    }


    //     

    // check if the player moved to the HAT, wins the game
    // Similar to falling into the hole logic but check if HAT is true then announce the WIN message
    if (destination === HAT) {
      this.field[this.locationX][this.locationY] = GRASS;
      this.field[newX][newY] = PLAYER;
      this.printField();
      console.log(FEEDBACK_WIN_MSG);
      this.#end();
      return;
    }

    // check if the player moved to the GRASS spot, update the player's position, continue with the game
    if (destination === GRASS) {
      this.field[this.locationX][this.locationY] = GRASS;
      this.field[newX][newY] = PLAYER;
      this.locationX = newX;
      this.locationY = newY;
    }
  }

  // * start() a public method of the class to start the game
  start() {
    this.gamePlay = true;

    this.field[0][0] = PLAYER;  //set the player's position to the start of the map:
    this.setHat();              //set the HAT position(randomly)     


    while (this.gamePlay) {        // while gamePlay is true, ask the user for an input (W), (A), (S), (D) or (Q)

      this.printField();
      const input = prompt("Enter (w)up, (s)down, (a)left, (d)right. Press (q) to quit.");
      let flagInvalid = false;  //use flag to determine if the game is correct
      let feedback = "";

      const keyPressed = input.toUpperCase();

      // switch (input.toUpperCase()) {
      switch (keyPressed) {
        case UP:
          feedback = FEEDBACK_UP;
          break;
        case DOWN:
          feedback = FEEDBACK_DOWN;
          break;
        case LEFT:
          feedback = FEEDBACK_LEFT;
          break;
        case RIGHT:
          feedback = FEEDBACK_RIGHT;
          break;
        case QUIT:
          feedback = FEEDBACK_QUIT;
          this.#end();
          flagInvalid = true;              // flagInvalid mjust set true otherwise when press Q it will show message "Invalid input" 
          break;
        default:
          feedback = FEEDBACK_INVALID;
          flagInvalid = true;
          break;
      }

      this.updateMove(feedback);


      if (!flagInvalid) {         //flagInvalid is a boolean (if flagInvalid is NOT false )
        //update the Game
        this.updateGame(keyPressed);
      }


    }
  }

  // * a private method to end the game
  #end() {
    this.gamePlay = false;
  }

}

// * Generate a new field - using Field's static method: generateField
const createField = Field.generateField(ROWS, COLS, PERCENT);


// * Generate aa welcome message
Field.welcomeMsg("\n************WELCOME TO FIND YOUR HAT************\n");



// * Create a new instance of the game by passing createField as a parameter to the new instance of Field

const gameField = new Field(createField);    //Create a new instance of Field with an empty 2D array, which line creates the empty 2D array

// * Invoke method start(...) from the instance of game object
gameField.start();



