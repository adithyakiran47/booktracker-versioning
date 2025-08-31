import React, { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("Not Started");

  // Add Book
  const addBook = () => {
    if (!title.trim() || !author.trim()) return;
    const newBook = {
      id: Date.now(),
      title,
      author,
      status,
    };
    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
    setStatus("Not Started");
  };

  // Delete Book
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Update Status for existing book
  const updateStatus = (id, newStatus) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, status: newStatus } : book
      )
    );
  };

  return (
    <div className="app-container">
      <h1>📚 Book Tracker</h1>

      {/* Input Section */}
      <div className="form-container">
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button onClick={addBook}>Add Book</button>
      </div>

      {/* Book List */}
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.id} className="book-item">
            <div>
              <strong>{book.title}</strong> by {book.author}
            </div>
            <div className="book-actions">
              <select
                value={book.status}
                onChange={(e) => updateStatus(book.id, e.target.value)}
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <button onClick={() => deleteBook(book.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
