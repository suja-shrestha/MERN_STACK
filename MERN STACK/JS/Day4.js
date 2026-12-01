/*Exercise 1 – Number conversion

Create:
let a = "100";
let b = "50.5";


- Convert a into a number.
- Convert b into a number.
- Display both values and their data types.*/

let a = "100";
let b = "50.5";

aValue = Number(a);
bValue = Number(b);

console.log(aValue, bValue, typeof(aValue), typeof(bValue));

/*Exercise 2 – String conversion

Create:
let age = 21;
let isStudent = true;


Convert both into strings and display their values and data types.*/

let age = 21;
let isStudent = true;

ageValue = String(age);
isStudentValue = String(isStudent);

console.log(ageValue, isStudentValue, typeof(ageValue), typeof(isStudentValue));

/*Exercise 3 – Boolean conversion

Find the output of:
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("Nepal"));
console.log(Boolean(null));
console.log(Boolean("0"));


Write down your predictions before running the code.*/

console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("Nepal"));
console.log(Boolean(null));
console.log(Boolean("0"));

console.log("The output will be false, true, false, true, false, true");

/*Exercise 4 – parseInt and parseFloat

Find the output:
console.log(parseInt("150.75"));
console.log(parseFloat("150.75"));
console.log(parseInt("200px"));
console.log(Number("200px"));


Explain why the last two outputs are different.*/

console.log(parseInt("150.75"));
console.log(parseFloat("150.75"));
console.log(parseInt("200px"));
console.log(Number("200px"));

console.log("The output are 150, 150.75, 200, nan and the last two answer are different because 200px is not an number its mixed with num and string while the intparse removes all decimals and strings and only takes number");


/*Exercise 5 – Template literals

Create three variables:
- studentName
- collegeName
- courseName
Display them using a multiline template literal in this format:
Student Information
Name: Sujal
College: Medhavi College
Course: BCSIT*/

let studentName="sujal";
let collegeName="medhavi";
let courseName="BCSIT";

console.log(`Student Information\nName:${studentName}\nCollege:${collegeName}\nCourse:${courseName}`);
//OR
console.log(`
Student Information
Name:${studentName}
College:${collegeName}
Course:${courseName}`);

/*Exercise 6 – Mini practical

Create a simple shopping calculation:
let productName = "Keyboard";
let price = "1500";
let quantity = "2";


Your task:
1. Convert price and quantity into numbers.
2. Calculate the total price.
3. Display the product name, price, quantity and total using template literals.
Expected output:
Product: Keyboard
Price: 1500
Quantity: 2
Total: 3000*/

let productName = "Keyboard";
let price = "1500";
let quantity = "2";

price = Number(price);
quantity = Number(quantity);
totalPrice = price * quantity;

console.log(`Product Name:${productName}
Price:${price}
Quantity:${quantity}
Total Price:${totalPrice}`);
