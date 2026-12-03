import KartuAktivitas from "./kartuaktivitas.jsx";
import Ikon from "../../umum/ikon.jsx";

const base = import.meta.env.BASE_URL;

function Tentang2() {
  return (
    <section className="tentang-dua" id="tentang">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-8">
            <div className="row g-4 align-items-center">
              <div className="col-md-5 wow slideInLeft">
                <div
                  className="foto-tentang-dua"
                  style={{ backgroundImage: `url("${base}images/tripzap/desti1-1.png")` }}
                  role="img"
                  aria-label="Boat steering helm at sea"
                />
              </div>
              <div className="col-md-7 wow fadeInUp" data-wow-delay="0.1s">
                <span className="label-garis-kanan">Who We Are</span>
                <h2 className="judul-tentang-dua">Welcome to Sailing! Best Water Sports Agency in Thailand.</h2>
                <div className="text-center mt-3">
                  <a href="#/our-yachts" className="cincin-play polos" aria-label="Play video">
                    <span className="bulat-play kecil">Play</span>
                  </a>
                </div>
              </div>
            </div>

            <p className="paragraf-awal mt-4 wow fadeInUp">
              Yachts are places of entertainment, discovery and relaxation. Charter a private yacht with our experienced crew and enjoy an unforgettable sea voyage from harbor departure to sunset return across calm coastal bays.
            </p>
            <a href="#/about" className="link-panah mt-1">More About Us <Ikon nama="panah" ukuran={14} tebal={2} /></a>
          </div>

          <div className="col-lg-4 wow slideInRight" data-wow-delay="0.15s">
            <div className="bingkai-aktivitas-kanan">
              <KartuAktivitas id="ukuran-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Tentang2;
