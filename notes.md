# Tip Calculator Notes

## HTML Notes

- `<h1>` is the main heading of the page.
- `<label>` describes what an input is for.
- `<input type="number">` lets the user enter a number.
- `id` lets JavaScript find a specific HTML element.
- `<script src="script.js"></script>` connects JavaScript to HTML.
- `<link rel="stylesheet" href="style.css">` connects CSS to HTML.

## CSS Notes

- `display: block;` makes an element take its own line.
- `margin` creates space around elements.
- `padding` creates space inside elements.
- `.container` is a reusable class for styling a group of elements.

## JavaScript Notes

- `.value` gets what the user typed into an input.
- `Number(...)` converts input text into a number.
- `const` creates a value that should not be reassigned.
- `tipAmount = bill * tip / 100` calculates a percentage.
- `toFixed(2)` formats a number to 2 decimal places.
- `||` means OR.
- `return` stops the function early.

## Bugs I Fixed

- Fixed an `id` mismatch when JavaScript could not find the bill input.
- Fixed a container issue where the white card was empty because the `<div>` closed too early.

## Things I Learned

- I learned how to get user input from a webpage.
- I learned how to calculate a percentage using JavaScript.
- I learned how to show a calculated result on the page.
- I learned how to handle empty inputs with an `if` statement.