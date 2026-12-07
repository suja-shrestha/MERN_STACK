// Exercise 1 – Simple if statement

// Create:
// let age = 22;


// Task:
// - Check whether age is greater than or equal to 18.
// - If true, print "You are eligible to vote."

let age = 22;

if (age >= 18) {
    console.log("You are eligible to vote.");
}

// Exercise 2 – If...else

// Create:
// let number = 7;


// Task:
// - Check whether the number is even or odd.
// - Print "Even number" or "Odd number".
// Hint: Use the modulus operator %.

let number = 8;

if (number % 2 === 0) {
    console.log("even")
}
else {
    console.log("odd")
}

// Exercise 3 – If...else if...else

// Create:
// let marks = 75;


// Use these conditions:
// Marks	Grade
// 90 or above	A
// 80–89	B
// 70–79	C
// 60–69	D
// Below 60	F

// Print the appropriate grade.
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else if (marks >= 60) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}


// Exercise 4 – Nested if

// Create:
// let age = 21;
// let hasLicense = true;


// Task:
// - First check whether age is 18 or above.
// - Inside that condition, check whether the person has a license.
// - If both are true, print "You can drive."
// - If age is below 18, print "You are too young to drive."
// - If age is 18 or above but there is no license, print "You need a driving license."
// Exercise 5 – Mini practical: Login checker
let ages = 15;
let hasLicense = true;

if (ages >= 18) {
    if (hasLicense) {
        console.log('you can drive')
    }
    else {
        console.log('you are too young to drive')
    }

}
else {
    console.log('you are too young to drive')
}

// Exercise 5 – Mini practical: Login checker
// Create:
// let username = "admin";
// let password = "12345";


// Requirements:
// - If username is "admin" AND password is "12345", print "Login successful."
// - Otherwise, print "Invalid username or password."
// Use if...else and &&.

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {

    console.log('Login Sucessfull')
}
else {
    console.log('Invalid username or password.')
}