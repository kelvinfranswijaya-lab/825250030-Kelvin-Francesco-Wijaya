import { useState } from "react";
import { pilihanUkuran } from "../../../data/isi2.js";

function KartuAktivitas({ id }) {
  const [ukuran, setUkuran] = useState(pilihanUkuran[0]);
  const [pesan, setPesan] = useState("");
  const [sukses, setSukses] = useState(false);

  function mulaiBooking(e) {
    e.preventDefault();
    if (ukuran === pilihanUkuran[0]) {
      setSukses(false);
      setPesan("Please select a boat size first.");
    } else {
      setSukses(true);
      setPesan("Booking request for " + ukuran + " noted.");
    }
  }

  return (
    <form className="kartu-aktivitas h-100" onSubmit={mulaiBooking}>
      <h3>Book For Activities</h3>
      <label className="visually-hidden" htmlFor={id}>Boat size</label>
      <select id={id} className="form-select select-merk-kita mb-3" value={ukuran} onChange={(e) => setUkuran(e.target.value)}>
        {pilihanUkuran.map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
      <div className="d-grid">
        <button type="submit" className="btn tombol-search">Start Booking</button>
      </div>
      {pesan && <p className={"pesan-booking " + (sukses ? "pesan-ok" : "pesan-gagal")}>{pesan}</p>}
    </form>
  );
}

export default KartuAktivitas;
