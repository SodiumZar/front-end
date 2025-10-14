// Destructuring & Module

// let numbers = [1, 2, 3, 4, 5]; // structuring pada array

// // 1. Destructuring
// let num1 = numbers[0];
// let num2 = numbers[1];
// let num3 = numbers[2];
// let num4 = numbers[3];
// let num5 = numbers[4];
// console.log(num1, num2, num3, num4, num5); // 1 2 3 4 5

// // Destructuring ES6
// const [n1, n2, n3, n4, n5] = numbers;
// console.log(n1, n2, n3, n4, n5); // 1 2 3 4 5

// // Destructuring sebagian item
// const [, num2, num3, ,] = numbers;
// console.log(num2, num3); // 2 3

// // Destructuring dengan rest parameter
// const [num1, ...rest] = numbers;
// console.log(num1, rest); // 1 [2, 3, 4, 5]

// // Destructuring pada Object
// const student = {
//     fullName: "John Doe",
//     age: 25,
//     isActive: true,
//     address: "Manado"
// };
// const {fullName, age, isActive, address} = student;
// console.log(fullName, age, isActive, address); // John Doe 25 true Manado

// // Destructuring sebagian item pada Object
// const {fullName, age} = student;
// console.log(fullName, age); // John Doe 25

// // Destructuring seperti rest parameter pada Object
// const {fullName, ...rest} = student;
// console.log(fullName, rest); // John Doe {age: 25, isActive: true, address: "Manado"}


// // Mini Exercise
// // Ubah menggunakan destructuring pada nomor 1 dan 3 pada exercise4.js di pertemuan sebelumnya
// // #1
// const calculateAge = (birthYear) => 2019 - birthYear;
// const yearUntilRetirement = ({year, firstName}) => {
//     var age = calculateAge(year);
//     var retirement = 60 - age;
//     if(retirement > 0){
//         console.log(`${firstName} retires in ${retirement} years`);
//     } else {
//         console.log(`${firstName} is already retired.`);
//     }
// }
// yearUntilRetirement({year: 1987, firstName: 'John'});    


// 2. Module
import { student as mahasiswa, angka } from "./data.js"; // Front-end
// const student = require("./data.js"); // Back-end (Node.js)

console.log(mahasiswa); // {fullName: "John Doe", age: 25, isActive: true}
console.log(angka); // [1, 2, 3, 4, 5]   

// import export default (fungsi)
import sayGreetings from "./sayGreetings.js"; // Front-end
// import ucapkanSalam from "./sayGreetings.js"; // Front-end
// const sayGreetings = require("./sayGreetings.js"); // Back-end
sayGreetings(); // Hello, welcome to the module system in JavaScript!