import { useState } from "react";
import Navbar from "../umum/navbar.jsx";
import HalamanBanner from "../umum/halamanbanner.jsx";
import JudulBagian from "../umum/judulbagian.jsx";
import Footer from "../umum/footer.jsx";

function Contact() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [subjek, setSubjek] = useState("");
  const [pesan, setPesan] = useState("");
  const [statusKirim, setStatusKirim] = useState(null);
  const [daftarGalat, setDaftarGalat] = useState([]);

  function kirimKontak(e) {
    e.preventDefault();
    const galat = [];
    const emailBersih = email.trim();

    if (!nama.trim()) {
      galat.push("Name is required.");
    }
    if (!emailBersih || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailBersih)) {
      galat.push("Please enter a valid email address.");
    }
    if (!subjek.trim()) {
      galat.push("Subject is required.");
    }
    if (!pesan.trim()) {
      galat.push("Message is required.");
    }

    if (galat.length > 0) {
      setStatusKirim("gagal");
      setDaftarGalat(galat);
      return;
    }

    setDaftarGalat([]);
    setStatusKirim("sukses");
    setNama("");
    setEmail("");
    setSubjek("");
    setPesan("");
  }

  return (
    <>
      <Navbar />
      <HalamanBanner judul="Contact" jalur="Contact" />

      <section className="kontak-area">
        <div className="container">
          <div className="wow fadeInUp">
            <JudulBagian label="Contact" judul="Send Your Message" />
          </div>

          <div className="row g-4 align-items-stretch mt-2">
            <div className="col-lg-6 wow slideInLeft">
              <div className="kotak-form-kontak h-100">
                <h2 className="judul-form-kontak">Contact form</h2>

                {statusKirim === "gagal" && (
                  <div className="alert alert-danger mb-3" role="alert">
                    <strong>Please check your input:</strong>
                    <ul className="mb-0 mt-1 ps-3">
                      {daftarGalat.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {statusKirim === "sukses" && (
                  <div className="alert alert-success py-2 mb-3" role="alert">
                    Message submitted successfully. Thank you for contacting TripZap.
                  </div>
                )}

                <form onSubmit={kirimKontak} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        id="kontakNama"
                        type="text"
                        className="form-control input-kontak-lembut"
                        placeholder="Name"
                        aria-label="Name"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        id="kontakEmail"
                        type="email"
                        className="form-control input-kontak-lembut"
                        placeholder="Email"
                        aria-label="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <input
                        id="kontakSubjek"
                        type="text"
                        className="form-control input-kontak-lembut"
                        placeholder="Subject"
                        aria-label="Subject"
                        value={subjek}
                        onChange={(e) => setSubjek(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        id="kontakPesan"
                        rows="5"
                        className="form-control input-kontak-lembut textarea-kontak py-3"
                        placeholder="Message"
                        aria-label="Message"
                        value={pesan}
                        onChange={(e) => setPesan(e.target.value)}
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn w-100 tombol-kirim-kontak">
                        Submit Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wadah-peta-google">
                <iframe
                  title="Google Maps TripZap Location"
                  src="https://maps.google.com/maps?q=2976+Sunrise+Avenue,+Las+Vegas&t=m&z=13&ie=UTF8&iwloc=&output=embed"
                  className="bingkai-peta-google"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
