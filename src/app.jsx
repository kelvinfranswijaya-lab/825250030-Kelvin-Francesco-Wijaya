import { useState, useEffect } from "react";
import Home from "./components/home/home1/home.jsx";
import Home2 from "./components/home/home2/home2.jsx";
import OurYachts from "./components/yacht-rent/our-yachts.jsx";
import PopularDestinations from "./components/destinations/popular-destinations.jsx";
import DestinationsDetails from "./components/destinations/destinations-details.jsx";
import OurBlog from "./components/blog/our-blog.jsx";
import BlogDetail from "./components/blog/blog-detail.jsx";
import Contact from "./components/contact/contact.jsx";
import AboutPage from "./components/about/about-page.jsx";

function bacaRute(hash) {
  const bersih = hash.split("?")[0];
  if (bersih === "#/home-two") return "home-two";
  if (bersih === "#/our-yachts") return "our-yachts";
  if (bersih === "#/popular-destinations") return "popular-destinations";
  if (bersih === "#/destinations-details") return "destinations-details";
  if (bersih === "#/our-blog") return "our-blog";
  if (bersih === "#/blog-detail") return "blog-detail";
  if (bersih === "#/contact") return "contact";
  if (bersih === "#/about") return "about";
  return "home";
}

function App() {
  const [halaman, setHalaman] = useState(() => bacaRute(window.location.hash));

  useEffect(() => {
    function cekAlamat() {
      const h = window.location.hash;
      const rute = bacaRute(h);
      if (h === "" || h === "#" || h === "#/" || h.startsWith("#/")) {
        setHalaman(rute);
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
    window.addEventListener("hashchange", cekAlamat);
    return () => window.removeEventListener("hashchange", cekAlamat);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      window.dispatchEvent(new Event("scroll"));
    }, 60);
    return () => clearTimeout(id);
  }, [halaman]);

  switch (halaman) {
    case "home-two":
      return <Home2 />;
    case "our-yachts":
      return <OurYachts />;
    case "popular-destinations":
      return <PopularDestinations />;
    case "destinations-details":
      return <DestinationsDetails />;
    case "our-blog":
      return <OurBlog />;
    case "blog-detail":
      return <BlogDetail />;
    case "contact":
      return <Contact />;
    case "about":
      return <AboutPage />;
    default:
      return <Home />;
  }
}

export default App;
