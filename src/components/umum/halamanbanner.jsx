function HalamanBanner({ judul, jalur }) {
  return (
    <section className="banner-halaman text-center">
      <div className="banner-halaman-overlay" />
      <div className="container position-relative banner-halaman-isi">
        {judul && <h1 className="judul-halaman">{judul}</h1>}
        {jalur && (
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb breadcrumb-tripzap justify-content-center mb-0">
              <li className="breadcrumb-item"><a href="#/">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">{jalur}</li>
            </ol>
          </nav>
        )}
      </div>
    </section>
  );
}

export default HalamanBanner;
