import { useState } from "react";
import { dataTujuan } from "../../data/isi.js";
import JudulBagian from "./judulbagian.jsx";

function KotakTujuan({ data, ukuran }) {
  const slug = data.nama.toLowerCase().replace(/\s+/g, "-");
  const [gayaTilt, setGayaTilt] = useState("");

  function gerakCursor(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (x * 32).toFixed(2);
    const rotX = (-y * 28).toFixed(2);
    setGayaTilt(`perspective(400px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`);
  }

  return (
    <a
      href={`#/destinations-details?place=${slug}`}
      className={"tujuan-kotak " + ukuran}
      style={gayaTilt ? { transform: gayaTilt } : undefined}
      onMouseMove={gerakCursor}
      onMouseLeave={() => setGayaTilt("")}
    >
      <span className="tujuan-latar" style={{ backgroundImage: `url("${data.foto}"), ${data.warna}` }} />
      <span className="tujuan-nama">{data.nama}</span>
    </a>
  );
}

function Destinasi({ data = dataTujuan }) {
  const t = data;
  return (
    <section className="destinasi-area" id="destinasi">
      <div className="container">
        <div className="wow slideInRight" data-wow-duration="0.9s">
          <JudulBagian label="Places To Go" judul="The Perfect Destinations" />
        </div>

        <div className="row g-3 g-lg-4 mt-2">
          <div className="col-lg-6">
            <div className="kolom-mozaik">
              <div className="wow slideInLeft"><KotakTujuan data={t.t1} ukuran="tinggi" /></div>
              <div className="row g-3 g-lg-4">
                <div className="col-6 wow rotateInUpLeft" data-wow-delay="0.1s"><KotakTujuan data={t.t2} ukuran="pendek" /></div>
                <div className="col-6 wow fadeInUp" data-wow-delay="0.18s"><KotakTujuan data={t.t3} ukuran="pendek" /></div>
              </div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="kolom-mozaik">
              <div className="wow fadeInUp" data-wow-delay="0.1s"><KotakTujuan data={t.t4} ukuran="tinggi" /></div>
              <div className="wow fadeInUp" data-wow-delay="0.18s"><KotakTujuan data={t.t5} ukuran="pendek" /></div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="kolom-mozaik">
              <div className="wow slideInRight" data-wow-delay="0.12s"><KotakTujuan data={t.t6} ukuran="pendek" /></div>
              <div className="wow slideInRight" data-wow-delay="0.2s"><KotakTujuan data={t.t7} ukuran="tinggi" /></div>
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <a href="#/popular-destinations" className="tombol-garis-biru">All Destinations</a>
        </div>
      </div>
    </section>
  );
}

export default Destinasi;
