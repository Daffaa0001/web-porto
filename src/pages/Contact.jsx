import React from 'react';

const Contact = () => {
  return (
    <main>
      <section id="contact" className="page-section">
        <div className="container">
          <h2>Kontak</h2>
          <p style={{textAlign: 'center'}}>Mari terhubung! Anda dapat menghubungi saya melalui platform di bawah ini.</p>
          <div className="contact-links">
            <a href="mailto:daffa.adnaputra@email.com" className="contact-item">
                {/* Masukkan SVG di sini jika diperlukan, atau gunakan text saja dulu */}
                <span>daffa.adnaputra@email.com</span>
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

export default Contact;