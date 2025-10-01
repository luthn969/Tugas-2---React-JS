import React from 'react'

const Team = () => {
  return (
    <div>
      <section id="team" className="my-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="h4">Tim NF Academy</h2>
            <small className="text-muted">Profesional di balik kursus dan support</small>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card team-card h-100 text-center p-3">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2" className="rounded-circle mx-auto d-block mt-3" alt="Andi Pratama" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
                <div className="card-body">
                  <h5 className="card-title mb-1">Andi Pratama</h5>
                  <p className="text-muted small">Head of Curriculum</p>
                  <p className="card-text">Bertanggung jawab atas perancangan kurikulum dan pengembangan materi pembelajaran yang relevan dengan industri.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card team-card h-100 text-center p-3">
                <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" className="rounded-circle mx-auto d-block mt-3" alt="Siti Aminah" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
                <div className="card-body">
                  <h5 className="card-title mb-1">Siti Aminah</h5>
                  <p className="text-muted small">Lead Mentor — Frontend</p>
                  <p className="card-text">Mentor di bidang pengembangan web dan UI/UX. Sering mengadakan live coding dan review proyek.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card team-card h-100 text-center p-3">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" className="rounded-circle mx-auto d-block mt-3" alt="Budi Santoso" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
                <div className="card-body">
                  <h5 className="card-title mb-1">Budi Santoso</h5>
                  <p className="text-muted small">Support & Operations</p>
                  <p className="card-text">Menangani helpdesk, pendaftaran peserta, dan operasional platform sehingga pengalaman belajar tetap lancar.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
    </div>
  )
}

export default Team
