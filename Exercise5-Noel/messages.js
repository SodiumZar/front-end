import helloWorld from "./helloWorld.js"

const messages = async () => {
  // Kenapa perlu await di sini? Itu karena Hello World mengembalikan Promise 
  // Jika Await dihapus, hasilnya akan mengembalikan Promise { <pending> } bukan string "Hello World"
  const msg = await helloWorld()
  console.log(msg)
}

messages()

// Mengapa perlu export dan import? agar kita bisa memanggil/memakai fungsi dari file lain
// export itu agar supaya function di file tsb bisa dipakai di file lain (export default <namaFunction>)
// sedangkan import itu digunakan untuk memanggil nama function apa dari file apa (import <namaFunction> from <rootFile>)