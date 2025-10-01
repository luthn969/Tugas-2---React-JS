import { useState } from "react";
import booksData from "../Utils/books";

function Book() {
  const [books, setBooks] = useState(booksData);

  const addBook = () => {
    const newBook = {
      id: books.length + 1,
      title: "Buku Tambahan",
      author: "Anonim",
      year: 2025,
      description: "Buku tambahan dari button.",
      image: "https://via.placeholder.com/300/000000/FFFFFF?text=New+Book"
    };
    setBooks([...books, newBook]);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">📖 Daftar Buku</h2>
        <button
          onClick={addBook}
          className="px-5 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg shadow-md transition"
        >
          + Tambah Buku
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white border rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col"
          >
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-lg font-bold mb-1">{book.title}</h3>
            <p className="text-sm text-gray-600 mb-2">
              By {book.author} ({book.year})
            </p>
            <p className="text-sm flex-grow">{book.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Book;
