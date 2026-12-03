const base = import.meta.env.BASE_URL;

function Logo({ terang }) {
  const gambar = terang ? "images/tripzap/logo-tripzap-terang.png" : "images/tripzap/logo-tripzap.png";
  return (
    <a className="logo-brand" href="#/">
      <img src={base + gambar} alt="TripZap" width="120" height="52" />
    </a>
  );
}

export default Logo;
