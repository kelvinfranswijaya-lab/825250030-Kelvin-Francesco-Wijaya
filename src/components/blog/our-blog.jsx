import Navbar from "../umum/navbar.jsx";
import HalamanBanner from "../umum/halamanbanner.jsx";
import Blog2 from "../home/home2/blog2.jsx";
import ArtikelBlog from "../umum/artikelblog.jsx";
import Footer from "../umum/footer.jsx";

function OurBlog() {
  return (
    <>
      <Navbar />
      <HalamanBanner judul="Our Blog" jalur="Our Blog" />
      <Blog2 hanyaKartu />
      <ArtikelBlog />
      <Footer />
    </>
  );
}

export default OurBlog;
