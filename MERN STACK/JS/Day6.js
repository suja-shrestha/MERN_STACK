// Exercise 1 – AND operator

// Predict the output:
// console.log(10 > 5 && 20 > 10);
// console.log(10 > 5 && 20 < 10);
// console.log(5 > 10 && 20 > 10);

console.log(10 > 5 && 20 > 10);
console.log(10 > 5 && 20 < 10);
console.log(5 > 10 && 20 > 10);

console.log("the output will be true, false, false")

// Exercise 2 – OR operator

// Predict the output:
// console.log(10 > 5 || 20 < 10);
// console.log(10 < 5 || 20 < 10);
// console.log(10 < 5 || 20 > 10);

console.log(10 > 5 || 20 < 10);
console.log(10 < 5 || 20 < 10);
console.log(10 < 5 || 20 > 10);

console.log("The output will be true, false, true")

// Exercise 3 – NOT operator

// Predict the output:
// console.log(!true);
// console.log(!false);

// let isStudent = true;
// console.log(!isStudent);

console.log(!true);
console.log(!false);

let isStudent = true;
console.log(!isStudent);

console.log("The output will be false , true, false");

// Exercise 4 – Combined operators

// Create these variables:
// let age = 20;
// let hasLicense = true;
// let hasCar = false;

// Find the output of:
// console.log(age >= 18 && hasLicense);
// console.log(hasLicense || hasCar);
// console.log(!hasCar);
// console.log(age >= 18 && hasLicense && hasCar);

let age = 20;
let hasLicense = true;
let hasCar = false;

console.log(age >= 18 && hasLicense);
console.log(hasLicense || hasCar);
console.log(!hasCar);
console.log(age >= 18 && hasLicense && hasCar);

console.log("The output will be true, true, true, false")


// Exercise 5 – Mini practical

// A student passes an exam if:
// - Marks are greater than or equal to 40.
// - Attendance is greater than or equal to 75.
// Create:
// let marks = 65;
// let attendance = 80;


// Tasks:
// 1. Check both conditions using &&.
// 2. Store the result in a variable called isPassed.
// 3. Print the result using a template literal.


let marks = 65;
let attendance = 80;

if(marks >= 40 && attendance >= 75){

    let isPassed="passed"
    console.log(`The student ${isPassed} the exam with ${marks}% marks and ${attendance} attendance`);
}

//Another solution

let markss = 65;
let attendances = 80;

let isPassed = markss >= 40 && attendances >= 75;

console.log(`Exam passed: ${isPassed}`);
