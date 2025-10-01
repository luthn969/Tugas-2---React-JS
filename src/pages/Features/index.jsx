// src/pages/Features.jsx
import React from "react";

const features = [
  {
    id: 1,
    title: "📚 Manajemen Buku",
    desc: "Mengelola daftar buku dengan mudah, tambah, edit, hapus data."
  },
  {
    id: 2,
    title: "⚡ Navigasi Cepat",
    desc: "Pindah antar halaman tanpa reload menggunakan React Router."
  },
  {
    id: 3,
    title: "🎨 UI Modern",
    desc: "Desain aplikasi yang simpel, responsif, dan menarik."
  },
  {
    id: 4,
    title: "➕ Tambah Buku",
    desc: "Fitur menambahkan buku baru dengan hooks (useState)."
  }
];

const Features = () => {
  return (
    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fce4ec, #e3f2fd)"
      }}
    >
      <h1 style={{ textAlign: "center", color: "#d81b60" }}>✨ Fitur Unggulan</h1>
      <p style={{ textAlign: "center", color: "#555", marginBottom: "30px" }}>
        Aplikasi BookSales dilengkapi berbagai fitur bermanfaat untuk
        mempermudah pengguna:
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}
      >
        {features.map((f) => (
          <div
            key={f.id}
            style={{
              borderRadius: "15px",
              padding: "20px",
              background: "white",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              transition: "0.3s",
              textAlign: "center"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 10px 20px rgba(0,0,0,0.15)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 6px 15px rgba(0,0,0,0.1)";
            }}
          >
            <h3 style={{ color: "#1976d2" }}>{f.title}</h3>
            <p style={{ color: "#444" }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
