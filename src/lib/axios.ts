import axios from "axios";

const api = axios.create({
  baseURL: "https://tasty.p.rapidapi.com",
  headers: {
    "X-RapidAPI-Host": "tasty.p.rapidapi.com",
    "x-rapidapi-key": import.meta.env.VITE_API_KEY,
  },
});

export default api;
