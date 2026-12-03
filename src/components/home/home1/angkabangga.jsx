import { useState, useEffect, useRef } from "react";
import { dataAngka } from "../../../data/isi.js";

function AngkaHitung({ nilai }) {
  const target = parseInt(nilai, 10);
  const akhiran = nilai.replace(String(target), "");
  const [tampil, setTampil] = useState(0);
  const boxRef = useRef(null);

  useEffect(() => {
    let jam;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let sekarang = 0;
      jam = setInterval(() => {
        sekarang += Math.ceil(target / 50);
        if (sekarang >= target) {
          sekarang = target;
          clearInterval(jam);
        }
        setTampil(sekarang);
      }, 30);
    });
    observer.observe(boxRef.current);
    return () => {
      observer.disconnect();
      clearInterval(jam);
    };
  }, [target]);

  return (
    <div className="angka" ref={boxRef}>
      {tampil}
      {akhiran}
    </div>
  );
}

function AngkaBangga() {
  const efekAngka = ["rotateInUpLeft", "fadeInUp", "fadeInUp", "slideInRight"];

  return (
    <>
      <section className="banner-play">
        <a href="#/our-yachts" className="cincin-play wow zoomIn" aria-label="Play video">
          <span className="bulat-play">Play</span>
        </a>
      </section>

      <section className="pita-angka">
        <div className="container">
          <div className="row g-0">
            {dataAngka.map((a, i) => (
              <div className={`col-6 col-md-3 wow ${efekAngka[i % 4]}`} data-wow-delay={`${i * 0.08}s`} key={a.label}>
                <div className="kolom-angka">
                  <AngkaHitung nilai={a.nilai} />
                  <p className="label-angka">{a.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AngkaBangga;
