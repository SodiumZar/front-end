// // Array & Object in JavaScript
// // 1. Array
// // Cara deklarasi Array
// // Cara 1. Array literal
// let students = ["John", "Jhon", "Johnny", "Jimmy"]
// let john = ["John", 30, true, [90, 80, 100]]
// // Cara 2. Kata kunci "new"
// let employees = new Array("John", "Jhon", "Johnny", "Jimmy")

// // Menampilkan semua element array sekaligus
// console.log(students)
// console.log(john)
// console.log(employees)
// // Mengakses element dlm array melalui index
// console.log(students[2])
// console.log(john[3])
// console.log(employees[1])
// // Merubah element dalam array melalui index
// john[2] = false
// console.log(john)
// // Menampilkan elemen terakhir dalam array
// console.log(students[students.length - 1])

// // Array Method
// // 1. toString()
// let array = [1, 2, 3, "Hello", false, true]
// console.log(array.toString());
// // 2. join()
// console.log(array.join(" "));
// // 3. pop() - hapus element terakhir
// array.pop()
// console.log(array)
// // 4. push() - tambahkan element terakhir
// array.push("Selamat Malam")
// console.log(array) 
// // 5. shift()- hapus element pertama
// array.shift()
// console.log(array)
// // 6. unshift() - tambah elemt pertama
// array.unshift("Selamat Pagi")
// console.log(array)
// // 7. splice() - tambah/hapus element di tengah/sesuai index
// array.splice(3, 0, 4)
// console.log(array)
// // 8. slice()
// let numbers = array.slice(1, 4)
// console.log(numbers)
// // 9. concat() - menggabungkan array
// let num1 = [1, 2, 3]
// let num2 = [4, 5, 6]
// let num3 = [7, 8, 9]
// let combineNumbers = num1.concat(num2, num3)
// console.log(combineNumbers)

// 2. Object 
//    Memiliki property & nilai
let johnObj = {
    name: "John",
    age: 30,
    isActive: true,
    grades: [90, 80, 100],
    address: {
        street: "Jl. Arnold Mononutu",
        city: "Minahasa Utara",
        province: "Sulawesi Utara"
    },
    sayHello: function(){ // Function dalam object adalah method
        console.log("Hello my name is " + this.name)
    }
}
// cara mengakses element dlm object
// Cara 1. Dot notation
console.log(johnObj.name)
console.log(johnObj.grades[1])
console.log(johnObj.address.city)
johnObj.sayHello()
// Cara 2. Bracket notation
console.log(johnObj["name"])
console.log(johnObj["grades"][2])
console.log(johnObj["address"]["province"])
johnObj["sayHello"]()

johnnObj.job = "Programmer" // Jika tidak ada, maka akan ditambah property baru
delete johnObj.isActive // Hapus property
console.log(johnObj)
