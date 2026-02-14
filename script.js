// ----------------------------------------------------------------------------
// SETUP - Get the canvas ready (don't modify this section)
// ----------------------------------------------------------------------------
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');


// ----------------------------------------------------------------------------
// HELPER FUNCTIONS - Use these to draw! (Similar to Khan Academy)
// ----------------------------------------------------------------------------

// Set the fill colour for shapes
// Usage: fill('red') or fill('#FF0000') or fill('rgb(255, 0, 0)')
function fill(color) {
    ctx.fillStyle = color;
}

// Set the outline colour for shapes
// Usage: stroke('black') or stroke('#000000')
function stroke(color) {
    ctx.strokeStyle = color;
}

// Set the outline thickness
// Usage: strokeWeight(3)
function strokeWeight(weight) {
    ctx.lineWidth = weight;
}

// Draw a rectangle
// Usage: rect(x, y, width, height)
function rect(x, y, w, h) {
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
}

// Fill the entire canvas with a colour (call this first in draw!)
// Usage: background('skyblue') or background('#87CEEB')
function background(color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Get a random number between min and max
// Usage: let size = random(10, 50)
function random(min, max) {
    return Math.random() * (max - min) + min;
}

// ----------------------------------------------------------------------------
// Variables
// ----------------------------------------------------------------------------

var firstNumber = 0; // Variable for the first digit of the code
var secondNumber = 0; // Variable for the second digit of the code
var thirdNumber = 0; // Variable for the third digit of the code
var fourthNumber = 0; // Variable for the fourth digit of the code
var buttonCount = 0; // Variable to count how many times a button has been pressed
var defaultSquaresY = 10; // Variable to set the default Y position of the squares behind each digit
var correctCodeCounter = 0; // Variable to count how many times the user has guessed correctly
var incorrectCodeCounter = 0; // Variable to count how many times user has guessed incorrectly
var accuracy = 100; // Variable to calculate the accuracy of the user

var incorrectSquareFirstNumberY = -1000; // Variable to set the Y position of the incorrect square behind the first digit
var incorrectSquareSecondNumberY = -1000; // Variable to set the Y position of the incorrect square behind the second digit
var incorrectSquareThirdNumberY = -1000; // Variable to set the Y position of the incorrect square behind the third digit
var incorrectSquareFourthNumberY = -1000; // Variable to set the Y position of the incorrect square behind the fourth digit

var correctSquareFirstNumberY = -1000; // Variable to set the Y position of the correct square behind the first digit
var correctSquareSecondNumberY = -1000; // Variable to set the Y position of the correct square behind the second digit
var correctSquareThirdNumberY = -1000; // Variable to set the Y position of the correct square behind the third digit
var correctSquareFourthNumberY = -1000; // Variable to set the Y position of the correct square behind the fourth digit

var wrongPosSquareFirstNumberY = -1000; // Variable to set the X position of the wrong position square behind the first digit
var wrongPosSquareSecondNumberY = -1000; // Variable to set the X position of the wrong position square behind the second digit
var wrongPosSquareThirdNumberY = -1000; // Variable to set the X position of the wrong position square behind the third digit
var wrongPosSquareFourthNumberY = -1000; // Variable to set the X position of the wrong position square behind the fourth digit

var correctFirstNumber = 1; // Variable to set the correct first digit of the code
var correctSecondNumber = 1; // Variable to set the correct second digit of the code
var correctThirdNumber = 1; // Variable to set the correct third digit of the code
var correctFourthNumber = 1; // Variable to set the correct fourth digit of the code

// ----------------------------------------------------------------------------
// Fundalmental Functions to make the program work
// ----------------------------------------------------------------------------

// Code Randomizer (Min value is 1, max value is 9)
function randomizer() {
    correctFirstNumber = Math.floor(random(1, 10));
    correctSecondNumber = Math.floor(random(1, 10));
    correctThirdNumber = Math.floor(random(1, 10));
    correctFourthNumber = Math.floor(random(1, 10));
}

// randomizes the initial code
randomizer();

// Evaluates the guess
function evaluateGuess() {
    if (firstNumber == correctFirstNumber) // If the first number is correct, set the correct square Y position to 10
        correctSquareFirstNumberY = 10;

    if (secondNumber == correctSecondNumber) // If the second number is correct, set the correct square Y position to 10
        correctSquareSecondNumberY = 10;

    if (thirdNumber == correctThirdNumber) // If the third number is correct, set the correct square Y position to 10
        correctSquareThirdNumberY = 10;

    if (fourthNumber == correctFourthNumber) // If the fourth number is correct, set the correct square Y position to 10
        correctSquareFourthNumberY = 10;

    if (firstNumber != correctFirstNumber && firstNumber != correctSecondNumber && firstNumber != correctThirdNumber && firstNumber != correctFourthNumber)
        incorrectSquareFirstNumberY = 10; // If the first number is incorrect, and it does not equal to any of the correct digits, set the incorrect square Y position to 10

    if (secondNumber != correctFirstNumber && secondNumber != correctSecondNumber && secondNumber != correctThirdNumber && secondNumber != correctFourthNumber)
        incorrectSquareSecondNumberY = 10; // If the second number is incorrect, and it does not equal to any of the correct digits, set the incorrect square Y position to 10

    if (thirdNumber != correctFirstNumber && thirdNumber != correctSecondNumber && thirdNumber != correctThirdNumber && thirdNumber != correctFourthNumber)
        incorrectSquareThirdNumberY = 10; // If the third number is incorrect, and it does not equal to any of the correct digits, set the incorrect square Y position to 10

    if (fourthNumber != correctFirstNumber && fourthNumber != correctSecondNumber && fourthNumber != correctThirdNumber && fourthNumber != correctFourthNumber)
        incorrectSquareFourthNumberY = 10; // If the fourth number is incorrect, and it does not equal to any of the correct digits, set the incorrect square Y position to 10

    if (
        (firstNumber == correctSecondNumber && firstNumber != correctFirstNumber) ||
        (firstNumber == correctThirdNumber && firstNumber != correctFirstNumber) ||
        (firstNumber == correctFourthNumber && firstNumber != correctFirstNumber)
    ) wrongPosSquareFirstNumberY = 10; // If the first number equals to a correct digit but it's in the wrong position, set the wrong position square Y position to 10

    if (
        (secondNumber == correctFirstNumber && secondNumber != correctSecondNumber) ||
        (secondNumber == correctThirdNumber && secondNumber != correctSecondNumber) ||
        (secondNumber == correctFourthNumber && secondNumber != correctSecondNumber)
    ) wrongPosSquareSecondNumberY = 10; // If the second number equals to a correct digit but it's in the wrong position, set the wrong position square Y position to 10

    if (
        (thirdNumber == correctFirstNumber && thirdNumber != correctThirdNumber) ||
        (thirdNumber == correctSecondNumber && thirdNumber != correctThirdNumber) ||
        (thirdNumber == correctFourthNumber && thirdNumber != correctThirdNumber)
    ) wrongPosSquareThirdNumberY = 10; // If the third number equals to a correct digit but it's in the wrong position, set the wrong position square Y position to 10

    if (
        (fourthNumber == correctFirstNumber && fourthNumber != correctFourthNumber) ||
        (fourthNumber == correctSecondNumber && fourthNumber != correctFourthNumber) ||
        (fourthNumber == correctThirdNumber && fourthNumber != correctFourthNumber)
    ) wrongPosSquareFourthNumberY = 10; // If the fourth number equals to a correct digit but it's in the wrong position, set the wrong position square Y position to 10
}

// Erases all numbers
function reset() {
    buttonCount = 0;
    firstNumber = 0;
    secondNumber = 0;
    thirdNumber = 0;
    fourthNumber = 0;

    incorrectSquareFirstNumberY = -1000;
    incorrectSquareSecondNumberY = -1000;
    incorrectSquareThirdNumberY = -1000;
    incorrectSquareFourthNumberY = -1000;

    correctSquareFirstNumberY = -1000;
    correctSquareSecondNumberY = -1000;
    correctSquareThirdNumberY = -1000;
    correctSquareFourthNumberY = -1000;

    wrongPosSquareFirstNumberY = -1000;
    wrongPosSquareSecondNumberY = -1000;
    wrongPosSquareThirdNumberY = -1000;
    wrongPosSquareFourthNumberY = -1000;

    defaultSquaresY = 10;

    document.getElementById('firstNumber').innerHTML = "";
    document.getElementById('secondNumber').innerHTML = "";
    document.getElementById('thirdNumber').innerHTML = "";
    document.getElementById('fourthNumber').innerHTML = "";
}

// ----------------------------------------------------------------------------
// Inputing numbers into digits of the code functions
// ----------------------------------------------------------------------------

function number1() { // Number 1 function
    if (buttonCount == 0) {
        firstNumber = 1;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 1;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 1;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 1;
        buttonCount = 4;
    }
}

function number2() { // Number 2 function
    if (buttonCount == 0) {
        firstNumber = 2;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 2;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 2;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 2;
        buttonCount = 4;
    }
}

function number3() { // Number 3 function
    if (buttonCount == 0) {
        firstNumber = 3;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 3;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 3;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 3;
        buttonCount = 4;
    }
}

function number4() { // Number 4 function
    if (buttonCount == 0) {
        firstNumber = 4;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 4;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 4;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 4;
        buttonCount = 4;
    }
}

function number5() { // Number 5 function
    if (buttonCount == 0) {
        firstNumber = 5;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 5;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 5;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 5;
        buttonCount = 4;
    }
}

function number6() { // Number 6 function
    if (buttonCount == 0) {
        firstNumber = 6;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 6;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 6;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 6;
        buttonCount = 4;
    }
}

function number7() { // Number 7 function
    if (buttonCount == 0) {
        firstNumber = 7;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 7;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 7;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 7;
        buttonCount = 4;
    }
}

function number8() { // Number 8 function
    if (buttonCount == 0) {
        firstNumber = 8;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 8;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 8;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 8;
        buttonCount = 4;
    }
}

function number9() { // Number 9 function
    if (buttonCount == 0) {
        firstNumber = 9;
        buttonCount = 1;
    } else if (buttonCount == 1) {
        secondNumber = 9;
        buttonCount = 2;
    } else if (buttonCount == 2) {
        thirdNumber = 9;
        buttonCount = 3;
    } else if (buttonCount == 3) {
        fourthNumber = 9;
        buttonCount = 4;
    }
}

function enter() {// Enter function
    if (buttonCount == 4) {
        buttonCount = 5;
        evaluateGuess();
    } else if (buttonCount == 5) { // add 1 to the code counter if the code is correct, and randomize the code if the code count is less than 9999
        if (
            firstNumber === correctFirstNumber &&
            secondNumber === correctSecondNumber &&
            thirdNumber === correctThirdNumber &&
            fourthNumber === correctFourthNumber && correctCodeCounter < 9999
        ) {
            correctCodeCounter++;
            randomizer();
            accuracy = Math.floor((correctCodeCounter / (correctCodeCounter + incorrectCodeCounter)) * 100); // Updates user accuracy 
        } else if (buttonCount == 5 && incorrectCodeCounter < 9999) { // add 1 to the incorrect code counter if the code is incorrect, and the incorrect code counter is less than 9999
            incorrectCodeCounter++;
            accuracy = Math.floor((correctCodeCounter / (correctCodeCounter + incorrectCodeCounter)) * 100); // Updates user accuracy
        }

        // Resets game
        reset();
    }
}


function backspace() { // Backspace function
    if (buttonCount == 4) {
        buttonCount = 3;
        fourthNumber = 0;
    } else if (buttonCount == 3) {
        buttonCount = 2;
        thirdNumber = 0;
    } else if (buttonCount == 2) {
        buttonCount = 1;
        secondNumber = 0;
    } else if (buttonCount == 1) {
        buttonCount = 0;
        firstNumber = 0;
    }
}
// ----------------------------------------------------------------------------
// Button event listeners + keyboard event listeners
// ----------------------------------------------------------------------------

// Connects buttons in js to html
const button1 = document.getElementById('button1');
const button2 = document.getElementById('button2');
const button3 = document.getElementById('button3');
const button4 = document.getElementById('button4');
const button5 = document.getElementById('button5');
const button6 = document.getElementById('button6');
const button7 = document.getElementById('button7');
const button8 = document.getElementById('button8');
const button9 = document.getElementById('button9');
const button10 = document.getElementById('button10');
const button11 = document.getElementById('button11');

button1.addEventListener('click', () => { // detects if button 1 is pressed, input 1 to whatever current digit the user is on
    number1();
});

button2.addEventListener('click', () => { // detects if button 2 is pressed, input 2 to whatever current digit the user is on
    number2();
});

button3.addEventListener('click', () => { // detects if button 3 is pressed, input 3 to whatever current digit the user is on
    number3();
});

button4.addEventListener('click', () => { // detects if button 4 is pressed, input 4 to whatever current digit the user is on
    number4();
});

button5.addEventListener('click', () => { // detects if button 5 is pressed, input 5 to whatever current digit the user is on
    number5();
});

button6.addEventListener('click', () => { // detects if button 6 is pressed, input 6 to whatever current digit the user is on
    number6();
});

button7.addEventListener('click', () => { // detects if button 7 is pressed, input 7 to whatever current digit the user is on
    number7();
});

button8.addEventListener('click', () => { // detects if button 8 is pressed, input 8 to whatever current digit the user is on
    number8();
});

button9.addEventListener('click', () => { // detects if button 9 is pressed, input 9 to whatever current digit the user is on
    number9();
});

// Evaluates each digit of the code to see if it is in the correct, wrong position, or incorrect position, then resets the game if the code is correct, and adds 1 to the code counter
button10.addEventListener('click', () => {
    enter();
});

button11.addEventListener('click', () => { // detects if button 11 is pressed, removes the current digit the user is on
    backspace();
});

// Keyboard event listeners (Uses exact same functions as button event listeners)
document.addEventListener('keydown', function(event) {
    if (event.key === '1') { // detects if the 1 key is pressed, input 1 to whatever current digit the user is on
        number1();
    }
    if (event.key === '2') { // detects if the 2 key is pressed, input 2 to whatever current digit the user is on
        number2();
    }

    if (event.key === '3') { // detects if the 3 key is pressed, input 3 to whatever current digit the user is on
        number3();
    }

    if (event.key === '4') { // detects if the 4 key is pressed, input 4 to whatever current digit the user is on
        number4();
    }

    if (event.key === '5') { // detects if the 5 key is pressed, input 5 to whatever current digit the user is on
        number5();
    }
    if (event.key === '6') { // detects if the 6 key is pressed, input 6 to whatever current digit the user is on
        number6();
    }

    if (event.key === '7') { // detects if the 7 key is pressed, input 7 to whatever current digit the user is on
        number7();
    }

    if (event.key === '8') { // detects if the 8 key is pressed, input 8 to whatever current digit the user is on
        number8();
    }

    if (event.key === '9') { // detects if the 9 key is pressed, input 9 to whatever current digit the user is on
        number9();
    }
    if (event.key === 'Backspace') { // detects if the backspace key is pressed, removes the current digit the user is on
        backspace();
    }
    if (event.key === 'Enter') { // detects if the enter key is pressed, evaluates the code
        enter();
    }
});
// ----------------------------------------------------------------------------
// Drawing function
// ----------------------------------------------------------------------------

function draw() {
    background('gray'); // Default background

    // First Number (Default)
    stroke('black');
    strokeWeight(5);
    fill('#F9F5EC');
    rect(60, defaultSquaresY, 150, 180);

    // Second Number (Default)
    stroke('black');
    strokeWeight(5);
    fill('#F9F5EC');
    rect(255, defaultSquaresY, 150, 180);

    // Third Number (Default)
    stroke('black');
    strokeWeight(5);
    fill('#F9F5EC');
    rect(455, defaultSquaresY, 150, 180);

    // Fourth Number (Default)
    stroke('black');
    strokeWeight(5);
    fill('#F9F5EC');
    rect(655, defaultSquaresY, 150, 180);

    // ----------------------------------------------------------------------------
    // Incorrect Number Squares
    // ----------------------------------------------------------------------------

    // First Number (Incorrect)
    stroke('black');
    strokeWeight(5);
    fill('#FF0800');
    rect(60, incorrectSquareFirstNumberY, 150, 180);

    // Second Number (Incorrect)
    stroke('black');
    strokeWeight(5);
    fill('#FF0800');
    rect(255, incorrectSquareSecondNumberY, 150, 180);

    // Third Number (Incorrect)
    stroke('black');
    strokeWeight(5);
    fill('#FF0800');
    rect(455, incorrectSquareThirdNumberY, 150, 180);

    // fourth Number (Incorrect)
    stroke('black');
    strokeWeight(5);
    fill('#FF0800');
    rect(655, incorrectSquareFourthNumberY, 150, 180);

    // ----------------------------------------------------------------------------
    // Correct Number Squares
    // ----------------------------------------------------------------------------

    // First Number (Correct)
    stroke('black');
    strokeWeight(5);
    fill('#88E788');
    rect(60, correctSquareFirstNumberY, 150, 180);

    // Second Number (Correct)
    stroke('black');
    strokeWeight(5);
    fill('#88E788');
    rect(255, correctSquareSecondNumberY, 150, 180);

    // Third Number (Correct)    
    stroke('black');
    strokeWeight(5);
    fill('#88E788');
    rect(455, correctSquareThirdNumberY, 150, 180);

    // fourth Number (Correct)
    stroke('black');
    strokeWeight(5);
    fill('#88E788');
    rect(655, correctSquareFourthNumberY, 150, 180);

    // ----------------------------------------------------------------------------
    // Wrong Position Number Squares
    // ----------------------------------------------------------------------------

    // First Number (Wrong Position)
    stroke('black');
    strokeWeight(5);
    fill('#FEE12B');
    rect(60, wrongPosSquareFirstNumberY, 150, 180);

    // Second Number (Wrong Position)
    stroke('black');
    strokeWeight(5);
    fill('#FEE12B');
    rect(255, wrongPosSquareSecondNumberY, 150, 180);

    // Third Number (Wrong Position)
    stroke('black');
    strokeWeight(5);
    fill('#FEE12B');
    rect(455, wrongPosSquareThirdNumberY, 150, 180);

    // fourth Number (Wrong Position)
    stroke('black');
    strokeWeight(5);
    fill('#FEE12B');
    rect(655, wrongPosSquareFourthNumberY, 150, 180);


    // Adds numbers to the canvas based on user input
    document.getElementById('firstNumber').innerHTML = firstNumber || "";
    document.getElementById('secondNumber').innerHTML = secondNumber || "";
    document.getElementById('thirdNumber').innerHTML = thirdNumber || "";
    document.getElementById('fourthNumber').innerHTML = fourthNumber || "";

    // Adds a number to correct guesses counter to track the number of times the code has been cracked
    document.getElementById('correctCodeCounter').innerHTML = correctCodeCounter;

    // Adds a number to incorrect guesses counter to track the number of times the code has been cracked
    document.getElementById('incorrectCodeCounter').innerHTML = incorrectCodeCounter;

    // Adds a percentage to the accuracy tracker to track the accuracy of the user
    document.getElementById('accuracyTracker').innerHTML = `${accuracy}%`;

}
// animation loop (ONLY ONCE)
function animate() {
    draw();
    requestAnimationFrame(animate);
}

// start the loop
animate();






