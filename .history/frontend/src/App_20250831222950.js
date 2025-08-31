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

  // Update Status
  const updateStatus = (id) => {
    setBooks(
      books.map((book) =>
        book.id === id
          ? {
              ...book,
              status:
                book.status === "Not Started"
                  ? "In Progress"
                  : book.status === "In Progress"
                  ? "Completed"
                  : "Not Started",
            }
          : book
      )
    );
  };

  // Delete Book
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <div className="app-container">
      <h1>📚 Book Tracker</h1>

      {/* Input Section */}
      <div>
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
        <button onClick={addBook}>Add Book</button>
      </div>

      {/* Book List */}
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <strong>{book.title}</strong> by {book.author} —{" "}
            <em>{book.status}</em>
            <div>
              <button onClick={() => updateStatus(book.id)}>Update Status</button>
              <button onClick={() => deleteBook(book.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
