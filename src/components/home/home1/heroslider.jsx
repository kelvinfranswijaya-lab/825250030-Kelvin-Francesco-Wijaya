import { useEffect, useRef } from "react";
import { dataSlide } from "../../../data/isi.js";

function HeroSlider() {
  const carouselId = "beranda";
  const tombolKananRef = useRef(null);

  useEffect(() => {
    const jeda = setInterval(() => {
      if (tombolKananRef.current) {
        tombolKananRef.current.click();
      }
    }, 4500);
    return () => clearInterval(jeda);
  }, []);

  return (
    <section
      id={carouselId}
      className="carousel slide slider-kita"
      data-bs-ride="false"
    >
      <div className="carousel-inner position-relative isi-slider-depan">
        {dataSlide.map((s, i) => (
          <div key={s.judul} className={`carousel-item${i === 0 ? " active" : ""}`}>
            <div
              className="latar-slide"
              style={{ backgroundImage: `url("${s.foto}"), ${s.warna}` }}
            />
            <div className="slider-overlay-dark" />
            <div className="isi-slide">
              <h1 className="judul-slide">{s.judul}</h1>
              <p className="teks-slide">{s.teks}</p>
              <a href="#/our-yachts" className="tombol-slide">Discover More</a>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev panah-slide"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Sebelumnya</span>
      </button>
      <button
        ref={tombolKananRef}
        className="carousel-control-next panah-slide"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Berikutnya</span>
      </button>
    </section>
  );
}

export default HeroSlider;
