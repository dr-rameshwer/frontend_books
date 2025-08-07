import axios from "axios";

// Axios instance with base URL from .env
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default API;
