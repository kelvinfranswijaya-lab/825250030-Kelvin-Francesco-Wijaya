import Navbar from "../../umum/navbar.jsx";
import HeroSlider from "./heroslider.jsx";
import FormBooking from "./bookingform.jsx";
import BagianTentang from "./aboutsection.jsx";
import BannerSelamat from "./bannerselamat.jsx";
import DaftarArmada from "./fleetcards.jsx";
import TawaranKami from "./tawarankami.jsx";
import Destinasi from "../../umum/destinasi.jsx";
import AngkaBangga from "./angkabangga.jsx";
import FiturSukses from "./fitursukses.jsx";
import Testimoni from "./testimoni.jsx";
import TimPemandu from "../../umum/timpemandu.jsx";
import ArtikelBlog from "../../umum/artikelblog.jsx";
import AjakanSewa from "../../umum/ajakansewa.jsx";
import Footer from "../../umum/footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <FormBooking />
      <BagianTentang />
      <BannerSelamat />
      <DaftarArmada />
      <TawaranKami />
      <Destinasi />
      <AngkaBangga />
      <FiturSukses />
      <Testimoni />
      <TimPemandu />
      <ArtikelBlog />
      <AjakanSewa />
      <Footer />
    </>
  );
}

export default Home;
