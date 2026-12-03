// biar jalan juga kalo di-deploy ke sub-folder (github pages)
const base = import.meta.env.BASE_URL;

export const daftarMenu = [
  {
    nama: "Home",
    anak: [
      { teks: "Home", tautan: "#/" },
      { teks: "Home Two", tautan: "#/home-two" },
    ],
  },
  { nama: "Yacht Rent", anak: [{ teks: "Our Yachts", tautan: "#/our-yachts" }] },
  {
    nama: "Destinations",
    anak: [
      { teks: "Popular Destinations", tautan: "#/popular-destinations" },
      { teks: "Destinations Details", tautan: "#/destinations-details" },
    ],
  },
  { nama: "Blog", anak: [{ teks: "Blog Grid", tautan: "#/our-blog" }] },
  { nama: "Contact", tautan: "#/contact" },
];

// data buat slider home
export const dataSlide = [
  {
    judul: "Boats and Yacht Rentals",
    teks: "Enjoy the perfect service and luxury",
    foto: base + "images/tripzap/slider-bg1.jpg",
    warna: "linear-gradient(160deg, #0b3a5b 0%, #1d7fa8 55%, #7fd0e8 100%)",
  },
  {
    judul: "Our Premier Boats",
    teks: "Enjoy the perfect service and luxury",
    foto: base + "images/tripzap/slider-bg2.jpg",
    warna: "linear-gradient(200deg, #0a2540 0%, #14607f 55%, #e0b46a 115%)",
  },
];

export const dataMerk = ["All Makes", "Boat", "Ship", "Boat Speed"];

export const dataButirTentang = [
  { judul: "Exciting Places", teks: "Sail to secluded bays, island lagoons, and vibrant coastal harbors carefully mapped by our local skippers." },
  { judul: "Different Yachts", teks: "Choose from sleek day cruisers, classic sailboats, and spacious luxury yachts suited for any group size." },
];

export const dataKapal = [
  { nama: "Aperahama Yacht", foto: base + "images/tripzap/goods-thumb1.png", harga: "$10 - $300", rating: "5.00", warna: "linear-gradient(160deg, #0b3a5b, #3b9bc0)" },
  { nama: "Pershing 2023 Yacht", foto: base + "images/tripzap/goods-thumb2.png", harga: "$10 - $300", rating: "5.00", warna: "linear-gradient(200deg, #1b3555, #e0b46a)" },
  { nama: "Parahita Yacht", foto: base + "images/tripzap/goods-thumb3.png", harga: "$10 - $300", rating: "5.00", warna: "linear-gradient(160deg, #124a6b, #6cc3dd)" },
];

export const dataTawaran = [
  { nama: "Yacht", ikon: "kapal" },
  { nama: "Yacht Charters", ikon: "bintangsalju" },
  { nama: "Management", ikon: "acak" },
];

export const dataTujuan = {
  t1: { nama: "Switzerland", foto: base + "images/tripzap/desti1-1.png", warna: "linear-gradient(160deg, #0d5c7a, #9bdcec)" },
  t2: { nama: "Thailand", foto: base + "images/tripzap/desti2.png", warna: "linear-gradient(160deg, #1b4d63, #8cc7b8)" },
  t3: { nama: "Singapore", foto: base + "images/tripzap/desti3.png", warna: "linear-gradient(200deg, #0b3a5b, #4fa3c7)" },
  t4: { nama: "United Kingdom", foto: base + "images/tripzap/desti4-1.png", warna: "linear-gradient(170deg, #0a6e72, #8be0c9)" },
  t5: { nama: "Dubai Desert", foto: base + "images/tripzap/desti5.png", warna: "linear-gradient(160deg, #123a56, #7ec5d6)" },
  t6: { nama: "Bangladesh", foto: base + "images/tripzap/desti6-2.png", warna: "linear-gradient(200deg, #14365c, #e88a6a)" },
  t7: { nama: "Middle East", foto: base + "images/tripzap/desti7.png", warna: "linear-gradient(200deg, #0b3a5b, #3b9bc0 70%, #e0b46a 130%)" },
};

export const dataAngka = [
  { nilai: "914K +", label: "Yachts to See" },
  { nilai: "124K +", label: "Charter Destination" },
  { nilai: "75K +", label: "Year in Business" },
  { nilai: "85K +", label: "Yachts Sold" },
];

