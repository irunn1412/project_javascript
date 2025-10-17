function factorial(n) { 
  // Basis: jika n = 0 atau 1, maka hasilnya 1
  if (n === 0 || n === 1) {
    return 1;
  }

  // Rekursi: n * factorial(n-1)
  return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;