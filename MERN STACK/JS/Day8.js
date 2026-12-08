// Exercise 1 – switch statement

// Create:
// let day = 5;


// Task:
// - Use switch to check the day.
// - 1 = Sunday
// - 2 = Monday
// - 3 = Tuesday
// - 4 = Wednesday
// - 5 = Thursday
// - 6 = Friday
// - 7 = Saturday
// - Use default for invalid days.
// Print the day name.

let day = 5;
switch(day){
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid Day")
}

// Exercise 2 – Ternary operator

// Create:
// let age = 17;


// Task:
// - Check whether the person is eligible to vote.
// - If age is 18 or above, print "Eligible".
// - Otherwise, print "Not eligible".
// - Use the ternary operator.

let age = 17;

let voter = age>=18 ? "Eligible" : "Not Eligible";
console.log(voter)

// Exercise 3 – Truthy and Falsy

// Predict the output:
// console.log(Boolean(0));
// console.log(Boolean("Hello"));
// console.log(Boolean(""));
// console.log(Boolean("0"));
// console.log(Boolean(null));
// console.log(Boolean(100));
// console.log(Boolean([]));
// console.log(Boolean(undefined));
console.log(Boolean(0));
console.log(Boolean("Hello"));
console.log(Boolean(""));
console.log(Boolean("0"));
console.log(Boolean(null));
console.log(Boolean(100));
console.log(Boolean([]));
console.log(Boolean(undefined));

console.log(`The out will be false, true, false, true, false, true, true, false`);

// Exercise 4 – If with truthy/falsy

// Create:
// let username = "";


// Task:
// - Check whether username exists using if...else.
// - If it exists, print "Username found".
// - Otherwise, print "Username is empty".

let username = "";

console.log(`${username ? "Username Found" : "Username is empty"}`);

// Exercise 5 – Mini practical

// Create:
// let marks = 85;
// let attendance = 80;


// Task:
// - First check whether marks are at least 40 AND attendance is at least 75.
// - Store the result in isPassed.
// - Use a ternary operator to display "Congratulations! You passed." or "Sorry! You failed."

let marks = 85;
let attendance = 80;

let isPassed = marks >= 40 && attendance >= 75?"You passed.":"Sorry! You failed."
console.log(isPassed)

//or

let markss = 85;
let attendancee = 80;

let isPassedd = markss >= 40 && attendancee >= 75;

let result = isPassedd
    ? "Congratulations! You passed."
    : "Sorry! You failed.";

console.log(result);