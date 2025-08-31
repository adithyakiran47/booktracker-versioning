import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  // Fetch books on load
  useEffect(() => {
    axios.get("http://localhost:5000/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add new book
  const addBook = () => {
    axios.post("http://localhost:5000/books", {
      name,
      author,
      genre,
      rating,
      status: "Not Read"
    }).then(res => setBooks([...books, res.data]));

    setName("");
    setAuthor("");
    setGenre("");
    setRating("");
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
        placeholder="Book Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />
      <input
        placeholder="Genre"
        value={genre}
        onChange={e => setGenre(e.target.value)}
      />
      <input
        type="number"
        placeholder="Rating (1-5)"
        value={rating}
        onChange={e => setRating(e.target.value)}
      />
      <button onClick={addBook}>Add Book</button>

      <ul>
        {books.map(book => (
          <li key={book._id} style={{ margin: "10px 0", borderBottom: "1px solid gray" }}>
            <strong>{book.name}</strong> - {book.author} <br />
            Genre: {book.genre} | Rating: ⭐ {book.rating} <br />
            Status: <em>{book.status}</em> <br />
            <button onClick={() => toggleStatus(book._id, book.status)}>✅ Toggle Status</button>
            <button onClick={() => deleteBook(book._id)}>❌ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
//C:\Users\spart\Downloads\book-tracker-app\frontend>npm start