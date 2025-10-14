// Nama : Kandou, Nazarya Exelsis

import helloWorld from "./helloWorld.js"

const messages = async () => {
  const msg = await helloWorld()
  console.log(msg)
}

messages()

// Mengapa kita perlu menambahkan await di dalam messages? 
// Untuk menunggu promise dari helloWorld selesai sebelum melanjutkan eksekusi kode selanjutnya.

// Apa yang terjadi jika await dihapus? 
// Jika await dihapus, maka msg akan berisi promise yang belum selesai, 
// sehingga ketika dicetak akan menampilkan objek Promise, 
// bukan hasil dari promise tersebut.

// Mengapa kita perlu menggunakan export dan import di sini? 
// Karena kita ingin menggunakan fungsi helloWorld yang didefinisikan di file lain (helloWorld.js), 
// sehingga kita perlu mengekspor fungsi tersebut dari file asal dan mengimpornya di file ini agar bisa digunakan.

