/*0. Day 5 exercises
Complete these yourself. Don't worry about speed.

Exercise 1 – Arithmetic operators

Create:
let a = 20;
let b = 6;


Print:
- Addition
- Subtraction
- Multiplication
- Division
- Modulus
- Exponentiation (a ** b)*/
let a = 20;
let b = 6;

let addition= a+b;
let sub = a-b;
let multi = a*b;
let division = a/b;
let modulus = a%b;
let exponentiation = a**b;

console.log(addition, sub, multi, division, modulus, exponentiation);

/*Exercise 2 – Assignment operators

Create:
let score = 50;


Perform these operations one by one and print the score after each:
- Add 20 using +=
- Subtract 10 using -=
- Multiply by 2 using *=
- Divide by 4 using /=*/

let score = 50;

score += 20;
console.log(score); // 70

score -= 10;
console.log(score); // 60

score *= 2;
console.log(score); // 120

score /= 4;
console.log(score); // 30


/*Exercise 3 – Comparison operators

Predict the output:
console.log(20 > 10);
console.log(20 < 10);
console.log(10 == "10");
console.log(10 === "10");
console.log(15 !== 15);
console.log(20 >= 20);*/

console.log(20 > 10);
console.log(20 < 10);
console.log(10 == "10");
console.log(10 === "10");
console.log(15 !== 15);
console.log(20 >= 20);

console.log("Output will be true, false, true, false, false, true");

/*Exercise 4 – Increment and decrement
let count = 5;

count++;
count++;
count--;

console.log(count);


Find the output and explain why.*/

let count = 5;

count++;
count++;
count--;

console.log(count);

console.log("the output will be 6 because it added 1 two times and minus 1 one time");

/*Exercise 5 – Mini practical

Create two variables:
let studentName = "Sujal";
let marks = 75;


Print a message showing:
- Student name
- Marks
- Whether marks are greater than or equal to 40
- Whether marks are equal to 100
Use template literals to display the result.*/

let studentName = "Sujal";
let marks = 75;

console.log(`
Student: ${studentName}
Marks: ${marks}
Passed: ${marks >= 40}
Full Marks: ${marks === 100}
`);