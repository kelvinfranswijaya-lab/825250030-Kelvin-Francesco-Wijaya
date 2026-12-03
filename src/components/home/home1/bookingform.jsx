import { useState } from "react";
import { dataMerk } from "../../../data/isi.js";

const opsiDurasi = [
  "Half Day (4 jam)",
  "Full Day (8 jam)",
  "Sunset Cruise (3 jam)",
  "Overnight (2 hari)",
];

function FormBooking() {
  const [ambil, setAmbil] = useState("");
  const [durasi, setDurasi] = useState("Select Duration");
  const [bukaDurasi, setBukaDurasi] = useState(false);
  const [merk, setMerk] = useState(dataMerk[0]);
  const [pesan, setPesan] = useState("");
  const [sukses, setSukses] = useState(false);

  function pilihDurasi(opsi) {
    setDurasi(opsi);
    setBukaDurasi(false);
  }

  function kirimCari(e) {
    e.preventDefault();
    if (ambil === "" || durasi === "Select Duration") {
      setSukses(false);
      setPesan("Please select pick-up date and rental duration.");
    } else {
      setSukses(true);
      setPesan("Searching " + merk + " on " + ambil + " (" + durasi + ").");
    }
  }

  return (
    <section className="booking-wrap-atas wow rotateInUpLeft">
      <div className="container">
        <div className="card bg-white rounded-3 mx-auto kartu-booking-atas">
          <div className="card-body px-4 px-md-5 py-5">
            <form onSubmit={kirimCari}>
              <div className="row g-4 align-items-end">
                <div className="col-md-3">
                  <label htmlFor="tgl-ambil" className="form-label label-booking-atas mb-2">
                    Pick - Up Date:
                  </label>
                  <input
                    id="tgl-ambil"
                    type="date"
                    className="form-control border-0 rounded-2 px-3 input-booking-atas"
                    value={ambil}
                    onChange={(e) => setAmbil(e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <label htmlFor="dropdownDurasi" className="form-label label-booking-atas mb-2">
                    Rental Duration:
                  </label>
                  <div className="dropdown">
                    <button
                      type="button"
                      className="btn border-0 rounded-2 dropdown-toggle w-100 text-start d-flex justify-content-between align-items-center px-3 input-booking-atas"
                      id="dropdownDurasi"
                      aria-expanded={bukaDurasi}
                      onClick={() => setBukaDurasi(!bukaDurasi)}
                    >
                      <span className="text-truncate">{durasi}</span>
                    </button>

                    <ul
                      className={`dropdown-menu w-100 shadow-sm border-light-subtle${bukaDurasi ? " show" : ""}`}
                      aria-labelledby="dropdownDurasi"
                    >
                      {opsiDurasi.map((opsi) => (
                        <li key={opsi}>
                          <button
                            type="button"
                            className="dropdown-item py-2"
                            onClick={() => pilihDurasi(opsi)}
                          >
                            {opsi}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="col-md-3">
                  <label htmlFor="pilih-merk" className="form-label label-booking-atas mb-2">
                    Select Make
                  </label>
                  <select
                    id="pilih-merk"
                    className="form-select bg-white rounded-2 select-booking-atas"
                    value={merk}
                    onChange={(e) => setMerk(e.target.value)}
                  >
                    {dataMerk.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-3">
                  <button type="submit" className="btn text-white rounded-2 w-100 tombol-booking-atas">
                    Search
                  </button>
                </div>
              </div>
              {pesan && (
                <div
                  className={"alert mt-3 mb-0 py-2 " + (sukses ? "alert-success" : "alert-danger")}
                  role="alert"
                >
                  {pesan}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormBooking;
