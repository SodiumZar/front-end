// Nama : Kandou, Nazarya Exelsis
// Exercise #1
// Buatlah program untuk menghhitung BMI dengan menggunakan IIFE & Callback Function
// gunakan parameter & return value

// 1. IIFE
let output = (function (berat, tinggi) {
    let rumusBMI = berat / (tinggi**2)
    return rumusBMI > 25 ? "BMI anda adalah : " + rumusBMI + " : kelebihan berat badan" : "BMI anda adalah : " + rumusBMI + " : normal berat badan"
})(60, 1.69)
console.log(output);

// 2. Callback Function
function greetings(callback){
    let result = callback(60, 1.69)
    console.log(result);
}

greetings(function (berat, tinggi){
    let rumusBMI = berat / (tinggi**2)
    return rumusBMI > 25 ? "BMI anda adalah : " + rumusBMI + " : kelebihan berat badan" : "BMI anda adalah : " + rumusBMI + " : normal berat badan"
})

function greetings(callback){
    let result = callback(60, 1.69)
    return result
}

let hasil = greetings(function (berat, tinggi){
    let rumusBMI = berat / (tinggi**2)
    return rumusBMI > 25 ? "BMI anda adalah : " + rumusBMI + " : kelebihan berat badan" : "BMI anda adalah : " + rumusBMI + " : normal berat badan"
})
console.log(hasil);

