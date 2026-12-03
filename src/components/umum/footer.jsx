import { useState, useEffect } from "react";
import { dataGaleri } from "../../data/isi.js";
import Logo from "./logo.jsx";
import Ikon from "./ikon.jsx";

function Footer() {
  const [tombolNaik, setTombolNaik] = useState(false);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");
  const [statusChat, setStatusChat] = useState(null);
  const [galatChat, setGalatChat] = useState("");

  useEffect(() => {
    function cekScroll() {
      setTombolNaik(window.scrollY > 400);
    }
    window.addEventListener("scroll", cekScroll);
    cekScroll();
    return () => window.removeEventListener("scroll", cekScroll);
  }, []);

  function kirimPesan(e) {
    e.preventDefault();
    const emailBersih = email.trim();
    if (!nama.trim() || !emailBersih || !pesan.trim()) {
      setStatusChat("gagal");
      setGalatChat("Nama, email, dan isi pesan wajib diisi.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailBersih)) {
      setStatusChat("gagal");
      setGalatChat("Format alamat email belum valid.");
      return;
    }
    setGalatChat("");
    setStatusChat("sukses");
    setNama("");
    setEmail("");
    setPesan("");
  }

  return (
    <>
    <footer className="footer-yacht-dark" id="kontak">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <Logo terang />
            <p className="mt-3">Private yacht and boat charters crafted for coastal getaways, island hopping, and special celebrations with licensed crews.</p>
            <div className="d-flex gap-2">
              <a href="#" className="bulat-sosial" aria-label="Facebook"><Ikon nama="facebook" ukuran={15} tebal={1.8} /></a>
              <a href="#" className="bulat-sosial" aria-label="Pinterest"><Ikon nama="pinterest" ukuran={16} tebal={1.8} /></a>
              <a href="#" className="bulat-sosial" aria-label="Instagram"><Ikon nama="instagram" ukuran={16} tebal={1.8} /></a>
              <a href="#" className="bulat-sosial" aria-label="LinkedIn"><Ikon nama="linkedin" ukuran={15} tebal={1.8} /></a>
            </div>
          </div>

          <div className="col-6 col-md-6 col-lg-3">
            <h5>Quicklinks</h5>
            <ul className="list-unstyled">
              <li><a href="#/">Home</a></li>
              <li><a href="#/our-yachts">Yacht Rent</a></li>
              <li><a href="#/popular-destinations">Destination</a></li>
              <li><a href="#/about">Pages</a></li>
              <li><a href="#/our-blog">Blog</a></li>
              <li><a href="#/contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-6 col-lg-3">
            <h5>Get In Touch</h5>
            <ul className="list-unstyled daftar-kontak-kaki">
              <li><span className="ikon-kontak"><Ikon nama="pin" ukuran={18} /></span><div><b>Location:</b><br />2976 Sunrise Avenue, Las Vegas</div></li>
              <li><span className="ikon-kontak"><Ikon nama="surat" ukuran={18} /></span><div><b>Email:</b><br />example@mail.com</div></li>
              <li><span className="ikon-kontak"><Ikon nama="telepon" ukuran={18} /></span><div><b>Phone:</b><br />+8 91230 456 789</div></li>
            </ul>
          </div>

          <div className="col-md-6 col-lg-3">
            <h5>Gallery</h5>
            <div className="galeri-kecil">
              {dataGaleri.map((g, i) => (
                <div key={i} style={{ backgroundImage: `url("${g.foto}"), ${g.warna}` }}></div>
              ))}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <p className="hak-cipta text-center mb-0">Boat Trip @2025. Boat All Rights Reserved By Dream IT</p>
          </div>
        </div>
      </div>
    </footer>

      {tombolNaik && (
        <button
          type="button"
          className="tombol-naik"
          aria-label="Scroll ke atas"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Ikon nama="atas" ukuran={22} tebal={2.4} />
        </button>
      )}

      <button
        type="button"
        className="tombol-chat"
        aria-label="Buka chat pesan"
        data-bs-toggle="modal"
        data-bs-target="#modalChatPesan"
        onClick={() => {
          setStatusChat(null);
          setGalatChat("");
        }}
      >
        <Ikon nama="chat" ukuran={22} tebal={2} />
      </button>

      <div className="modal fade" id="modalChatPesan" tabIndex="-1" aria-labelledby="judulModalChat" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title font-modal-chat" id="judulModalChat">Silahkan berikan pesan disini!</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form onSubmit={kirimPesan} noValidate>
              <div className="modal-body text-start">
                {statusChat === "gagal" && (
                  <div className="alert alert-danger py-2 mb-3" role="alert">{galatChat}</div>
                )}
                {statusChat === "sukses" && (
                  <div className="alert alert-success py-2 mb-3" role="alert">Pesan berhasil dikirim. Terima kasih!</div>
                )}
                <div className="mb-3">
                  <label htmlFor="chatNama" className="form-label text-dark">Nama</label>
                  <input
                    id="chatNama"
                    type="text"
                    className="form-control"
                    placeholder="Masukkan nama Anda"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="chatEmail" className="form-label text-dark">Email</label>
                  <input
                    id="chatEmail"
                    type="email"
                    className="form-control"
                    placeholder="nama@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-2">
                  <label htmlFor="chatPesan" className="form-label text-dark">Isi Pesan</label>
                  <textarea
                    id="chatPesan"
                    className="form-control"
                    rows="4"
                    placeholder="Tuliskan pesan Anda di sini..."
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                <button type="submit" className="btn btn-primary">Kirim Pesan</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
