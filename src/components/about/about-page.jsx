import Navbar from "../umum/navbar.jsx";
import HalamanBanner from "../umum/halamanbanner.jsx";
import BagianTentang from "../home/home1/aboutsection.jsx";
import AngkaBangga from "../home/home1/angkabangga.jsx";
import FiturSukses from "../home/home1/fitursukses.jsx";
import TimPemandu from "../umum/timpemandu.jsx";
import AjakanSewa from "../umum/ajakansewa.jsx";
import Footer from "../umum/footer.jsx";

function AboutPage() {
  return (
    <>
      <Navbar />
      <HalamanBanner judul="About Us" jalur="Pages" />
      <BagianTentang />
      <AngkaBangga />
      <FiturSukses />
      <TimPemandu />
      <AjakanSewa />
      <Footer />
    </>
  );
}

export default AboutPage;
