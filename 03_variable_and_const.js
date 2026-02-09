// ==============================
// Variable Declarations
// ==============================

const accountId = 14453;
// const is used to create a variable whose value cannot be reassigned (changed to something else).
// prevent accidental change, just like final in java

let accountEmail = "rudra29432.com";
// let is used to declare a variable whose value CAN change later.

var accountpass = "xxxx";
// var is the old way to declare variables in JavaScript (before ES6).

/*
var is avoided in modern JavaScript because it is function-scoped,
allows redeclaration, and has confusing hoisting behavior.
let and const provide block scope and safer variable handling.
*/

/*
Block scope means:
A variable is accessible ONLY inside the { } block where it is declared.

Blocks are created by:
- if
- for
- while
- function
- { } (curly braces)
*/

// ==============================
// Value Updates
// ==============================

accountcity = "Gurugram";
accountEmail = "bxa.com";
accountpass = "yyyyy";
accountcity = "Ghaziabad";

// ==============================
// Console Output (Basic)
// ==============================

console.log(
  accountId + " " + accountEmail + " " + accountpass + " " + accountcity
);

console.log(
  `My accountEmail is ${accountEmail} and password is ${accountpass} and city is ${accountcity}`
);

// console.log can be used in:
// - printing statements
// - template literals (fstring of javascript)
// - printing String + variable
// - printing multiple values

// ==============================
// console.table Examples
// ==============================

// console.table() prints arrays or objects in table format in the console.

console.table([accountEmail, accountpass, accountcity]);

let students = [
  { name: "Rudra", age: 21, city: "Delhi" },
  { name: "Aman", age: 22, city: "Noida" },
  { name: "Rahul", age: 20, city: "Lucknow" },
];

console.table(students);

// ==============================
// console.error Example
// ==============================

// console.error() is used to print error messages in the console.
// It usually shows output in red color to indicate an error.
// Useful for debugging, custom errors, and identifying issues.

console.error("something is wrong");

// ==============================
// Undefined Variable Example
// ==============================

// If we declare a variable but do not initialize it,
// JavaScript prints it as undefined.

let state;

console.log(
  accountId +
    " " +
    accountEmail +
    " " +
    accountpass +
    " " +
    accountcity +
    " " +
    state
);
