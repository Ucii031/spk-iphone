// Metode SAW: skor -> normalisasi -> kali bobot -> jumlahkan -> urutkan
export function hitungSAW(daftar, prioritas) {
  const total = prioritas.reduce((a, b) => a + b, 0)
  const bobot = prioritas.map((p) => p / total)
  // chipset: A15=1 ... A19=5. kamera: utama + ultra-wide 48 MP + telefoto
  const X = daftar.map((d) => [d.chip - 14, 1 + (d.uw === 48 ? 1 : 0) + d.tele, d.bat, d.harga])
  const kolom = (j) => X.map((r) => r[j])
  return daftar
    .map((d, i) => {
      const nilai = X[i].reduce((jumlah, x, j) => {
        // harga = cost (min / x), lainnya = benefit (x / maks)
        const r = j === 3 ? Math.min(...kolom(j)) / x : x / Math.max(...kolom(j))
        return jumlah + r * bobot[j]
      }, 0)
      return { ...d, nilai }
    })
    .sort((a, b) => b.nilai - a.nilai)
}
