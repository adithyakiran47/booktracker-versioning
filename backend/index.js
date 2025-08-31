import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/booktracker", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Schema
const bookSchema = new mongoose.Schema({
  name: String,
  author: String,
  genre: String,
  rating: Number,
  status: { type: String, default: "Not Read" },
  dateAdded: { type: Date, default: Date.now },
});

const Book = mongoose.model("Book", bookSchema);

// Routes
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.post("/books", async (req, res) => {
  const newBook = new Book(req.body);
  await newBook.save();
  res.json(newBook);
});

app.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

app.put("/books/:id", async (req, res) => {
  const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedBook);
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));


//C:\Users\spart\Downloads\book-tracker-app>cd backend

//C:\Users\spart\Downloads\book-tracker-app\backend>npm run dev