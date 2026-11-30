//Exercise 1
//Create three variables:
let name;
let age;
let clzName;

name = "Sujal Shrestha";
age = 12;
clzName = "Medhavi Clz";

console.log(name, age, clzName);
console.log(`${name}\n${age}\n${clzName}`);

//Exercise 2
/*Reassign variables
1. Create a variable named city with the value "Kathmandu".
2. Display it.
3. Change its value to "Bhaktapur".
4. Display it again.*/

let city;

city = "Kathmandu";
console.log(city);

city = "Bhaktapur";
console.log(city)

/*Exercise 3 – let vs const

Create:
- A let variable named salary with a value of 20000.
- A const variable named country with a value of "Nepal".
Display both.

Then change the salary to 25000 and display it again.

Do not try to reassign the country variable yet.*/
let salary = 20000;
const country = "Nepal";

console.log(`${salary}\n${country}`);

salary = 25000;

console.log(salary);

/*Exercise 4 – Identify the mistakes

Which of these variable declarations are invalid? Explain why.
let firstName = "Sujal";

let 2age = 21;

const college = "Medhavi";

let user name = "Ram";

var totalPrice = 500;*/

console.log("Mistake is in the let 2age it starts with number and user name there is a space in the middle");

/* Exercise 5 – Mini practical

Create a program that stores the following information using variables:
- Student name.
- Student age.
- College name.
- Course name.
- Semester.
Display all five values in the console.*/

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", (e) => {
//Helps prevent reload after submit button is clicked
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const college = document.getElementById("college").value;
  const course = document.getElementById("course").value;
  const semester = document.getElementById("semester").value;

  // Hide the entire form card
  document.getElementById("card").style.display = "none";

  // Show the result card
  const result = document.getElementById("result");
  result.style.display = "block";

  result.innerHTML = `
    <h2>Student Details</h2>
    <p>Name: ${name}</p>
    <p>Age: ${age}</p>
    <p>College: ${college}</p>
    <p>Course: ${course}</p>
    <p>Semester: ${semester}</p>
  `;
});
