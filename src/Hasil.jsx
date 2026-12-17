import { hitungSAW } from './saw.js'

const rp = (x) => 'Rp' + x.toLocaleString('id-ID')

export default function Hasil({ data, uang, nama, prioritas, baru, zoom }) {
  if (data.some((d) => !d.harga)) return <p>Lengkapi harga semua iPhone.</p>
  if (!uang) return <p>Isi budget atau tekan salah satu tombol nominal.</p>

  const syarat = data.filter((d) => (!baru || !d.bekas) && (!zoom || d.tele > 0))
  const cocok = syarat.filter((d) => d.harga <= uang)
  if (!cocok.length) {
    const murah = [...syarat].sort((a, b) => a.harga - b.harga)[0]
    return <p>Uangmu belum cukup. Yang termurah adalah {murah.n} ({rp(murah.harga)}), kurang {rp(murah.harga - uang)}.</p>
  }

  const [top, ...lain] = hitungSAW(cocok, prioritas)
  const unggul = (f) => cocok.every(f)
  const alasan = cocok.length === 1
    ? ['Satu-satunya yang sesuai budget dan syaratmu']
    : [
        unggul((d) => top.chip >= d.chip) && 'Performanya termasuk yang paling kencang',
        unggul((d) => top.uw + top.tele * 100 >= d.uw + d.tele * 100) && 'Kameranya paling lengkap',
        unggul((d) => top.bat >= d.bat) && 'Baterainya paling besar',
        unggul((d) => top.harga <= d.harga) && 'Harganya paling hemat',
      ].filter(Boolean)
  if (!alasan.length) alasan.push('Paling seimbang untuk prioritasmu')

  return (
    <>
      <p>{nama ? `${nama}, kami` : 'Kami'} menyarankan:</p>
      <div id="win">{top.n}</div>
      <p>{rp(top.harga)}{top.bekas ? ' (bekas)' : ''}. Sisa budget {rp(uang - top.harga)}.</p>
      <ul>{alasan.map((a) => <li key={a}>{a}</li>)}</ul>
      {lain.length > 0 && (
        <>
          <h3>Pilihan lain yang terjangkau</h3>
          <ul>{lain.map((d) => <li key={d.n}>{d.n}, {rp(d.harga)}</li>)}</ul>
        </>
      )}
    </>
  )
}
