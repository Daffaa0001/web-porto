import React from 'react';

const Project2 = () => {
  return (
    <main>
      <section className="page-section project-detail">
        <div className="container">
          <h2>Redesain UI/UX Aplikasi Mobile</h2>
          <img src="/img/mobile.jpg" alt="Gambar Proyek Redesain Aplikasi" className="project-detail-image" />
          <div className="project-detail-content">
            <h3>Tentang Proyek</h3>
            <p>Tujuan utama dari proyek ini adalah untuk meningkatkan pengalaman pengguna (UX) dan menyegarkan tampilan antarmuka (UI) dari aplikasi mobile XYZ yang sudah ada. Berdasarkan feedback pengguna dan analisis data, ditemukan beberapa masalah
              terkait navigasi yang membingungkan dan tampilan yang kurang menarik.</p>
            <p>Proses redesain dimulai dengan riset pengguna mendalam, diikuti dengan pembuatan wireframe dan mockup di Figma. Hasil akhirnya adalah sebuah prototipe interaktif beresolusi tinggi yang tidak hanya memperbaiki masalah alur pengguna,
              tetapi juga memberikan identitas visual yang baru dan modern. Implementasi desain baru ini terbukti berhasil meningkatkan retensi dan kepuasan pengguna.</p>
            <h3>Teknologi & Metode yang Digunakan</h3>
            <ul className="tech-list">
              <li>Figma</li>
              <li>Riset Pengguna (User Research)</li>
              <li>Wireframing & Prototyping</li>
              <li>Desain Sistem (Design System)</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};
export default Project2;