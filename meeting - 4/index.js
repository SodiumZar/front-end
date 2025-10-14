// // JavaScript Function
// // Cara 1. Function declaration
// function greetings(){
//     console.log("Hello World")   
// }

// greetings() // Function call

// // Cara 2. Function expression
// const greetings2 = function(){
//     console.log("Hello World")
// }
// greetings2()


// // Function with input value (argument & parameter) and return value (output)
// // Cara 1
// //                 parameter
// function greetings(fullName) {
//     return "Hello " + fullName
// }
// //                      argument
// let output = greetings("John Doe")

// // Cara 2
// const greetings2 = function (fullName){
//     return "Hello " + fullName
// }
// let output2 = greetings2("Jane Doe")

// console.log(output)
// console.log(output2)


// // Global, Local, dan Block Scope dari Variable
// let x = 10 //global
// console.log(x)
// function func1(){
//     let y = 20 //local (like in function)
//     console.log(x)
//     console.log(y)
//     // console.log(z) //error
//     if(true){
//         let z = 30 //block (like in if)
//         console.log(x)
//         console.log(y)
//         console.log(z)
//     }
// }
// console.log(y) //error
// func1()


// Mini Exercise
// Modifikasi mini exercise terakhir ttg menghitung BMI
// Buatlah dengan menggunakan fungsi dimana berat dan tinggi
// dimasukkan sbg argument dan outputnya adalah BMI

function menghitungBMI (berat, tinggi){
    let rumusBMI = berat / (tinggi**2)
    return rumusBMI > 25 ? "BMI anda adalah : " + rumusBMI + " : kelebihan berat badan" : "BMI anda adalah : " + rumusBMI + " : normal berat badan"
}

let output = menghitungBMI(60, 1.69)
console.log(output);


// Pelajari dirumah tentang IIFE (Immediately Invoked Function Expression) dan callback function