export const dataFitur = [
  { ikon: "gear", judul: "Charter Guide", teks: "Clear pre-departure briefings covering sea routes, harbor rules, and packing essentials for a smooth trip." },
  { ikon: "tv", judul: "TV And Music", teks: "Every yacht features cabin entertainment screens and deck audio systems to set the mood while cruising." },
  { ikon: "grafik", judul: "Yacht Service", teks: "Routine hull checks, engine maintenance, and safety gear audits keep every vessel ready to sail." },
  { ikon: "wifi", judul: "Free Wifi", teks: "Stay connected along coastal waters with reliable onboard internet across our modern charter fleet." },
  { ikon: "acara", judul: "Event Planing", teks: "Custom deck setup, catering, and schedule coordination for private birthdays, dinners, and gatherings." },
  { ikon: "globe", judul: "Unbiased global", teks: "Handpicked yachts and trusted captains across international marinas with transparent charter pricing." },
];

const teksTesti = "Your appreciation means the world to us, and we're delighted that you enjoyed your charter";

export const dataTesti = [
  { nama: "Rakib Roni", foto: base + "images/tripzap/testi-thumb1.png", isi: teksTesti },
  { nama: "Lisa J. Franco", foto: base + "images/tripzap/xdg.png", isi: teksTesti },
  { nama: "Mydul Islam", foto: base + "images/tripzap/testi-thumb3.png", isi: teksTesti },
];

export const dataTim = [
  { nama: "James Estrada", jabatan: "Captain", foto: base + "images/tripzap/team-thumb1.png", warna: "linear-gradient(170deg, #cfe3ee, #7fb2cc)" },
  { nama: "Albert Keys", jabatan: "Second Captain", foto: base + "images/tripzap/team-thumb2.png", warna: "linear-gradient(170deg, #b9d6e3, #5f94b0)" },
  { nama: "Anthony Allen", jabatan: "Skipper", foto: base + "images/tripzap/team-thumb3.png", warna: "linear-gradient(170deg, #d8e6ec, #8fb4c4)" },
  { nama: "Micah Click", jabatan: "Skipper", foto: base + "images/tripzap/team-thumb4.png", warna: "linear-gradient(170deg, #c6dde8, #6fa3bd)" },
];

export const dataBerita = {
  utama: {
    kategori: "Boat Trip",
    judul: "Top Gorgeous Yachts In The History Of The Boat Sailing",
    foto: base + "images/tripzap/blog-thumb1-1.png",
    warna: "linear-gradient(170deg, #0b4f86, #1d7fc0 50%, #0a2540)",
  },
  kecil: [
    { kategori: "Uncategorized", judul: "Explorer yacht unveils exciting itinerary…", foto: base + "images/tripzap/Blog_2.jpg", warna: "linear-gradient(160deg, #6cc3dd, #e9c9a0)" },
    { kategori: "Uncategorized", judul: "Enjoy the view of the shore from a yacht…", foto: base + "images/tripzap/Blog_1.jpg", warna: "linear-gradient(160deg, #1d7fa8, #0a2540)" },
    { kategori: "Uncategorized", judul: "Bahamas announce new yacht charter tax…", foto: base + "images/tripzap/Blog_4.jpg", warna: "linear-gradient(200deg, #124a6b, #9bdcec)" },
    { kategori: "Uncategorized", judul: "Superyacht set to join the charter fleet…", foto: base + "images/tripzap/Blog_3.jpg", warna: "linear-gradient(160deg, #e0b46a, #1d7fa8)" },
  ],
};

export const dataGaleri = [
  { foto: base + "images/tripzap/Blog_3.jpg", warna: "linear-gradient(160deg, #1d7fa8, #0a2540)" },
  { foto: base + "images/tripzap/about-thumb.png", warna: "linear-gradient(160deg, #0b3a5b, #3b9bc0)" },
  { foto: base + "images/tripzap/Blog_2.jpg", warna: "linear-gradient(200deg, #6cc3dd, #124a6b)" },
  { foto: base + "images/tripzap/Blog_1.jpg", warna: "linear-gradient(160deg, #e0b46a, #1d7fa8)" },
];
