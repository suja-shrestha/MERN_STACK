/*Exercise 1 – Identify data types

Create five variables:
- name with a text value.
- age with a number.
- isStudent with a Boolean.
- address without assigning a value.
- selectedCourse with null.
Print all five values.*/

let name = "Sujal"
let age = 12;
let isStudent = true;
let address;
let selectedCourse = null;

console.log(`${name}\n${age}\n${isStudent}\n${address}\n${selectedCourse}`);


//Exercise 2 – Check data types
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof address);
console.log(typeof selectedCourse);

/*Exercise 3 – String vs Number

Create:
let a = "50";
let b = 50;


Print:
1. The data type of a.
2. The data type of b.
3. The result of a + b.
4. The result of b + 50.
Try predicting the output before running the code.*/

let a = "50";
let b = 50;

console.log(typeof a);
console.log(typeof b);
console.log(a+b);
console.log(b+50);

//Exercise 4 – Undefined vs Null
let firstVariable;
let secondVariable = null;

console.log(firstVariable, secondVariable);
console.log(typeof firstVariable, typeof secondVariable);
console.log("The main difference is undefined is not intentional and null is intentionally declared");

/*Exercise 5 – Mini practical

Create a student information program with these variables:
- Student name.
- Age.
- Is the student enrolled?
- Student address.
- Selected course.
Print each value along with its data type.*/

// Student information
let studentName = "Sujal";
let Age = 21;
let isEnrolled = true;
let studentAddress = "Bhaktapur";
let SelectedCourse = null;

// Display values and their data types
console.log(studentName, typeof studentName);
console.log(Age, typeof Age);
console.log(isEnrolled, typeof isEnrolled);
console.log(studentAddress, typeof studentAddress);
console.log(SelectedCourse, typeof SelectedCourse);