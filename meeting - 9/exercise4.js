// Nama : Kandou, Nazarya Exelsis
// Nim  : 105022310039

//Ubahlah syntax ES5 berikut ke dalam ES6

//1m  
// function calculateAge(birthYear){
// 	return 2019 - birthYear;
// }

// function yearUntilRetirement(object){
// 	var age = calculateAge(object.year);
// 	var retirement = 60 - age;

// 	if(retirement > 0){
//     	console.log(object.firstName + ' retires in '+ retirement + ' years');
// 	} else {
//     	console.log(object.firstName + ' is already retired.');
// 	}
// }

// yearUntilRetirement({year: 1987, firstName: 'John'});

/* ================================ ES6 ================================ */
const calculateAge = (birthYear) => 2019 - birthYear;
const yearUntilRetirement = (object) => {
    var age = calculateAge(object.year);
    var retirement = 60 - age;  

if(retirement > 0){
        console.log(`${object.firstName} retires in ${retirement} years`);
    } else {
        console.log(`${object.firstName} is already retired.`);
    }
}
yearUntilRetirement({year: 1987, firstName: 'John'});
/* ================================ ES6 ================================ */


// 2.
// const addNumber = (a, b, c, d, e, f, g) => {
//  	var numbers = [a, b, c, d, e, f, g];
//  	var sum = 0;
//     //Change to map function
//  	for(var i=0;i<numbers.length;i++){
//      		sum += numbers[i];
//  	}
//  	return sum;
//  }

// console.log(addNumber(1,2,3,4,5,6,7));

/* ================================ ES6 ================================ */
const addNumber = (a, b, c, d, e, f, g) => {
	var numbers = [a, b, c, d, e, f, g];
	var sum = 0;
    numbers.map((number) => sum += number);
    return sum;
}
console.log(addNumber(1,2,3,4,5,6,7));
/* ================================ ES6 ================================ */


//3.

// var phi = 3.14;
// var power = 2;
// var radius = 0;

// var calculateArea = function (obj) {
//   return phi * Math.pow(obj.radius, obj.power);
// };

// radius = 21;
// var area21 = calculateArea({radius: radius, power: 2 });

// radius = 7;
// var area7 = calculateArea({radius: radius, power: 2 });

// console.log('area with 21 radius: ' + area21 + ', and area with 7 radius: ' + area7);

/* ================================ ES6 ================================ */
const phi = 3.14;
let power = 2;
let radius = 0;

const calculateArea = (obj) => phi * Math.pow(obj.radius, obj.power);
radius = 21;
let area21 = calculateArea({radius, power});
radius = 7;
let area7 = calculateArea({radius, power});

console.log(`area with 21 radius: ${area21}, and area with 7 radius: ${area7}`);
/* ================================ ES6 ================================ */

// 4.
// const makeAjaxRequest = (url, method) => {
// if(!method){
//    	method = 'GET'
// }
// console.log(url, method);
// }

// makeAjaxRequest('www.google.com');

/* ================================ ES6 ================================ */
const makeAjaxRequest = (url, method = 'GET') => {
    console.log(url, method);
}
makeAjaxRequest('www.google.com');
/* ================================ ES6 ================================ */