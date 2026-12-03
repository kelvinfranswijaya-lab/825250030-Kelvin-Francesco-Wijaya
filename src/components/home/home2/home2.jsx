import Navbar from "../../umum/navbar.jsx";
import Hero2 from "./hero2.jsx";
import Tentang2 from "./tentang2.jsx";
import AktivitasTiga from "./aktivitastiga.jsx";
import Destinasi from "../../umum/destinasi.jsx";
import Testimoni2 from "./testimoni2.jsx";
import Layanan2 from "./layanan2.jsx";
import KapalMusim from "../../umum/kapalmusim.jsx";
import GaleriPameran from "./galeripameran.jsx";
import TimPemandu from "../../umum/timpemandu.jsx";
import PaketHarga from "./paketharga.jsx";
import Blog2 from "./blog2.jsx";
import Footer from "../../umum/footer.jsx";
import { dataTujuan2 } from "../../../data/isi2.js";

function Home2() {
  return (
    <>
      <Navbar />
      <Hero2 />
      <Tentang2 />
      <AktivitasTiga />
      <Destinasi data={dataTujuan2} />
      <Testimoni2 />
      <Layanan2 />
      <KapalMusim />
      <GaleriPameran />
      <TimPemandu />
      <PaketHarga />
      <Blog2 />
      <Footer />
    </>
  );
}

export default Home2;
