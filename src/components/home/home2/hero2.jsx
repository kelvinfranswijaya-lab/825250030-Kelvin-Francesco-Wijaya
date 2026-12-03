import { dataSlide2 } from "../../../data/isi2.js";

// slider home two
function Hero2() {
  const carouselId = "carouselHome2";

  return (
    <section
      className="carousel slide slider-kita slider-dua"
      id={carouselId}
      data-bs-ride="carousel"
      data-bs-interval="5000"
      data-bs-pause="hover"
    >
      <div className="carousel-inner">
        {dataSlide2.map((s, i) => (
          <div key={s.foto} className={`carousel-item${i === 0 ? " active" : ""}`}>
            <div className="latar-slide" style={{ backgroundImage: `url("${s.foto}"), ${s.warna}` }} />
            <div className="slider-overlay-dark" />
            <div className="isi-slide-kiri">
              <h1 className="judul-hero-dua">Boats and Yacht Rental</h1>
              <p className="teks-hero-dua">Yachting is one of life’s greatest pleasures! We help create unforgettable yacht charters from start to finish.</p>
              <div className="baris-hero-dua">
                <a href="#/our-yachts" className="tombol-slide">Discover More</a>
                <a href="#tentang" className="tombol-play-kecil" aria-label="Scroll to Who We Are" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-control-prev panah-slide" type="button" data-bs-target={`#${carouselId}`} data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next panah-slide" type="button" data-bs-target={`#${carouselId}`} data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Next</span>
      </button>
    </section>
  );
}

export default Hero2;
