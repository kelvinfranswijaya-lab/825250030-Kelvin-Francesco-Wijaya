import { dataButirTentang } from "../../../data/isi.js";
import JudulBagian from "../../umum/judulbagian.jsx";
import Ikon from "../../umum/ikon.jsx";

function BagianTentang() {
  return (
    <section className="about-yacht-area" id="tentang">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-md-6">
            <div className="foto-tentang-wrap wow slideInLeft">
              <img
                src={import.meta.env.BASE_URL + "images/tripzap/about-thumb.png"}
                alt="About TripZap"
                className="img-fluid w-100 foto-tentang-asli"
              />
            </div>
          </div>
          <div className="col-md-6 wow slideInRight">
            <JudulBagian label="About Us" judul="Welcome to Amanus, the best yachting platform" rata="kiri" />
            <p className="teks-pembuka">
              We connect travelers with professionally crewed yachts, coastal sailboats, and private harbor departures across premier destinations worldwide.
            </p>

            {dataButirTentang.map((b, i) => (
              <div
                className="butir-tentang wow fadeInUp"
                data-wow-delay={`${(i + 1) * 0.12}s`}
                key={b.judul}
              >
                <span className="bulat-panah"><Ikon nama="panah" ukuran={14} tebal={2.2} /></span>
                <div>
                  <h3 className="judul-butir">{b.judul}</h3>
                  <p>{b.teks}</p>
                </div>
              </div>
            ))}

            <a href="#/about" className="tombol-biru tombol-panah mt-2">View More <Ikon nama="panah" ukuran={15} tebal={2} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BagianTentang;
