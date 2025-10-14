// Nama : Kandou, Nazarya Exelsis

const ambilDataUserAsync = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    console.log("Data Pengguna (Async/Await):");
    users.forEach(({ name }) => {
      console.log(`Nama Lengkap: <${name}>`);
    });
  } catch (error) {
    console.error(`Gagal mengambil data: ${error}`);
  }
};

export default ambilDataUserAsync;

// Apa perbedaan pendekatan Promise chaining dengan async/await?
// Promise chaining menggunakan .then() dan .catch() untuk menangani hasil dan error dari Promise,
// sedangkan async/await memungkinkan kita menulis kode asynchronous yang terlihat seperti kode synchronous,
// membuatnya lebih mudah dibaca dan dipahami.