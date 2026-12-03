import { dataPaket, fasilitasPaket } from "../../../data/isi2.js";
import JudulBagian from "../../umum/judulbagian.jsx";
import Ikon from "../../umum/ikon.jsx";

function PaketHarga() {
  return (
    <section className="paket-area">
      <div className="container">
        <JudulBagian label="Pricing Plan" judul="Choose Your Pricing Plan" />
        <div className="wadah-tabel-paket wow fadeInUp mt-4">
          <div className="table-responsive">
            <table className="table table-bordered table-hover table-striped align-middle text-center tabel-paket mb-0">
              <thead>
                <tr>
                  <th className="text-start">Included Benefits</th>
                  {dataPaket.map((p) => (
                    <th key={p.nama}>
                      <div className="judul-kolom-paket">{p.nama}</div>
                      <div className="harga-kolom-paket">
                        <sup>$</sup>{p.harga}<span> / Week</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fasilitasPaket.map((f) => (
                  <tr key={f}>
                    <td className="text-start fw-semibold">{f}</td>
                    {dataPaket.map((p) => (
                      <td key={`${p.nama}-${f}`}>
                        <span className="ikon-centang-tabel" aria-label="Included">
                          <Ikon nama="centang" ukuran={14} tebal={2.6} />
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="text-start fw-semibold">Booking Action</td>
                  {dataPaket.map((p) => (
                    <td key={`${p.nama}-aksi`}>
                      <a href="#/contact" className="tombol-garis-biru">Choose Plan</a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PaketHarga;
