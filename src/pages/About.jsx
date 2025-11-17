import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <main>
      <section id="about" className="page-section">
        <div className="container">
          <h2>Tentang Saya</h2>
          <div className="about-content" style={{maxWidth: '800px', margin: 'auto', textAlign: 'left', lineHeight: '1.8'}}>
            <p>
              Halo! Saya <strong>Muhammad Daffa Adnaputra</strong>, seorang pengembang web dan desainer UI/UX yang berbasis di Surabaya. Bagi saya, baris kode dan elemen desain bukan sekadar pekerjaan teknis; itu adalah seni untuk menciptakan
              jembatan antara manusia dan teknologi. Saya memiliki hasrat mendalam untuk memecahkan masalah kompleks dan mengubahnya menjadi solusi digital yang elegan, fungsional, dan ramah pengguna.
            </p>
            <h3 style={{color: 'var(--dark-blue)', marginTop: '40px'}}>Filosofi Kerja Saya</h3>
            <p>
              Saya percaya bahwa produk digital terbaik lahir dari perpaduan antara empati terhadap pengguna dan pemahaman teknis yang solid. Dalam setiap proyek, saya selalu memulai dengan pertanyaan "mengapa"—mengapa pengguna membutuhkan ini, dan bagaimana kita bisa
              membuat hidup mereka lebih mudah? Pendekatan ini memungkinkan saya untuk merancang dan membangun produk yang tidak hanya terlihat bagus, tetapi juga memberikan nilai nyata.
            </p>
            <h3 style={{color: 'var(--dark-blue)', marginTop: '40px'}}>Di Luar Pekerjaan</h3>
            <p>
              Ketika saya tidak sedang berkutat dengan kode atau mendesain di Figma, saya senang menjelajahi kedai kopi lokal untuk mencari inspirasi, membaca buku tentang psikologi desain, atau mengikuti perkembangan tren teknologi terbaru. Saya percaya bahwa belajar
              hal-hal baru di luar bidang utama saya membantu saya membawa perspektif yang segar ke dalam pekerjaan saya.
            </p>
            <p style={{marginTop: '40px', textAlign: 'center'}}>
              Saya selalu terbuka untuk diskusi mengenai proyek yang menarik atau sekadar bertukar pikiran. Jangan ragu untuk melihat <Link to="/portofolio">portofolio saya</Link> atau langsung <Link to="/kontak">menghubungi saya</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;