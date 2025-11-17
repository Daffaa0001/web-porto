import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main>
      <section id="hero">
        <div className="container">
          {/* Pastikan gambar ada di folder public/img */}
          <img src="/img/profil.jpg" alt="Foto Profil" className="profile-img" />
          <h2>Halo, saya Muhammad Daffa Adnaputra 👋</h2>
          <p>Seorang pengembang Website Developer dan UI & UX yang bersemangat dalam membangun solusi inovatif.</p>
        </div>
      </section>
      <section id="about" className="page-section">
        <div className="container">
          <h2>Tentang Saya</h2>
          <p>Saya adalah seorang Web Developer dan Desainer UI/UX dengan hasrat untuk menciptakan pengalaman digital yang intuitif dan menarik. Dengan latar belakang yang kuat dalam teknologi front-end dan prinsip desain yang berpusat pada pengguna,
            saya berfokus pada pengembangan solusi web yang tidak hanya fungsional tetapi juga indah secara estetika.</p>
        </div>
      </section>
      <section id="skills" className="page-section">
        <div className="container">
          <h2>Keahlian</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Pengembangan Front-End</h3>
              <ul>
                <li>HTML5 & CSS3</li>
                <li>JavaScript (ES6+)</li>
                <li>React.js (Dasar)</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Desain UI/UX</h3>
              <ul>
                <li>Figma</li>
                <li>Wireframing</li>
                <li>Riset Pengguna</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Tools & Lainnya</h3>
              <ul>
                <li>Git & GitHub</li>
                <li>Bootstrap</li>
                <li>Prinsip Agile</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="portfolio" className="page-section">
        <div className="container">
          <h2>Portofolio</h2>
          <div className="portfolio-grid">
            <div className="project-item">
              <img src="/img/sepatu.jpg" alt="Proyek Aplikasi E-Commerce" />
              <h3>Aplikasi E-Commerce Sepatu</h3>
              <p>Merancang website e-commerce yang responsif untuk pengalaman belanja yang mulus.</p>
              <Link to="/project1">Lihat Proyek</Link>
            </div>
            <div className="project-item">
              <img src="/img/mobile.jpg" alt="Proyek Redesain Aplikasi Mobile" />
              <h3>Redesain UI/UX Aplikasi Mobile</h3>
              <p>Merancang ulang antarmuka aplikasi mobile di Figma untuk meningkatkan retensi pengguna.</p>
              <Link to="/project2">Lihat Proyek</Link>
            </div>
            <div className="project-item">
              <img src="/img/blog.jpg" alt="Proyek Website Blog Pribadi" />
              <h3>Website Blog Pribadi & CMS</h3>
              <p>Mengembangkan blog pribadi dengan sistem manajemen konten (CMS) kustom.</p>
              <Link to="/project3">Lihat Proyek</Link>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="page-section">
        <div className="container">
          <h2>Kontak</h2>
          <p style={{textAlign: 'center'}}>Mari terhubung! Anda dapat menghubungi saya melalui platform di bawah ini.</p>
          <div className="contact-links">
            <a href="mailto:daffa.adnaputra@email.com" className="contact-item">
                {/* SVG Icons disederhanakan, pastikan CSS Anda menanganinya */}
               <span>Email Me</span>
            </a>
            <a href="https://www.linkedin.com/in/muhammad-daffa-adnaputra-b659a4310/" target="_blank" rel="noreferrer" className="contact-item">
               <span>LinkedIn</span>
            </a>
            <a href="https://github.com/Daffaa0001" target="_blank" rel="noreferrer" className="contact-item">
               <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;