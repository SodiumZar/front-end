const ambilDataUserAsync = async () => {
  try {
    const api = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await api.json()

    data.forEach(({username, email}) => {
      console.log(`Ini Menggunakan async/await\n Nama: ${username}\nEmail: ${email}\n`)
    })

  } catch (error) {console.log(`Terjadi Kesalahan : ${error}`)}
}

export default ambilDataUserAsync

// Perbedaan Promise Chaining dengan async/await
// - Promise Chaining menggunakan .then dan .catch , hal ini bisa menjadi panjang dan sulit dibaca
// - sedangkan async/await rapi dan lebih mudah dibaca 