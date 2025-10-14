// // IIFE & Callback Function
// // 1. IIFE (Immediately Invoked Function Expretion)
// //    (self-executing anonymous Function)
// (function (fullName){
//     console.log("Hello World ")
// })()
// // IIFE with parameter & return value
// let output = (function (fullName){
//     console.log("Hello World " + fullName)
// })("John Doe")
// console.log(output) 

// ------------------------------------------------------------------------------------------------------------------------

// // 2. Callback Function
// //    function passed into another function as an argument
// function greetings(callback){
//     // console.log("Hello World")
//     callback()
// }
// // callback must be an anonymous function
// greetings(function (){
//     console.log("Hello Callback")
// })
// 
// //    function passed into another function as an argument
// function greetings(callback){
//     callback("John Doe")
// }
// // callback must be an anonymous function
// greetings(function (fullName){
//     console.log("Hello Callback " + fullName)
// })

//    function passed into another function as an argument
function greetings(callback){
    let result = callback("John Doe")
    console.log(result);
    
}
// callback must be an anonymous function
greetings(function (fullName){
    return "Hello Callback " + fullName
})


// //    function passed into another function as an argument
// function greetings(callback){
//     let result = callback("John Doe")
//     return result
    
// }
// // callback must be an anonymous function
// let output = greetings(function (fullName){
//     return "Hello Callback " + fullName
// })
// console.log(output);

// ------------------------------------------------------------------------------------------------------------------------

// Exercise #1
// Buatlah program untuk menghhitung BMI dengan menggunakan IIFE & Callback

