import { useState, useEffect } from "react";
import { dataBlog2 } from "../../../data/isi2.js";
import JudulBagian from "../../umum/judulbagian.jsx";
import Ikon from "../../umum/ikon.jsx";

function Blog2({ hanyaKartu = false }) {
  const [geser, setGeser] = useState(0);
  const [ditahan, setDitahan] = useState(false);

  useEffect(() => {
    if (ditahan) return;
    const jeda = setInterval(() => {
      const maks = window.innerWidth < 576 ? 6 : window.innerWidth < 992 ? 5 : 4;
      setGeser((prev) => (prev + 1) % maks);
    }, 3400);
    return () => clearInterval(jeda);
  }, [ditahan]);

  return (
    <section className={hanyaKartu ? "blog-atas-area" : "blog-area"} id={hanyaKartu ? undefined : "blog"}>
      <div className="container">
        {!hanyaKartu && <JudulBagian label="Latest Blog" judul="Recent blog & articles" rata="kiri" />}
        <div
          className="wadah-karusel-blog wow fadeInUp"
          onMouseEnter={() => setDitahan(true)}
          onMouseLeave={() => setDitahan(false)}
        >
          <div className="jalur-karusel-blog" style={{ "--geser": geser }}>
            {dataBlog2.map((b) => (
              <div className="item-karusel-blog" key={b.judul}>
                <article className="kartu-blog-dua h-100 d-flex flex-column">
                  <div className="foto-blog-dua" style={{ backgroundImage: `url("${b.foto}"), ${b.warna}` }} />
                  <div className="isi-blog-dua d-flex flex-column flex-grow-1">
                    <div className="meta-blog-dua"><span>tripzap</span></div>
                    <h3>
                      <a href={`#/blog-detail?id=${b.id}`} className="tautan-judul-blog">{b.judul}</a>
                    </h3>
                    <a href={`#/blog-detail?id=${b.id}`} className="link-panah mt-auto">
                      Read More <Ikon nama="panah" ukuran={14} tebal={2} />
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blog2;
