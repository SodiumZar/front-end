// // Javascript Conditional & Loop

// // 1. Javascripot Conditional
// // a. if - else
// let suhu = 35
// if (suhu >= 38){
//     console.log("Suhu Panas")
// } else {
//     console.log("Suhu Normal")
// }

// // b. if - else if - else
// // Jika nilai 91 - 100 nilai A
// // Jika nilai 81 - 90 nilai B
// // Jika nilai 71 - 80 nilai C
// // Jika niali < 70 nilai D
// let nilai = 85
// if (nilai >= 91 && nilai <= 100){
//     console.log("Grade A")
// } else if (nilai >= 81 && nilai <= 90){
//     console.log("Grade B")
// } else if (nilai >= 71 && nilai <= 80){
//     console.log("Grade C")
// } else if (nilai <= 70 && nilai >= 0){
//     console.log("Grade D")
// } else {
//     console.log("Out of Range")
// }

// // switch - case

// let hari = 1
// switch (hari) {
//     case 1:
//         console.log("Senin");
//         break;
//     case 2:
//         console.log("Selasa");
//         break;
//     case 3:
//         console.log("Rabu");
//         break;
//     case 4:
//         console.log("Kamis");
//         break;
//     case 5:
//         console.log("Jumat");
//         break;
//     case 6:
//         console.log("Sabtu");
//         break;
//     case 7:
//         console.log("Minggu");
//         break;
//     default:
//         break;
// }

// // 2. Javascript Loop
// // for-loop
// for (let i = 1; i<=10; i++){
//     console.log("Hello world")
// }
// // while loop
// let i = 1
// while (i <= 10){
//     console.log("Hello world")
//     i++
// }
// // do while loop
// let j = 1
// do {
//     console.log("Hello world")
//     j++
// } while (j <= 10)

let numbers = [1,2,3,4,5]
// for (let i = 0; i < numbers.length; i++){
//     console.log(numbers[i])
// }

// Array built-in method
// 1. forEach()
numbers.forEach(function (value) {
    console.log(value);   
})
// 2. map()
let output = numbers.map(function (value) {
    return value;   
})
console.log(output);
// 3. filter()
let filter = numbers.filter(function (value){
    return value > 2
})
console.log(filter)
// 3. filter()
let find = numbers.find(function (value){
    return value > 2
})
console.log(find)