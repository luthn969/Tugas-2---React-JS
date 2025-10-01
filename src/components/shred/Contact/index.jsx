import React from 'react'

const Contact = () => {
  return (
    <div>
       <section id="contact" className="my-5">
          <div className="row">
            <div className="col-lg-6 mb-4">
              <div className="contact-card">
                <h3 className="h5">Hubungi Kami</h3>
                <p className="text-muted">Butuh bantuan pendaftaran, akses materi, atau laporan teknis? Isi form di samping atau hubungi kami langsung.</p>
                <ul className="list-unstyled mb-0">
                  <li>
                    <strong>WhatsApp:</strong> <a href="https://wa.me/6282213912625">+62 822-1391-2625</a>
                  </li>
                  <li>
                    <strong>Email:</strong> <a href="mailto:support@nfacademy.id">support@nfacademy.id</a>
                  </li>
                  <li>
                    <strong>Alamat:</strong> Jl. Contoh No.1, Jakarta
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="contact-card">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Nama</label>
                    <input type="text" className="form-control" placeholder="Nama lengkap" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="nama@domain.com" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Pesan</label>
                    <textarea className="form-control" rows="5" placeholder="Tulis pesan Anda di sini..."></textarea>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="submit" className="btn btn-primary">
                      Kirim Pesan
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
    </div>
  )
}

export default Contact
