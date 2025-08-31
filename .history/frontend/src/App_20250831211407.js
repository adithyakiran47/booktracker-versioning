import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", year: "", isbn: "" });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/books");
    setBooks(res.data);
  };

  const addBook = async () => {
    if (form.title && form.author) {
      await axios.post("http://localhost:5000/api/books", form);
      setForm({ title: "", author: "", year: "", isbn: "" });
      fetchBooks();
    }
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://localhost:5000/api/books/${id}`);
    fetchBooks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Book Tracker (MERN)</h1>
      <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      <input placeholder="Author" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
      <input placeholder="Year" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
      <input placeholder="ISBN" value={form.isbn} onChange={e => setForm({ ...form, isbn: e.target.value })} />
      <button onClick={addBook}>Add Book</button>

      <ul>
        {books.map(book => (
          <li key={book._id}>
            {book.title} by {book.author} ({book.year}) [ISBN: {book.isbn}]
            <button onClick={() => deleteBook(book._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
