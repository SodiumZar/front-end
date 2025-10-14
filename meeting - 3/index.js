// // JavaScript Variable & Operators
// // 1. JavaScript Variable

// let fullName = "John Doe"; // camel case
// let full_name = "John Doe"; // snake case 
// let FullName = "John Doe"; // pascal case

// console.log(fullName);

// // Tipe data di JS
// const gender = "Male" // string
// let age = 35 // number integer
// let weight = 96.6 // number float
// let isMarried = false // boolean
// let grade = null // null
// let address // undefined

// console.log(gender, age, weight, isMarried, grade, address);

// // 2. JavaScrript Operator
// // a. Arithmetic Operator (+, -, *, /, %, **)
// let bil1 = 20
// let bil2 = 5

// console.log(bil1 + bil2); //25
// console.log(bil1 - bil2); //15
// console.log(bil1 * bil2); //100
// console.log(bil1 / bil2); //4
// console.log(bil1 % bil2); //0
// console.log(bil1 ** bil2); //320

// // Mini Exercise 
// // Buatlah program yang menghitung luas lingkaran 
// // dimana jari-jari anda tentukan sendiri
// // dan tampilkan hasilnya

// const pi = 3.14
// let radius = 9
// const rumus = pi * (radius**2)

// console.log(rumus)

// // b. Assignment Operator (=, +=, -=, *=, /=)
// let bilangan = 5
// bilangan = bilangan + 10 // 15
// bilangan += 5 // 20
// console.log(bilangan);

// // c. String Operator (+) Concatination
// let firstName = "John"
// let lastName = "Doe"
// let fullName = firstName + " " + lastName
// console.log(fullName)

// // d. Relational Operator (==, ===, <=, >=, <, >, !=)
// let bil1 = 10
// let bil2 = 20
// let bil3 = "10"
// console.log(bil1 == bil3) // true
// console.log(bil1 === bil3) // false
// console.log(bil1 > bil2) // false

// // e. Logical Operator (&&, ||, !)
// console.log(true && true)
// console.log(true && false)
// console.log(false && true)
// console.log(false && false)

// console.log(true || true)
// console.log(true || false)
// console.log(false || true)
// console.log(false || false)

// //f. Ternary Operator (?, :) just like if else
// let age = 16
// let isEligible = age >= 17 ? "Bisa buat KTP" : "Belum bisa buat KTP"
// console.log(isEligible)

// // Mini Exercise
// // Buatlah program yang menghitung BMI (Body Mass Index)
// // Rumus : berat (kg) / (tinggi (m) * tinggi (m))
// // Tampilkan hasilnya jika:
// // BMI > 25 : "BMI anda adalah (hasil) : kelebihan berat badan"
// // BMI < 25 : "BMI anda adalah (hasil) : normal berat badan"

// let berat = 60
// let tinggi = 1.7
// let rumusBMI = berat / (tinggi**2)
// let hasil = rumusBMI > 25 ? "BMI anda adalah : " + rumusBMI + " : kelebihan berat badan" : "BMI anda adalah : " + rumusBMI + " : normal berat badan"
// console.log(hasil)
