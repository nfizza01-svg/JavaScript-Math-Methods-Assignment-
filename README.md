# 📐 JavaScript Math Methods — Assignment #26–30

A collection of 8 JavaScript programs demonstrating the use of JavaScript's built-in **Math object methods**, including rounding, absolute value, random number generation, and number parsing.

---

## 📁 File Structure

```
project-folder/
├── index.html               # Main HTML file
└── script.js     # All 8 JavaScript programs
```

---

## 📋 Assignments Overview

| # | Title | Description | Key Methods |
|---|-------|-------------|-------------|
| 1 | Positive Number — Round, Floor, Ceil | Takes a positive float and displays round, floor, ceil values | `Math.round()` `Math.floor()` `Math.ceil()` |
| 2 | Negative Number — Round, Floor, Ceil | Same as above but with a negative float to show different behavior | `Math.round()` `Math.floor()` `Math.ceil()` |
| 3 | Absolute Value | Displays the absolute (non-negative) value of any number | `Math.abs()` |
| 4 | Dice Simulator | Simulates a 6-sided dice roll (1–6) | `Math.random()` `Math.floor()` |
| 5 | Coin Toss Simulator | Randomly outputs Heads or Tails | `Math.random()` `Math.floor()` |
| 6 | Random Number (1–100) | Generates a random integer between 1 and 100 | `Math.random()` `Math.floor()` |
| 7 | Weight Parser | Parses weight input in any format (50, 50kgs, 50.2kilograms) | `parseFloat()` |
| 8 | Secret Number Game | User guesses a secret number between 1–10 | `Math.random()` `parseInt()` |

---

## 📝 Detailed Descriptions

### Assignment 1 — Positive Number: Round, Floor, Ceil
Prompts the user to enter a positive floating-point number and displays its rounded, floored, and ceiled values.
```
Input:  3.45214
Output: number: 3.45214
        round off value: 3
        floor value: 3
        ceil value: 4
```

### Assignment 2 — Negative Number: Round, Floor, Ceil
Same operations on a negative float — demonstrates how `floor` and `ceil` behave differently for negatives.
```
Input:  -2.673
Output: number: -2.673
        round off value: -3
        floor value: -3
        ceil value: -2
```

### Assignment 3 — Absolute Value
Takes any number from the user and displays its absolute value using `Math.abs()`.
```
Input:  -4
Output: The absolute value of -4 is 4
```

### Assignment 4 — Dice Simulator
Simulates a six-sided dice using `Math.random()`. Output is always between 1 and 6.
```
Output: random dice value: 4
```

### Assignment 5 — Coin Toss Simulator
Randomly generates 1 (Tails) or 2 (Heads) and displays the coin result.
```
Output: 2
        random coin value: Heads
```

### Assignment 6 — Random Number (1–100)
Generates and displays a random integer between 1 and 100 inclusive.
```
Output: random number between 1 and 100: 84
```

### Assignment 7 — Weight Parser
Asks the user for their weight. Accepts multiple input formats and extracts the numeric value using `parseFloat()`.
```
Input:  50kgs  /  50.2kilograms  /  50
Output: The weight of user is 50 kilograms
```

### Assignment 8 — Secret Number Guessing Game
Generates a secret number from 1–10. The user guesses and gets feedback via `alert()`.
```
Secret: 7  |  Guess: 7  →  Congratulations! You guessed it right!
Secret: 7  |  Guess: 3  →  Try again! The secret number was 7
```

---

## 📚 Math Methods Reference

| Method | Description | Example |
|--------|-------------|---------|
| `Math.round(x)` | Rounds to nearest integer | `Math.round(3.5)` → `4` |
| `Math.floor(x)` | Rounds DOWN to nearest integer | `Math.floor(3.9)` → `3` |
| `Math.ceil(x)` | Rounds UP to nearest integer | `Math.ceil(3.1)` → `4` |
| `Math.abs(x)` | Returns absolute (positive) value | `Math.abs(-4)` → `4` |
| `Math.random()` | Returns random float between 0.0–0.999 | `Math.random()` → `0.742` |
| `parseFloat(str)` | Parses a string into a decimal number | `parseFloat('50kgs')` → `50` |
| `parseInt(str)` | Parses a string into an integer | `parseInt('7')` → `7` |

---

## ▶️ How to Run

1. Clone or download this repository
2. Make sure both files are in the **same folder**
3. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
4. Answer the prompts one by one — results will appear on the page

> **Note:** Make sure the `src` path in `index.html` points correctly to the JS file:
> ```html
> <script src="script.js"></script>
> ```

---

## 🛠️ Built With

- HTML5
- Vanilla JavaScript
- JavaScript `Math` Object

---

*Assignment #26–30 | JavaScript Math Methods*
