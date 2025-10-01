// src/pages/Team.jsx
import React from "react";

const teamMembers = [
  {
    id: 1,
    name: "Andi Prasetyo",
    role: "Frontend Developer",
    img: "https://placehold.co/150x150?text=Andi"
  },
  {
    id: 2,
    name: "Dina Sari",
    role: "Backend Developer",
    img: "https://placehold.co/150x150?text=Dina"
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "UI/UX Designer",
    img: "https://placehold.co/150x150?text=Budi"
  },
  {
    id: 4,
    name: "Citra Dewi",
    role: "Project Manager",
    img: "https://placehold.co/150x150?text=Citra"
  }
];

const Team = () => {
  return (
    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e1f5fe, #f3e5f5)"
      }}
    >
      <h1 style={{ textAlign: "center", color: "#6a1b9a" }}>👨‍💻 Meet Our Team</h1>
      <p style={{ textAlign: "center", color: "#555", marginBottom: "30px" }}>
        Tim hebat di balik aplikasi <b>BookSales</b>.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "25px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}
      >
        {teamMembers.map((member) => (
          <div
            key={member.id}
            style={{
              borderRadius: "15px",
              padding: "20px",
              background: "white",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              textAlign: "center",
              transition: "0.3s"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 12px 20px rgba(0,0,0,0.2)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 6px 15px rgba(0,0,0,0.1)";
            }}
          >
            <img
              src={member.img}
              alt={member.name}
              style={{
                borderRadius: "50%",
                marginBottom: "15px",
                width: "120px",
                height: "120px",
                objectFit: "cover",
                border: "4px solid #6a1b9a"
              }}
            />
            <h3 style={{ color: "#1976d2", margin: "10px 0 5px" }}>
              {member.name}
            </h3>
            <p style={{ color: "#444", fontStyle: "italic" }}>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
