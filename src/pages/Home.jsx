// src/pages/Home.jsx
import React, { useState } from "react";
import booksData from "../Utils/books";
import "../App.css"; // import css global

const Home = () => {
  const [books, setBooks] = useState(booksData);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    year: "",
    description: "",
    image: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };

  const handleAddBook = () => {
    if (newBook.title && newBook.author) {
      const newBookData = {
        id: books.length + 1,
        ...newBook,
        image: newBook.image || "https://placehold.co/200x300?text=New+Book"
      };
      setBooks([...books, newBookData]);
      setNewBook({ title: "", author: "", year: "", description: "", image: "" });
    } else {
      alert("Judul dan penulis wajib diisi!");
    }
  };

  return (
    <div className="content">
      <h1 style={{ color: "#0066ff" }}>📚 Selamat Datang di BookSales</h1>
      <p>Kelola dan tambah koleksi buku favoritmu di sini.</p>

      {/* Form Tambah Buku */}
      <div style={{ marginBottom: "30px", background: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 3px 8px rgba(0,0,0,0.05)" }}>
        <h6 style={{ color: "#28a745" }}>➕ Tambah Buku Baru</h6>
        <input type="text" name="title" placeholder="Judul Buku" value={newBook.title} onChange={handleChange} />
        <input type="text" name="author" placeholder="Penulis" value={newBook.author} onChange={handleChange} />
        <input type="number" name="year" placeholder="Tahun" value={newBook.year} onChange={handleChange} />
        <input type="text" name="description" placeholder="Deskripsi" value={newBook.description} onChange={handleChange} />
        <input type="text" name="image" placeholder="URL Gambar (opsional)" value={newBook.image} onChange={handleChange} />
        <br />
        <button onClick={handleAddBook}>Tambah Buku</button>
      </div>

      {/* Daftar Buku */}
      <h2 style={{ color: "#333" }}>📖 Daftar Buku</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <img src={book.image} alt={book.title} style={{ width: "100%", borderRadius: "8px" }} />
            <h3 style={{ color: "#0066ff" }}>{book.title}</h3>
            <p><b>✍ Penulis:</b> {book.author}</p>
            <p><b>📅 Tahun:</b> {book.year}</p>
            <p>{book.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
