import React from 'react';

const Project1 = () => {
  return (
    <main>
      <section className="page-section project-detail">
        <div className="container">
          <h2>Aplikasi E-Commerce Sepatu</h2>
          <img src="/img/sepatu.jpg" alt="Gambar Proyek E-Commerce" className="project-detail-image" />
          <div className="project-detail-content">
            <h3>Tentang Proyek</h3>
            <p>Proyek ini bertujuan untuk menciptakan sebuah platform e-commerce yang modern dan fungsional, khusus untuk penjualan sepatu. Tantangan utamanya adalah membangun antarmuka yang menarik secara visual sekaligus memberikan pengalaman belanja
              yang mudah dan cepat bagi pengguna, mulai dari pemilihan produk hingga proses checkout.</p>
            <p>Fitur utama yang diimplementasikan meliputi galeri produk dengan filter, halaman detail produk, sistem keranjang belanja, dan formulir checkout yang aman. Seluruh website dirancang agar sepenuhnya responsif dan dapat diakses dengan
              baik di berbagai perangkat, baik desktop maupun mobile.</p>
            <h3>Teknologi yang Digunakan</h3>
            <ul className="tech-list">
              <li>HTML5</li>
              <li>CSS3 (Flexbox & Grid)</li>
              <li>JavaScript</li>
              <li>Desain Responsif</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};
export default Project1;