import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

// Page to add or edit a book based on route parameter
export default function AddEditBook() {
  const [form, setForm] = useState({ title: "", author: "", year: "" });
  const navigate = useNavigate();
  const { id } = useParams(); // Get ID from route if editing

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit (create or update book)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.author) return alert("Title and Author are required");

    if (id) {
      await API.put(`/${id}`, form);
    } else {
      await API.post("/", form);
    }

    navigate("/"); // Redirect to home
  };

  // Load book details if editing
  const loadBook = async () => {
    const res = await API.get(`/${id}`);
    setForm(res.data);
  };

  useEffect(() => {
    if (id) loadBook();
  }, [id]);

  return (
    <div>
      <h2>{id ? "✏️ Edit Book" : "➕ Add Book"}</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "300px" }}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
        <input name="author" value={form.author} onChange={handleChange} placeholder="Author" required />
        <input name="year" value={form.year} onChange={handleChange} placeholder="Year" type="number" />
        <button type="submit">{id ? "Update" : "Add"} Book</button>
      </form>
    </div>
  );
}
