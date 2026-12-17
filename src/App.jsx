import { useState } from 'react'
import { IPHONE, KRITERIA, TINGKAT, PROFIL } from './data.js'
import Hasil from './Hasil.jsx'

export default function App() {
  const [uang, setUang] = useState(0)
  const [nama, setNama] = useState('')
  const [profil, setProfil] = useState('Seimbang')
  const [prioritas, setPrioritas] = useState(PROFIL.Seimbang)
  const [baru, setBaru] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [data, setData] = useState(IPHONE)

  const pilihProfil = (p) => {
    setProfil(p)
    if (PROFIL[p]) setPrioritas(PROFIL[p])
  }
  const ubahPrioritas = (i, v) => {
    setProfil('Atur sendiri')
    setPrioritas(prioritas.map((x, j) => (j === i ? v : x)))
  }
  const ubahHarga = (i, harga) => setData(data.map((d, j) => (j === i ? { ...d, harga } : d)))
  const angka = (teks) => Number(teks.replace(/\D/g, ''))

  return (
    <main>
      <h1>Pilih iPhone yang paling sesuai</h1>
      <p>Isi budget dan kebutuhanmu. Rekomendasi muncul otomatis.</p>
      <div className="g">
        <section>
          <h2>Kebutuhanmu</h2>
          <label className="f">Budget
            <input type="text" inputMode="numeric" placeholder="contoh: 17.000.000"
              value={uang ? uang.toLocaleString('id-ID') : ''} onChange={(e) => setUang(angka(e.target.value))} />
          </label>
          <div className="chips">
            {[12, 17, 21, 25].map((n) => (
              <button key={n} type="button" onClick={() => setUang(n * 1000000)}>{n} juta</button>
            ))}
          </div>
          <label className="f">Dipakai terutama untuk
            <select value={profil} onChange={(e) => pilihProfil(e.target.value)}>
              {[...Object.keys(PROFIL), 'Atur sendiri'].map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <details>
            <summary>Atur prioritas sendiri</summary>
            {KRITERIA.map((k, i) => (
              <label className="w" key={k}>
                <span>{k}</span>
                <input type="range" min="1" max="5" value={prioritas[i]} onChange={(e) => ubahPrioritas(i, Number(e.target.value))} />
                <output>{TINGKAT[prioritas[i] - 1]}</output>
              </label>
            ))}
          </details>
          <label className="c"><input type="checkbox" checked={baru} onChange={(e) => setBaru(e.target.checked)} /> Hanya iPhone baru</label>
          <label className="c"><input type="checkbox" checked={zoom} onChange={(e) => setZoom(e.target.checked)} /> Harus bisa zoom (telefoto)</label>
          <label className="f">Nama (boleh kosong)
            <input type="text" value={nama} onChange={(e) => setNama(e.target.value)} />
          </label>
        </section>
        <section aria-live="polite">
          <h2>Rekomendasi untukmu</h2>
          <Hasil data={data} uang={uang} nama={nama.trim()} prioritas={prioritas} baru={baru} zoom={zoom} />
        </section>
      </div>
      <section>
        <details>
          <summary>Ubah harga iPhone</summary>
          {data.map((d, i) => (
            <label className="f" key={d.n}>{d.n}{d.bekas ? ' (bekas)' : ''}
              <input type="text" inputMode="numeric" value={d.harga ? d.harga.toLocaleString('id-ID') : ''} onChange={(e) => ubahHarga(i, angka(e.target.value))} />
            </label>
          ))}
        </details>
      </section>
    </main>
  )
}
