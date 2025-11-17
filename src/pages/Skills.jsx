import React from 'react';

const Skills = () => {
  return (
    <main>
      <section id="skills" className="page-section">
        <div className="container">
          <h2>Keahlian Saya</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Pengembangan Front-End</h3>
              <ul>
                <li>HTML5</li>
                <li>CSS3 (Flexbox & Grid)</li>
                <li>JavaScript (ES6+)</li>
                <li>React.js (Dasar)</li>
                <li>Desain Responsif</li>
                <li>Optimasi Performa</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Desain UI/UX</h3>
              <ul>
                <li>Figma</li>
                <li>Adobe XD</li>
                <li>Wireframing</li>
                <li>Prototyping Interaktif</li>
                <li>Riset Pengguna</li>
                <li>Desain Sistem</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Tools & Lainnya</h3>
              <ul>
                <li>Git & GitHub</li>
                <li>Bootstrap</li>
                <li>Tailwind CSS</li>
                <li>SASS/SCSS</li>
                <li>NPM / Yarn</li>
                <li>Prinsip Agile/Scrum</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Skills;