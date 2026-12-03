import { dataFitur } from "../../../data/isi.js";
import JudulBagian from "../../umum/judulbagian.jsx";
import Ikon from "../../umum/ikon.jsx";

function FiturSukses() {
  const efekFitur = ["fadeInUp", "zoomIn", "fadeInUp", "slideInLeft", "fadeInUp", "slideInRight"];

  return (
    <section className="fitur-area">
      <div className="container">
        <div className="wow fadeInUp">
          <JudulBagian label="Basic Features" judul="Our Way to Success" />
        </div>
        <div className="row g-4 mt-2">
          {dataFitur.map((f, i) => (
            <div className={`col-md-6 col-lg-4 wow ${efekFitur[i % 6]}`} data-wow-delay={`${(i % 3) * 0.1}s`} key={f.judul}>
              <div className="kotak-fitur h-100">
                <div className="ikon-fitur"><Ikon nama={f.ikon} ukuran={42} tebal={1.3} /></div>
                <h3>{f.judul}</h3>
                <p className="mb-0">{f.teks}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FiturSukses;
