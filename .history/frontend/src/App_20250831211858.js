import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", status: "" });
  const [editId, setEditId] = useState(null);

  // Fetch Books
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/books");
    setBooks(res.data);
  };

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add Book
  const addBook = async () => {
    if (!form.title || !form.author || !form.status) return alert("Fill all fields");
    await axios.post("http://localhost:5000/books", form);
    setForm({ title: "", author: "", status: "" });
    fetchBooks();
  };

  // Update Book
  const updateBook = async () => {
    await axios.put(`http://localhost:5000/books/${editId}`, form);
    setForm({ title: "", author: "", status: "" });
    setEditId(null);
    fetchBooks();
  };

  // Delete Book
  const deleteBook = async (id) => {
    await axios.delete(`http://localhost:5000/books/${id}`);
    fetchBooks();
  };

  // Set Edit Mode
  const startEdit = (book) => {
    setForm({ title: book.title, author: book.author, status: book.status });
    setEditId(book._id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Book Tracker</h1>

      {/* Form */}
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
      />
      <input
        type="text"
        name="status"
        placeholder="Status (e.g., Read/Unread)"
        value={form.status}
        onChange={handleChange}
      />
      {editId ? (
        <button onClick={updateBook}>Update</button>
      ) : (
        <button onClick={addBook}>Add</button>
      )}

      <hr />

      {/* Books List */}
      <h2>Book List</h2>
      <ul>
        {books.map((book) => (
          <li key={book._id}>
            <strong>{book.title}</strong> by {book.author} ({book.status})
            <button onClick={() => startEdit(book)}>✏ Edit</button>
            <button onClick={() => deleteBook(book._id)}>❌ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
