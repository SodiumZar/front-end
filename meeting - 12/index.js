// // Asynchronous JavaScript

// // Sychrounous > single thread > blocking
// console.log("Proses 1")
// console.log("Proses 2")
// console.log("Proses 3") // Porses yg memakan waktu yg lama
// console.log("Proses 4")

// // Asynchronous > multi thread > non-blocking
// 1. Parallel
// setTimeout(() => {console.log("Proses 1")}, 5000)
// setTimeout(() => {console.log("Proses 2")}, 2000)
// setTimeout(() => {console.log("Proses 3")}, 4000)
// setTimeout(() => {console.log("Proses 4")}, 3000)

// // 2. Concurent
// setTimeout(() => {
//     console.log("Proses 1")
//     setTimeout(() => {
//         console.log("Proses 2")
//         setTimeout(() => {
//             console.log("Proses 3")
//             setTimeout(() => {
//                 console.log("Proses 4")
//             }, 5000)
//         }, 5000)
//     }, 5000)
// }, 5000)

// Promise (untuk menghindari Callback Hell / Pyramid of Doom)
// 1. Pending
// 2. Fullfilled
// 3. Rejected

// let condition = true
// const newPromise = new Promise((resolve, reject) => {
//     if(condition) {
//         resolve ("Berhasil")
//     } else {
//         reject("Gagal")
//     }
// })
// Cara menggunakan Promise
// 1. then() dan catch()
// newPromise
//     .then((result) => `${result}!!!`)
//     .then((result2) => console.log(result2))
//     .catch((error) => console.log(error))

// 2. async dan await
// harus menggunakan fungsi
// const cobaPromise = async () => {
//     try {
//         const result = await newPromise
//         console.log(result)
//     } catch (error) {
//         console.log(error)
//     }
// }
// cobaPromise()
// const getPromise = async () => {
//     const result = await newPromise
//     console.log(result)
// }
// getPromise()

// Fetch API
// then() dan catch()
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())
//     .then((result) => console.log(result))
//     .catch((error) => console.log(error))

    
// Mini Exercise
// Rubah then - catch di atasi menggunakan async/await dan tampilkan field nama saja
const getFetch = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const result = await response.json()
        result.forEach(user => {
            console.log(user.name)
        })
    } catch (error) {
        console.log(error)
    }
}
getFetch()
