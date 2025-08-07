import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

// Home page displays all books and provides delete/edit options
export default function Home() {
  const [books, setBooks] = useState([]);

  // Fetch all books from API
  const fetchBooks = async () => {
    const res = await API.get("/");
    setBooks(res.data);
  };

  // Delete a book and refresh list
  const deleteBook = async (id) => {
    await API.delete(`/${id}`);
    fetchBooks();
  };

  useEffect(() => {
    fetchBooks(); // Runs once on component mount
  }, []);

  return (
    <div>
      <h2>📚 Book List</h2>
      {books.map((book) => (
        <div key={book._id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
          <h3>{book.title}</h3>
          <p>Author: {book.author}</p>
          <p>Year: {book.year || "N/A"}</p>
          <Link to={`/edit/${book._id}`}>✏️ Edit</Link>{" "}
          <button onClick={() => deleteBook(book._id)}>🗑️ Delete</button>
        </div>
      ))}
    </div>
  );
}
