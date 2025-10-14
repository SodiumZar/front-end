// Nama : Kandou, Nazarya Exelsis

const ambilDataUser = () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((users) => {
      console.log("Data Pengguna (Promise Chaining):");
      users.forEach(({ name, email }) => {
        console.log(`- Username: ${name}, Email: ${email}`);
      });
    })
    .catch((error) => {
      console.error(`Gagal mengambil data: ${error}`);
    });
};

export default ambilDataUser;

// Mengapa kita butuh .json() setelah fetch()? 
// fetch() mengembalikan Response object, kita perlu .json() untuk mengubahnya menjadi format JSON yang bisa kita gunakan.

// Jika API gagal merespons, bagaimana cara menambahkan error handling? 
// bisa kita tambahkan .catch() pada Promise chain untuk menangani error yang mungkin terjadi selama proses fetch.
