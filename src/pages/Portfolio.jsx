import React from 'react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  return (
    <main>
      <section id="portfolio" className="page-section">
        <div className="container">
          <h2>Portofolio</h2>
          <div className="portfolio-grid">
            <div className="project-item">
              <img src="/img/sepatu.jpg" alt="Proyek Aplikasi E-Commerce" />
              <h3>Aplikasi E-Commerce Sepatu</h3>
              <p>Merancang dan membangun sebuah website e-commerce yang responsif untuk pengalaman belanja yang mulus.</p>
              <Link to="/project1">Lihat Proyek</Link>
            </div>
            <div className="project-item">
              <img src="/img/blog.jpg" alt="Redesain UI/UX" />
              <h3>Redesain UI/UX Aplikasi Mobile</h3>
              <p>Merancang ulang antarmuka aplikasi mobile di Figma untuk meningkatkan retensi dan kepuasan pengguna.</p>
              <Link to="/project2">Lihat Proyek</Link>
            </div>
            <div className="project-item">
              <img src="/img/mobile.jpg" alt="Website Blog Pribadi" />
              <h3>Website Blog Pribadi & CMS</h3>
              <p>Mengembangkan blog pribadi dengan sistem manajemen konten (CMS) kustom untuk kemudahan publikasi.</p>
              <Link to="/project3">Lihat Proyek</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Portfolio;