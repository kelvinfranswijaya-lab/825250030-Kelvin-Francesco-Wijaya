import Navbar from "../umum/navbar.jsx";
import HalamanBanner from "../umum/halamanbanner.jsx";
import Footer from "../umum/footer.jsx";
import Ikon from "../umum/ikon.jsx";

const base = import.meta.env.BASE_URL;

const daftarKapalHalaman = [
  { nama: "Manhattan Sky Tour", foto: base + "images/tripzap/Blog_4.jpg", warna: "linear-gradient(160deg, #0b3a5b, #3b9bc0)" },
  { nama: "Rock, Mexico", foto: base + "images/tripzap/goods-thumb2.png", warna: "linear-gradient(200deg, #1b3555, #e0b46a)" },
  { nama: "Seine River Eveningo", foto: base + "images/tripzap/desti6-2.png", warna: "linear-gradient(160deg, #124a6b, #6cc3dd)" },
  { nama: "Manhattan Sky Tourr", foto: base + "images/tripzap/goods-thumb1.png", warna: "linear-gradient(160deg, #0b3a5b, #3b9bc0)" },
  { nama: "Tour in New Yorko", foto: base + "images/tripzap/desti5.png", warna: "linear-gradient(200deg, #1b3555, #e0b46a)" },
  { nama: "Rome, Italy", foto: base + "images/tripzap/desti1-1.png", warna: "linear-gradient(160deg, #124a6b, #6cc3dd)" },
];

function OurYachts() {
  return (
    <>
      <Navbar />
      <HalamanBanner judul="Our Yachts" jalur="Our Yachts" />

      <section className="armada-area">
        <div className="container">
          <div className="row g-4">
            {daftarKapalHalaman.map((k, i) => (
              <div className="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay={`${(i % 3) * 0.1}s`} key={k.nama}>
                <div className="card yacht-card-custom h-100">
                  <div className="wadah-foto-kapal">
                    <div
                      className="card-img-top foto-kapal-custom"
                      style={{ backgroundImage: `url("${k.foto}"), ${k.warna}` }}
                    />
                    <span className="bintang-pojok-kapal" aria-hidden="true">
                      <Ikon nama="bintang" ukuran={14} />
                    </span>
                  </div>
                  <div className="card-body isi-card-kapal d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="lokasi-kapal text-uppercase">Central Croatia</span>
                      <span className="nilai-kapal"><Ikon nama="bintang" ukuran={12} /> 4.5/5</span>
                    </div>
                    <h3 className="card-title nama-kapal-custom mt-1 mb-2">
                      <a href="#/contact" className="text-dark">{k.nama}</a>
                    </h3>
                    <p className="spesifikasi-kapal mb-3">12 Guests . 6 Beds . 2 Cabins . 1 Bathroom</p>
                    <hr className="garis-kartu mt-auto" />
                    <div className="pt-1">
                      <span className="harga-sewa-kapal">$7500 <small>/ week</small></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default OurYachts;
