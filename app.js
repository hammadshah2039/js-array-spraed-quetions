// Question 1
// Destructure the first and second values.



// const fruits = ["Apple", "Banana", "Orange"];



// const [one,two,] = fruits

// console.log(one,two);

// Question 2
// Skip the second element.



// const colors = ["Red", "Green", "Blue"];

// const [first,,third] = colors

// console.log(first,third);


// Question 3
// Store the remaining values in another array.



// const numbers = [10, 20, 30, 40, 50];


// const [one,...others] = numbers

// console.log(one,others);


// Question 4
// Swap two variables using destructuring.





// let a = 5;

// let b = 10;


// let [one,two] = [b,a]
// console.log("a",one,"b",two);


// Question 5
// Give default values.

// const names = ["Ali"];

// const[one]= names
// const result = [`${one} Ahmed`];
// console.log(result);

// Question 6
// Nested array destructuring.

// const data = ["HTML", ["CSS", "JavaScript"]];

// const [one,two,three]= data
// const result = [`${one},${two}`];
// console.log(result);

// Question 7
// Destructure all values.

// const marks = [80, 90, 95];

// const [a, b, c] = marks;

// console.log(a, b, c);

// Question 8
// Destructure name and age.

// const user = {

// name: "Hasan",

// age: 23,

// city: "Lahore"

// };

// const {name,age} = user;
// console.log(name,age);

// Question 9
// Rename variables.

// const student = {

// name: "Ayesha",

// class: "10th"

// };

// const {name:studentName,class:studentClass}=student
// console.log(studentName);
// console.log(studentClass);

// Question 10
// Use default value.

// const employee = {

// name: "Ahmed"

// };

// const { name,salary = 50000 } = employee;

// console.log(name,salary);



// Question 11
// Nested object destructuring.





// const person = {

// name: "Ali",

// address: {

// city: "Karachi",

// country: "Pakistan"

// }

// };

// let {address,city,country}=person
// console.log(name,address.city,address.country)



// Expected



// Karachi

// Pakistan

// Question 12
// Destructure everything.





// const product = {

// title: "Laptop",

// price: 80000,

// brand: "Dell"

// };


// let{title,price,brand,}=product
// console.log("title",title,"price",price,"brand",brand);


// Print all values.


// Question 13
// Extract only email.





// const account = {

// username: "coder123",

// email: "coder@gmail.com",

// password: "12345"

// };

// let {email}=account
// console.log(email);






// Question 14
// Combine object and array destructuring.





// const company = {

// employees: ["Ali", "Ahmed", "Sara"]

// };






// company.employees.forEach((employee) => {
//   console.log(employee);
// });

// Expected



// Ali

// Ahmed

// Sara


// 📌 Rest Operator (3 Questions)
// Question 15
// Collect remaining values.





// const numbers = [1,2,3,4,5];

// let [one,two,...orther]=numbers
// console.log(one,two,orther);



// Expected



// 1

// 2

// [3,4,5]


// Question 16
// Collect remaining object properties.





// const user = {

// name: "Hasan",

// age: 22,

// city: "Lahore",

// country: "Pakistan"

// };


// let {name,...remain}=user
// console.log(name,remain);


// Expected






// name

// remaining object



// Question 17
// Create a function using Rest Parameters.

// Example

// function sum(...numbers) {
//   let total = 0;

//   numbers.forEach((num) => {
//     total += num;
//   });

//   return total;
// }

// console.log(sum(10, 20, 30, 40));

// // 



// Expected Output



// 100



// Hint:

// Use



// function sum(...numbers)


Question 18
Merge two arrays.





// const frontend = ["HTML", "CSS"];

// const backend = ["Node", "MongoDB"];



// Expected



// ["HTML","CSS","Node","MongoDB"]



// const frontend = ["HTML", "CSS"];
// const backend = ["Node", "MongoDB"];

// const fullStack = [...frontend, ...backend];

// console.log(fullStack);




// Question 19
// Copy an array.





// const fruits = ["Apple","Banana","Orange"];




// const fruits = ["Apple", "Banana", "Orange"];

// const copyFruits = [...fruits];

// console.log(copyFruits);





uestion 20
Merge two objects.





// const user = {

// name: "Hasan"

// };



// const details = {

// age: 22,

// city: "Lahore"

// };



// Expected





// {

// name: "Hasan",

// age: 22,

// city: "Lahore"

// }
  

// const user = {
//   name: "Hasan"
// };

// const details = {
//   age: 22,
//   city: "Lahore"
// };

// const person = {
//   ...user,
//   ...details
// };

// console.log(person);


