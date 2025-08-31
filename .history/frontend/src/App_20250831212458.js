import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  const addBook = () => {
    axios.post("http://localhost:5000/books", {
      title,
      author,
      status: "Not Read"
    }).then(res => setBooks([...books, res.data]));
  };

  const deleteBook = (id) => {
    axios.delete(`http://localhost:5000/books/${id}`)
      .then(() => setBooks(books.filter(b => b._id !== id)));
  };

  return (
    <div>
      <h1>📚 Book Tracker</h1>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <input placeholder="Author" onChange={e => setAuthor(e.target.value)} />
      <button onClick={addBook}>Add Book</button>

      <ul>
        {books.map(book => (
          <li key={book._id}>
            {book.title} - {book.author}
            <button onClick={() => deleteBook(book._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
