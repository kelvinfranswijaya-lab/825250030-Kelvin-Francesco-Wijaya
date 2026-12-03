import Navbar from "../umum/navbar.jsx";
import HalamanBanner from "../umum/halamanbanner.jsx";
import Destinasi from "../umum/destinasi.jsx";
import Footer from "../umum/footer.jsx";

function PopularDestinations() {
  return (
    <>
      <Navbar />
      <HalamanBanner judul="Popular Destinations" jalur="Popular Destinations" />
      <Destinasi />
      <Footer />
    </>
  );
}

export default PopularDestinations;
