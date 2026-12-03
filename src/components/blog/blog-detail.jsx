import { useState, useEffect } from "react";
import Navbar from "../umum/navbar.jsx";
import HalamanBanner from "../umum/halamanbanner.jsx";
import Footer from "../umum/footer.jsx";
import Ikon from "../umum/ikon.jsx";
import { semuaArtikel, indeksHalamanCari } from "../../data/halaman.js";

function ambilIdArtikel() {
  const hash = window.location.hash;
  const idx = hash.indexOf("?id=");
  if (idx === -1) return 0;
  const num = parseInt(hash.slice(idx + 4), 10);
  return Number.isNaN(num) ? 0 : num;
}

const urutanRecentPosts = [3, 4, 1, 2, 5, 0];

const mingguDesember2026 = [
  [null, 1, 2, 3, 4, 5, 6],
  [7, 8, 9, 10, 11, 12, 13],
  [14, 15, 16, 17, 18, 19, 20],
  [21, 22, 23, 24, 25, 26, 27],
  [28, 29, 30, 31, null, null, null],
];

function BlogDetail() {
  const [idAktif, setIdAktif] = useState(ambilIdArtikel);
  const [inputCari, setInputCari] = useState("");
  const [kataCari, setKataCari] = useState("");

  const [isiKomen, setIsiKomen] = useState("");
  const [namaKomen, setNamaKomen] = useState("");
  const [emailKomen, setEmailKomen] = useState("");
  const [webKomen, setWebKomen] = useState("");
  const [simpanInfo, setSimpanInfo] = useState(false);
  const [statusKomen, setStatusKomen] = useState(null);
  const [daftarGalatKomen, setDaftarGalatKomen] = useState([]);
  const [semuaKomentar, setSemuaKomentar] = useState([]);

  useEffect(() => {
    function cekHash() {
      setIdAktif(ambilIdArtikel());
      setKataCari("");
    }
    window.addEventListener("hashchange", cekHash);
    return () => window.removeEventListener("hashchange", cekHash);
  }, []);

  const artikel = semuaArtikel.find((a) => a.id === idAktif) || semuaArtikel[0];
  const komentarArtikel = semuaKomentar.filter((k) => k.idArtikel === artikel.id);

  const istilah = kataCari.trim().toLowerCase();
  const modeCari = istilah.length > 0;

  const hasilCari = modeCari
    ? [
        ...semuaArtikel
          .filter(
            (a) =>
              a.judul.toLowerCase().includes(istilah) ||
              a.ringkas.toLowerCase().includes(istilah) ||
              a.isi.some((p) => p.toLowerCase().includes(istilah)) ||
              a.kategori.toLowerCase().includes(istilah)
          )
          .map((a) => ({
            kunci: "art-" + a.id,
            judul: a.judul,
            tanggal: a.tanggal,
            ringkas: a.ringkas,
            foto: a.foto,
            warna: a.warna,
            tautan: `#/blog-detail?id=${a.id}`,
            idArtikel: a.id,
          })),
        ...indeksHalamanCari
          .filter(
            (h) =>
              h.judul.toLowerCase().includes(istilah) ||
              h.ringkas.toLowerCase().includes(istilah)
          )
          .map((h) => ({
            kunci: "hal-" + h.judul,
            judul: h.judul,
            tanggal: h.tanggal,
            ringkas: h.ringkas,
            tautan: h.tautan,
          })),
      ]
    : [];

  function jalankanCari(e) {
    e.preventDefault();
    setKataCari(inputCari.trim());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function kirimKomentar(e) {
    e.preventDefault();
    const galat = [];
    const emailBersih = emailKomen.trim();

    if (!isiKomen.trim()) galat.push("Comment is required.");
    if (!namaKomen.trim()) galat.push("Name is required.");
    if (!emailBersih || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailBersih)) {
      galat.push("Please enter a valid email address.");
    }

    if (galat.length > 0) {
      setStatusKomen("gagal");
      setDaftarGalatKomen(galat);
      return;
    }

    setDaftarGalatKomen([]);
    setStatusKomen("sukses");
    setSemuaKomentar([
      {
        id: Date.now(),
        idArtikel: artikel.id,
        judulArtikel: artikel.judul,
        nama: namaKomen.trim(),
        teks: isiKomen.trim(),
      },
      ...semuaKomentar,
    ]);
    setIsiKomen("");
    if (!simpanInfo) {
      setNamaKomen("");
      setEmailKomen("");
      setWebKomen("");
    }
  }

  let judulBanner = artikel.judul;
  let jalurBanner = artikel.judul;
  if (modeCari) {
    if (hasilCari.length > 0) {
      judulBanner = `Search Results ${kataCari}`;
      jalurBanner = "Search Results";
    } else {
      judulBanner = "";
      jalurBanner = "";
    }
  }

  return (
    <>
      <Navbar />
      <HalamanBanner judul={judulBanner} jalur={jalurBanner} />

      <section className="detail-blog-area">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              {modeCari && hasilCari.length === 0 && (
                <div className="kotak-nothing-found">
                  <h2 className="judul-nothing-found">Nothing Found</h2>
                  <p className="teks-nothing-found">
                    Sorry, but nothing matched your search terms. please try a different search term.
                  </p>
                  <form className="kotak-cari-panjang" onSubmit={jalankanCari}>
                    <input
                      type="text"
                      className="form-control input-cari-panjang"
                      placeholder="Search ..."
                      aria-label="Search blog"
                      value={inputCari}
                      onChange={(e) => setInputCari(e.target.value)}
                    />
                    <button type="submit" className="btn tombol-ikon-cari" aria-label="Search">
                      <Ikon nama="cari" ukuran={17} tebal={2} />
                    </button>
                  </form>
                </div>
              )}

              {modeCari && hasilCari.length > 0 && (
                <div className="d-flex flex-column gap-4">
                  {hasilCari.map((item) => (
                    <article className="kartu-hasil-cari" key={item.kunci}>
                      {item.foto && (
                        <a
                          href={item.tautan}
                          onClick={() => {
                            if (item.idArtikel !== undefined) {
                              setIdAktif(item.idArtikel);
                              setKataCari("");
                            }
                          }}
                          className="d-block"
                        >
                          <div
                            className="foto-hasil-cari"
                            style={{ backgroundImage: `url("${item.foto}"), ${item.warna}` }}
                          />
                        </a>
                      )}
                      <div className="isi-hasil-cari">
                        <div className="baris-meta-pill mb-3">
                          <span className="pill-meta-abu">By Tripzap</span>
                          <span className="pill-meta-abu">{item.tanggal}</span>
                        </div>
                        <h2 className="judul-hasil-cari">
                          <a
                            href={item.tautan}
                            onClick={() => {
                              if (item.idArtikel !== undefined) {
                                setIdAktif(item.idArtikel);
                                setKataCari("");
                              }
                            }}
                          >
                            {item.judul}
                          </a>
                        </h2>
                        <p className="ringkas-hasil-cari">{item.ringkas}</p>
                        <a
                          href={item.tautan}
                          onClick={() => {
                            if (item.idArtikel !== undefined) {
                              setIdAktif(item.idArtikel);
                              setKataCari("");
                            }
                          }}
                          className="btn tombol-hijau-blog"
                        >
                          Read More
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {!modeCari && (
                <>
                  <article className="konten-detail-blog">
                    <div
                      className="foto-detail-blog mb-3"
                      style={{ backgroundImage: `url("${artikel.foto}"), ${artikel.warna}` }}
                    />
                    <div className="baris-meta-pill mb-3">
                      <span className="pill-meta-abu">{artikel.tanggal}</span>
                      <span className="pill-meta-abu">{komentarArtikel.length} Comments</span>
                    </div>
                    <h2 className="judul-post-detail">{artikel.judul}</h2>
                    {artikel.isi.map((paragraf, i) => (
                      <p key={i} className="teks-post-detail">{paragraf}</p>
                    ))}
                    <div className="baris-kategori-detail mt-4">
                      <span className="label-kategori-detail">Categories</span>
                      <a href="#/our-blog" className="pill-kategori-detail">{artikel.kategori}</a>
                    </div>
                  </article>

                  <div className="kotak-balas-krem mt-4">
                    <h3 className="judul-balas-detail">Leave a Reply</h3>
                    <p className="catatan-balas-detail">
                      Your email address will not be published. Required fields are marked *
                    </p>

                    {statusKomen === "gagal" && (
                      <div className="alert alert-danger mb-3" role="alert">
                        <ul className="mb-0 ps-3">
                          {daftarGalatKomen.map((g) => (
                            <li key={g}>{g}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {statusKomen === "sukses" && (
                      <div className="alert alert-success py-2 mb-3" role="alert">
                        Thank you! Your comment has been posted.
                      </div>
                    )}

                    <form onSubmit={kirimKomentar} noValidate>
                      <div className="mb-3">
                        <label htmlFor="komenIsi" className="form-label label-balas-krem">Comment *</label>
                        <textarea
                          id="komenIsi"
                          rows="5"
                          className="form-control input-balas-putih textarea-kontak"
                          value={isiKomen}
                          onChange={(e) => setIsiKomen(e.target.value)}
                        ></textarea>
                      </div>

                      <div className="row g-3 mb-3 align-items-center">
                        <div className="col-sm-3 col-md-2">
                          <label htmlFor="komenNama" className="form-label label-balas-krem mb-0">Name *</label>
                        </div>
                        <div className="col-sm-9 col-md-6">
                          <input
                            id="komenNama"
                            type="text"
                            className="form-control input-balas-putih"
                            value={namaKomen}
                            onChange={(e) => setNamaKomen(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="row g-3 mb-3 align-items-center">
                        <div className="col-sm-3 col-md-2">
                          <label htmlFor="komenEmail" className="form-label label-balas-krem mb-0">Email *</label>
                        </div>
                        <div className="col-sm-9 col-md-6">
                          <input
                            id="komenEmail"
                            type="email"
                            className="form-control input-balas-putih"
                            value={emailKomen}
                            onChange={(e) => setEmailKomen(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="row g-3 mb-3 align-items-center">
                        <div className="col-sm-3 col-md-2">
                          <label htmlFor="komenWeb" className="form-label label-balas-krem mb-0">Website</label>
                        </div>
                        <div className="col-sm-9 col-md-6">
                          <input
                            id="komenWeb"
                            type="text"
                            className="form-control input-balas-putih"
                            value={webKomen}
                            onChange={(e) => setWebKomen(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="form-check mb-3">
                        <input
                          id="simpanInfoKomen"
                          type="checkbox"
                          className="form-check-input"
                          checked={simpanInfo}
                          onChange={(e) => setSimpanInfo(e.target.checked)}
                        />
                        <label htmlFor="simpanInfoKomen" className="form-check-label small">
                          Save my name, email, and website in this browser for the next time I comment.
                        </label>
                      </div>

                      <button type="submit" className="btn tombol-post-komentar">Post Comment</button>
                    </form>
                  </div>
                </>
              )}
            </div>

            <aside className="col-lg-4 d-flex flex-column gap-4">
              <div className="kotak-samping-krem">
                <form onSubmit={jalankanCari}>
                  <label htmlFor="cariSidebarBlog" className="label-samping-cari">Search</label>
                  <div className="d-flex gap-2">
                    <input
                      id="cariSidebarBlog"
                      type="text"
                      className="form-control input-samping-cari"
                      value={inputCari}
                      onChange={(e) => setInputCari(e.target.value)}
                    />
                    <button type="submit" className="btn tombol-samping-cari">Search</button>
                  </div>
                </form>
              </div>

              <div className="kotak-samping-krem">
                <h3 className="judul-samping-krem">Recent Posts</h3>
                <ul className="list-unstyled daftar-recent-krem mb-0">
                  {urutanRecentPosts.map((idPos) => {
                    const pos = semuaArtikel.find((x) => x.id === idPos);
                    if (!pos) return null;
                    return (
                      <li key={pos.id}>
                        <a
                          href={`#/blog-detail?id=${pos.id}`}
                          onClick={() => {
                            setIdAktif(pos.id);
                            setKataCari("");
                            setStatusKomen(null);
                          }}
                        >
                          {pos.judul}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="kotak-samping-krem">
                <h3 className="judul-samping-krem">Recent Comments</h3>
                {semuaKomentar.length === 0 ? (
                  <p className="mb-0 small">No comments to show.</p>
                ) : (
                  <ul className="list-unstyled daftar-recent-krem mb-0">
                    {semuaKomentar.slice(0, 4).map((k) => (
                      <li key={k.id}>
                        <strong>{k.nama}</strong> on <span className="text-muted">{k.judulArtikel}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="kotak-samping-krem">
                <h3 className="judul-samping-krem">Calendar</h3>
                <table className="tabel-kalender-krem w-100 text-center">
                  <thead>
                    <tr className="baris-kalender-pink">
                      <th>M</th>
                      <th>T</th>
                      <th>W</th>
                      <th>T</th>
                      <th>F</th>
                      <th>S</th>
                      <th>S</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mingguDesember2026.map((minggu, idx) => (
                      <tr key={idx} className={idx === 2 || idx === 3 ? "baris-kalender-pink" : undefined}>
                        {minggu.map((hari, hi) => (
                          <td key={hi} className={hari === 3 ? "tanggal-hari-ini" : undefined}>
                            {hari || ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="caption-kalender-krem">December 2026</div>
                <div className="tautan-bulan-lalu">« Nov</div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default BlogDetail;
