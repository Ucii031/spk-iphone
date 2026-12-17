export const IPHONE = [
  {
    n: "iPhone 14 Pro",
    bekas: true,
    chip: 16,
    uw: 12,
    tele: 2,
    bat: 3200,
    harga: 11000000,
  },
  { n: "iPhone 15", chip: 16, uw: 12, tele: 0, bat: 3349, harga: 16999000 },
  { n: "iPhone 16 Pro", chip: 18, uw: 48, tele: 3, bat: 3582, harga: 19999000 },
  { n: "iPhone 17", chip: 19, uw: 48, tele: 1, bat: 3692, harga: 20499000 },
];
export const KRITERIA = ["Chipset", "Kamera", "Baterai", "Harga"];
export const TINGKAT = [
  "Tidak penting",
  "Kurang penting",
  "Cukup penting",
  "Penting",
  "Sangat penting",
];
// urutan angka: chipset, kamera, baterai, harga
// urutan angka: chipset, kamera, baterai, harga (1 = tidak penting, 5 = sangat penting)
export const PROFIL = {
  Seimbang: [3, 3, 3, 3],
  "Kuliah dan tugas": [3, 2, 4, 4],
  "Konten dan media sosial": [3, 5, 4, 2],
  "Foto dan video": [4, 5, 3, 1],
  "Game berat": [5, 1, 4, 2],
  "Kerja lapangan / ojol": [2, 2, 5, 4],
  "Budget terbatas": [2, 2, 3, 5],
};
