// // String Literal, Arrow Function & Default Parameter
// // 1. Sting Literal
// let fullName = "John Doe"
// let age = 30
// let address = "Manado"

// // Halo, nama saya John Doe, umur saya 30 tahun dan saya tinggal di Manado
// // let kalimat = "Halo, nama saya " + fullName + ", umur saya " + age + " tahun dan saya tinggal di " + address
// let kalimat2 = `Halo, nama saya ${fullName}, umur saya ${age} tahun dan saya tinggal di ${address}`
// console.log(kalimat2)


// // 2. Arrow Function
// // Functino expression
// function sayGreetings(fullName) {
//     return `Hi, my name is ${fullName}`
// }
// console.log(sayGreetings("John Doe"))

// // function declaration
// const sayGreetings2 = function (fullName) {
//     return `Hi, my name is ${fullName}`
// }
// console.log(sayGreetings2("John Doe"))

// // arrow function
// const sayGreetings3 = (fullName) => {
//     return `Hi, my name is ${fullName}`
// }
// console.log(sayGreetings3("John Doe"))

// // arrow function implicit return
// const sayGreetings4 = (fullName) => `Hi, my name is ${fullName}`
// console.log(sayGreetings4("John Doe"))

// // arrow function implicit return & single parameter
// const sayGreetings5 = fullName => `Hi, my name is ${fullName}`
// console.log(sayGreetings5("John Doe"))

// // arrow function in IIFE
// let output1 = (() => `Hello`)
// console.log(output1);
// console.log(((fullName) => `Hi, my name is ${fullName}`)("John Doe"))

// // Arrow function in callback
// let numbers = [1,2,3,4,5]
// let output2 = numbers.map((item) => item + 2)
// console.log(output2)


// // 3. Default Parameter
// const sayGreetings = (fullName = "John Doe", age = 30, address = "Manado") => {
//     return `Halo, nama saya ${fullName}, umur saya ${age} tahun dan saya tinggal di ${address}`
// }
// console.log(sayGreetings("John Doe", 30, "Manado"))
// console.log(sayGreetings("John Smith", 25)) // undefined, undefined
// console.log(sayGreetings()) // error


// Mini Exercise
let countries = ["Afghanistan","Albania","Algeria","Andorra","Angola","Anguilla","Antigua &amp;Barbuda","Argentina","Armenia","Aruba","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia &amp; Herzegovina","Botswana","Brazil","British Virgin Islands","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Cape Verde","Cayman Islands","Chad","Chile","China","Colombia","Congo","Cook Islands","Costa Rica","Cote D Ivoire","Croatia","Cruise Ship","Cuba","Cyprus","Czech Republic","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Estonia","Ethiopia","Falkland Islands","Faroe Islands","Fiji","Finland","France","French Polynesia","French West Indies","Gabon","Gambia","Georgia","Germany","Ghana","Gibraltar","Greece","Greenland","Grenada","Guam","Guatemala","Guernsey","Guinea","Guinea Bissau","Guyana","Haiti","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Isle of Man","Israel","Italy","Jamaica","Japan","Jersey","Jordan","Kazakhstan","Kenya","Kuwait","Kyrgyz Republic","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Macau","Macedonia","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Mauritania","Mauritius","Mexico","Moldova","Monaco","Mongolia","Montenegro","Montserrat","Morocco","Mozambique","Namibia","Nepal","Netherlands","Netherlands Antilles","New Caledonia","New Zealand","Nicaragua","Niger","Nigeria","Norway","Oman","Pakistan","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Puerto Rico","Qatar","Reunion","Romania","Russia","Rwanda","Saint Pierre &amp; Miquelon","Samoa","San Marino","Satellite","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","South Africa","South Korea","Spain","Sri Lanka","St Kitts &amp; Nevis","St Lucia","St Vincent","St. Lucia","Sudan","Suriname","Swaziland","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor L'Este","Togo","Tonga","Trinidad &amp; Tobago","Tunisia","Turkey","Turkmenistan","Turks &amp; Caicos","Uganda","Ukraine","United Arab Emirates","United Kingdom","Uruguay","Uzbekistan","Venezuela","Vietnam","Virgin Islands (US)","Yemen","Zambia","Zimbabwe"];

// Dengan menggunakan ES6 cari index dari negara 'Indonesia'
// Clue: findIndex()
let index = countries.findIndex((country) => country === "Indonesia")
console.log(index)