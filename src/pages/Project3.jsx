import React from 'react';

const Project3 = () => {
  return (
    <main>
      <section className="page-section project-detail">
        <div className="container">
          <h2>Website Blog Pribadi & CMS</h2>
          {/* Catatan: Gunakan gambar yang sesuai, di file html anda menggunakan mobile.jpg disini */}
          <img src="/img/mobile.jpg" alt="Gambar Proyek Website Blog" className="project-detail-image" />
          <div className="project-detail-content">
            <h3>Tentang Proyek</h3>
            <p>Proyek ini adalah pengembangan sebuah website blog pribadi yang modern dengan fokus pada kecepatan, estetika, dan kemudahan pengelolaan konten. Website ini dibangun dengan tema kustom yang dirancang untuk memberikan pengalaman membaca
              yang nyaman dan bersih.</p>
            <p>Di belakang layar, website ini terintegrasi dengan sebuah Content Management System (CMS) kustom yang memungkinkan pemilik untuk dengan mudah menambah, mengubah, dan menghapus artikel tanpa perlu menyentuh kode. Ini memberikan fleksibilitas
              penuh dalam manajemen konten.</p>
            <h3>Teknologi yang Digunakan</h3>
            <ul className="tech-list">
              <li>Next.js</li>
              <li>Headless CMS (Strapi)</li>
              <li>GraphQL</li>
              <li>Vercel</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};
export default Project3;