import { dataTim } from "../../data/isi.js";
import JudulBagian from "./judulbagian.jsx";
import Ikon from "./ikon.jsx";

function TimPemandu() {
  const efekTim = ["zoomIn", "fadeInUp", "bounceInUp", "slideInRight"];

  return (
    <section className="tim-area">
      <div className="container">
        <div className="wow slideInRight">
          <JudulBagian label="Our Team" judul="Meet Our Excellent Guides" />
        </div>
        <div className="row g-4 mt-2">
          {dataTim.map((o, i) => (
            <div className={`col-6 col-lg-3 wow ${efekTim[i % 4]}`} data-wow-delay={`${i * 0.1}s`} key={o.nama}>
              <div className="kartu-orang">
                <div className="foto-orang" style={{ backgroundImage: `url("${o.foto}"), ${o.warna}` }}>
                  <div className="sosial-tim">
                    <a href="#/contact" aria-label="Facebook"><Ikon nama="facebook" ukuran={13} /></a>
                    <a href="#/contact" aria-label="Instagram"><Ikon nama="instagram" ukuran={13} /></a>
                    <a href="#/contact" aria-label="LinkedIn"><Ikon nama="linkedin" ukuran={13} /></a>
                  </div>
                  <button type="button" className="tombol-bagikan" aria-label={"Bagikan " + o.nama}>
                    <Ikon nama="bagikan" ukuran={14} />
                  </button>
                </div>
                <div className="info-orang">
                  <h3>{o.nama}</h3>
                  <span>{o.jabatan}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TimPemandu;
