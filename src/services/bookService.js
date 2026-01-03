import axios from "axios";

const API_URL = "http://localhost:5000/api/books";

export const getAllBooks = () => axios.get(API_URL);

export const createBook = (book) => axios.post(API_URL, book);

export const deleteBook = (id) =>
  axios.delete(`${API_URL}/${id}`);

export const updateBook = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);
