// ─── Assignment 1 ───────────────────────────────────────────────
// Positive floating-point number: round, floor, ceil

let num1 = parseFloat(prompt("Assignment 1\nEnter a positive number (e.g. 3.45214):"));
document.write("<h3>Assignment 1</h3>");
document.write("number: " + num1 + "<br>");
document.write("round off value: " + Math.round(num1) + "<br>");
document.write("floor value: " + Math.floor(num1) + "<br>");
document.write("ceil value: " + Math.ceil(num1) + "<br>");
document.write("<hr>");

// ─── Assignment 2 ───────────────────────────────────────────────
// Negative floating-point number: round, floor, ceil

let num2 = parseFloat(prompt("Assignment 2\nEnter a negative floating point number (e.g. -2.673):"));
document.write("<h3>Assignment 2</h3>");
document.write("number: " + num2 + "<br>");
document.write("round off value: " + Math.round(num2) + "<br>");
document.write("floor value: " + Math.floor(num2) + "<br>");
document.write("ceil value: " + Math.ceil(num2) + "<br>");
document.write("<hr>");

// ─── Assignment 3 ───────────────────────────────────────────────
// Absolute value of a number

let num3 = parseFloat(prompt("Assignment 3\nEnter a number to get its absolute value (e.g. -4):"));
document.write("<h3>Assignment 3</h3>");
document.write("The absolute value of " + num3 + " is " + Math.abs(num3) + "<br>");
document.write("<hr>");

// ─── Assignment 4 ───────────────────────────────────────────────
// Dice simulator (1–6) using Math.random()

let dice = Math.floor(Math.random() * 6) + 1;
document.write("<h3>Assignment 4</h3>");
document.write("random dice value: " + dice + "<br>");
document.write("<hr>");

// ─── Assignment 5 ───────────────────────────────────────────────
// Coin toss simulator using Math.random()

let coin = Math.floor(Math.random() * 2) + 1;   // 1 = Tails, 2 = Heads
let coinResult = (coin === 2) ? "Heads" : "Tails";
document.write("<h3>Assignment 5</h3>");
document.write(coin + "<br>");
document.write("random coin value: " + coinResult + "<br>");
document.write("<hr>");

// ─── Assignment 6 ───────────────────────────────────────────────
// Random number between 1 and 100

let randomNum = Math.floor(Math.random() * 100) + 1;
document.write("<h3>Assignment 6</h3>");
document.write("random number between 1 and 100: " + randomNum + "<br>");
document.write("<hr>");

// ─── Assignment 7 ───────────────────────────────────────────────
// Parse user weight input (handles: "50", "50kgs", "50.2kgs", "50.2kilograms")

let weightInput = prompt("Assignment 7\nEnter your weight in kilograms (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");
let weight = parseFloat(weightInput);
document.write("<h3>Assignment 7</h3>");
document.write("The weight of user is " + weight + " kilograms<br>");
document.write("<hr>");

// ─── Assignment 8 ───────────────────────────────────────────────
// Secret number guessing game (1–10)

let secretNumber = Math.floor(Math.random() * 10) + 1;
let userGuess = parseInt(prompt("Assignment 8\nEnter a number between 1 and 10:"));
document.write("<h3>Assignment 8</h3>");

if (userGuess === secretNumber) {
    document.write("Your guess: " + userGuess + "<br>");
    document.write("Secret number: " + secretNumber + "<br>");
    alert("Congratulations! You guessed it right!");
} else {
    document.write("Your guess: " + userGuess + "<br>");
    document.write("Secret number was: " + secretNumber + "<br>");
    alert("Try again! The secret number was " + secretNumber);
}