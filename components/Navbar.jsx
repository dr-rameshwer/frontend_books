// src/components/Navbar.jsx
import { Link } from "react-router-dom";

// Reusable navigation component
export default function Navbar() {
  return (
    <nav style={{ marginBottom: "20px" }}>
      <Link to="/" style={{ marginRight: "10px" }}>
        📚 Home
      </Link>
      <Link to="/add">➕ Add Book</Link>
    </nav>
  );
}
