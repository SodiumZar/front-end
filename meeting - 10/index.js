// Rest Parameter & Spread Operator

// 1. Rest Parameter
// a. Rest parameter bertipe data array
// b. Rest parameter harus diletakkan di posisi terakhir pada parameter fungsi
// c. Rest parameter dapat digabungkan dengan parameter biasa
const funct1 = (param1, param2,...rest) => {
    console.log(param1, param2); // 1, 2
    console.log(rest); // array
}
funct1(1, 2, 3, 4, 5);

// Mini Exercise
// Buatlah fungsi yang dapat menjumlahkan semua nilai uang dalam argumen fungsi
const sumAll = (...values) => {
    let total = 0;
    values.forEach(value => {
        total += value;
    });
    console.log(total);
}
sumAll(1000, 2000, 3000, 4000, 5000);


// 2. Spread Operator
// Berhubungan dengan Array & Object
const numbers = [1, 2, 3, 4, 5];
console.log(...numbers); // 1 2 3 4 5;

// Kegunaan Spread Operator pada Array
// 1. Duplikasi Array
const numbers2 = [...numbers];
console.log(numbers2); // [1, 2, 3, 4, 5]

// 2. Menggabungkan 2 Array atau lebih
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8, 9];

let combined = arr1.concat(arr2, arr3);
console.log(combined); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
let combinedArr2 = [...arr1, ...arr2, ...arr3];
console.log(combined); // [1, 2, 3, 4, 5, 6, 7, 8, 9]

// kegunaan Spread Operator pada Object
// 1. Duplikasi Object
const student1 = {
    fullName: "John Doe",
    status: "Active"
};
const student2 = {...student1, address: "Manado"};
console.log(student2); // {fullName: "John Doe", status: "Active", address: "Manado"}

// 2. Menggabungkan 2 Object atau lebih
const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};
const obj3 = {e: 5, f: 6};
const combinedObj = {...obj1, ...obj2, ...obj3};
console.log(combinedObj); // {a: 1, b: 2, c: 3, d: 4, e: 5, f: 6}
