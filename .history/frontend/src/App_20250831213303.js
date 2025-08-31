import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [notes, setNotes] = useState("");

  // Fetch books on load
  useEffect(() => {
    axios.get("http://localhost:5000/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add new book
  const addBook = () => {
    axios.post("http://localhost:5000/books", {
      title,
      author,
      notes,
      status: "Not Read"
    }).then(res => setBooks([...books, res.data]));

    setTitle("");
    setAuthor("");
    setNotes("");
  };

  // Delete book
  const deleteBook = (id) => {
    axios.delete(`http://localhost:5000/books/${id}`)
      .then(() => setBooks(books.filter(b => b._id !== id)));
  };

  // Toggle status
  const toggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === "Read" ? "Not Read" : "Read";
    axios.put(`http://localhost:5000/books/${id}`, { status: newStatus })
      .then(res => {
        setBooks(books.map(b => (b._id === id ? res.data : b)));
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Book Tracker</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        placeholder="Author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />
      <input
        placeholder="Notes"
        value={notes}
        onChange={e => setNotes(e.target.value)}
      />
      <button onClick={addBook}>Add Book</button>

      <ul>
        {books.map(book => (
          <li key={book._id} style={{ margin: "10px 0" }}>
            <strong>{book.title}</strong> - {book.author} <br />
            Status: <em>{book.status}</em> <br />
            Notes: {book.notes || "—"} <br />
            Added: {new Date(book.dateAdded).toLocaleDateString()} <br />
            <button onClick={() => toggleStatus(book._id, book.status)}>
              ✅ Toggle Status
            </button>
            <button onClick={() => deleteBook(book._id)}>❌ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
