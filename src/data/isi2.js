import { dataTujuan as t } from "./isi.js";

// biar jalan juga kalo di-deploy ke sub-folder (github pages)
const base = import.meta.env.BASE_URL;

export const dataSlide2 = [
  { foto: base + "images/tripzap/slider-bg1.jpg", warna: "linear-gradient(200deg, #0a2540 0%, #14607f 50%, #e0b46a 110%)" },
  { foto: base + "images/tripzap/video-bg.jpg", warna: "linear-gradient(160deg, #0b3a5b 0%, #1d7fa8 55%, #7fd0e8 100%)" },
  { foto: base + "images/tripzap/explore-bg.jpg", warna: "linear-gradient(160deg, #0d5c7a 0%, #3b9bc0 60%, #9bdcec 100%)" },
];

export const pilihanUkuran = ["Boat Meters", "10 meter", "15 meter", "20 meter", "30 meter"];

export const dataTujuan2 = {
  t1: { ...t.t1, nama: "Switzerland" },
  t2: { ...t.t2, nama: "Thailand" },
  t3: { ...t.t3, nama: "Singapore" },
  t4: { ...t.t4, nama: "United Kingdom" },
  t5: { ...t.t5, nama: "Dubai Desert" },
  t6: { ...t.t6, nama: "Bangladesh" },
  t7: { ...t.t7, nama: "Middle East" },
};

export const dataTesti2 = [
  { nama: "Rakib Roni", foto: base + "images/tripzap/testi-thumb1.png", tanggal: "Nov 2025, Charter Sailboat", isi: "Your appreciation means the world to us, and we're delighted that you enjoyed your charter." },
  { nama: "Lisa J. Franco", foto: base + "images/tripzap/xdg.png", tanggal: "Oct 2025, Charter Sailboat", isi: "Everything from booking to sailing went smoothly. The yacht was spotless and the crew was wonderful." },
  { nama: "Mydul Islam", foto: base + "images/tripzap/testi-thumb3.png", tanggal: "Sep 2025, Cabin Cruiser", isi: "Great value and unforgettable ocean views. Our family had the best weekend on the water." },
];

export const dataLayanan2 = [
  { ikon: "kemudi", judul: "Skippered Charter", teks: "Experienced captain on board so you can relax and enjoy the trip." },
  { ikon: "kapal", judul: "Bareboat Charter", teks: "Rent a boat without crew if you already hold a sailing license." },
  { ikon: "acak", judul: "Easy Booking", teks: "Pick your dates and boat size, and receive confirmation within an hour." },
  { ikon: "globe", judul: "Whole Boat Rental", teks: "Private boat charter for family or group trips with transparent pricing." },
  { ikon: "bintangsalju", judul: "Cabin Cruiser", teks: "Comfortable sleeping cabins for multi-day journeys across islands." },
  { ikon: "gear", judul: "Crewed Charter", teks: "Full crew taking care of navigation, dining, and passenger safety." },
  { ikon: "grafik", judul: "Boat Sailing", teks: "Short morning sailing lessons for beginners wanting to learn the basics." },
  { ikon: "pin", judul: "5 Star Hotels", teks: "Seaside hotel stay packages before or after your yacht charter." },
  { ikon: "acara", judul: "Event Planning", teks: "Custom decoration, music, and catering for private events at sea." },
];

export const dataKapal2 = [
  { lokasi: "Central Croatia", nama: "Boats De La Presquile", harga: 7500, foto: base + "images/tripzap/goods-thumb1.png", warna: "linear-gradient(160deg, #0b3a5b, #3b9bc0)" },
  { lokasi: "New York, USA", nama: "Aquavita Boats", harga: 8500, foto: base + "images/tripzap/goods-thumb2.png", warna: "linear-gradient(200deg, #1b3555, #e0b46a)" },
  { lokasi: "Central Croatia", nama: "Axioma Boats", harga: 7200, foto: base + "images/tripzap/goods-thumb3.png", warna: "linear-gradient(160deg, #124a6b, #6cc3dd)" },
  { lokasi: "New York, USA", nama: "Alphas Yacht", harga: 7600, foto: base + "images/tripzap/Blog_1.jpg", warna: "linear-gradient(160deg, #e0b46a, #1d7fa8)" },
  { lokasi: "Central Croatia", nama: "Turners Yacht", harga: 6400, foto: base + "images/tripzap/Blog_2.jpg", warna: "linear-gradient(200deg, #6cc3dd, #124a6b)" },
  { lokasi: "New York, USA", nama: "Bali Seagull", harga: 7100, foto: base + "images/tripzap/Blog_3.jpg", warna: "linear-gradient(160deg, #1d7fa8, #0a2540)" },
];

export const dataPameran = [
  { foto: base + "images/tripzap/Blog_1.jpg", warna: "linear-gradient(160deg, #1d7fa8, #0a2540)" },
  { foto: base + "images/tripzap/Blog_2.jpg", warna: "linear-gradient(160deg, #e0b46a, #1d7fa8)" },
  { foto: base + "images/tripzap/Blog_3.jpg", warna: "linear-gradient(200deg, #6cc3dd, #124a6b)" },
  { foto: base + "images/tripzap/Blog_4.jpg", warna: "linear-gradient(160deg, #9bdcec, #e88a6a)" },
  { foto: base + "images/tripzap/blog-thumb1-1.png", warna: "linear-gradient(160deg, #0b3a5b, #3b9bc0)" },
];

export const dataPaket = [
  { nama: "Basic Package", harga: 55 },
  { nama: "Regular Package", harga: 60 },
  { nama: "Deluxe Package", harga: 80 },
];
export const fasilitasPaket = ["Free breakfast", "Free Champagne", "Special Treatment", "24/7 Full Support", "Delicious dinner"];

export const dataBlog2 = [
  { id: 4, judul: "Superyacht set to join the charter fleet...", foto: base + "images/tripzap/Blog_3.jpg", warna: "linear-gradient(160deg, #e0b46a, #1d7fa8)" },
  { id: 1, judul: "Explorer yacht unveils exciting itinerary...", foto: base + "images/tripzap/Blog_2.jpg", warna: "linear-gradient(160deg, #6cc3dd, #e9c9a0)" },
  { id: 2, judul: "Enjoy the view of the shore from a yacht...", foto: base + "images/tripzap/Blog_1.jpg", warna: "linear-gradient(160deg, #1d7fa8, #0a2540)" },
  { id: 5, judul: "Deserts in Canada: Arizona’s Arid, Artistic Desert Oasis", foto: base + "images/tripzap/goods-thumb3.png", warna: "linear-gradient(200deg, #124a6b, #9bdcec)" },
  { id: 4, judul: "Jungles In Australia: Vermont’s Rugged, Retro Ski Mountain", foto: base + "images/tripzap/Blog_4.jpg", warna: "linear-gradient(160deg, #0b3a5b, #3b9bc0)" },
  { id: 0, judul: "Top Gorgeous Yachts In The History Of The Boat Sailing", foto: base + "images/tripzap/blog-thumb1-1.png", warna: "linear-gradient(170deg, #0b4f86, #0a2540)" },
];
