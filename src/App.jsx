// src/App.jsx
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import AddEditBook from "./pages/AddEditBook";
import Home from "./pages/Home";
import Navbar from "../components/Navbar";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddEditBook />} />
          <Route path="/edit/:id" element={<AddEditBook />} />
        </Routes>
      </Router>
    </div>
  );
}
