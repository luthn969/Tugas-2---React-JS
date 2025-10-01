import React from 'react'

const Navbar = () => {
  return (
    <div>
         <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            NF Academy
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#team">
                  Team
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <section id="home" className="my-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="hero">
                <h1 className="display-6 fw-bold">Belajar Keterampilan Digital Bersama NF Academy</h1>
                <p className="lead">Kursus praktis, mentor berpengalaman, dan materi yang selalu diperbarui — dirancang untuk membantu Anda siap kerja di industri digital.</p>
                <ul>
                  <li>Akses materi interaktif dan tugas praktik</li>
                  <li>Evaluasi otomatis & sertifikat</li>
                  <li>Forum diskusi & bimbingan mentor</li>
                </ul>
                <a href="#team" className="btn btn-primary mt-3">
                  Kenali Tim Kami
                </a>
                <a href="#contact" className="btn btn-outline-primary mt-3 ms-2">
                  Hubungi Support
                </a>
              </div>
            </div>
            <div className="col-lg-6 text-center mt-4 mt-lg-0">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=900&auto=format&fit=crop" alt="Belajar online" className="img-fluid rounded-3 shadow-sm" />
            </div>
          </div>
        </section>
      
    </div>
  )
}

export default Navbar
