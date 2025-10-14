const ambilDataUser = () => {
  return fetch("https://jsonplaceholder.typicode.com/users")
      // Kenapa perlu Json? Karena fetch itu me return responsenya berupa object,
      // Jadi kita harus convert dulu isinya agar bisa dipakai
      .then((api) => api.json())
      .then((data) => {
        data.forEach(({ username, email }) =>
          console.log(
            `Ini Menggunakan Promise Chaining \nNama: ${username}\nEmail: ${email}\n`
          )
        );
      })
      // Jika API gagal meresponse, tinggal menambahkan kode dibawah 
      .catch((error) => console.error(`Terjadi kesalahan: ${error}`))
}

export default ambilDataUser;
