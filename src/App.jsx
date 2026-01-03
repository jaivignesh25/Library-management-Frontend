import { useEffect, useState } from "react";
import {
  getAllBooks,
  createBook,
  deleteBook,
  updateBook
} from "./services/bookService";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
    availableCopies: ""
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await getAllBooks();
    setBooks(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createBook({
      ...form,
      publishedYear: Number(form.publishedYear),
      availableCopies: Number(form.availableCopies)
    });

    setForm({
      title: "",
      author: "",
      category: "",
      publishedYear: "",
      availableCopies: ""
    });

    fetchBooks();
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    fetchBooks();
  };

  const handleIncrease = async (book) => {
    await updateBook(book._id, {
      availableCopies: book.availableCopies + 1
    });
    fetchBooks();
  };

  const handleDecrease = async (book) => {
    if (book.availableCopies === 0) return;

    await updateBook(book._id, {
      availableCopies: book.availableCopies - 1
    });
    fetchBooks();
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4 fw-bold">📚 Library Book Management</h1>

      {/* ADD BOOK */}
      <h4 className="mb-3">Add Book</h4>
      <form className="row g-2 mb-4" onSubmit={handleSubmit}>
        <div className="col-md-2">
          <input className="form-control" name="title" placeholder="Title" onChange={handleChange} />
        </div>
        <div className="col-md-2">
          <input className="form-control" name="author" placeholder="Author" onChange={handleChange} />
        </div>
        <div className="col-md-2">
          <input className="form-control" name="category" placeholder="Category" onChange={handleChange} />
        </div>
        <div className="col-md-2">
          <input className="form-control" name="publishedYear" placeholder="Year" onChange={handleChange} />
        </div>
        <div className="col-md-2">
          <input className="form-control" name="availableCopies" placeholder="Copies" onChange={handleChange} />
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-primary">Add Book</button>
        </div>
      </form>

      {/* SEARCH & FILTER */}
      <h4 className="mb-3">Search & Filter</h4>
      <div className="row mb-4">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search by title or author"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          />
        </div>
      </div>

      {/* BOOK LIST */}
      <h4 className="mb-3">All Books</h4>
      <div className="row">
        {books
          .filter(
            (book) =>
              book.title.toLowerCase().includes(search.toLowerCase()) ||
              book.author.toLowerCase().includes(search.toLowerCase())
          )
          .filter((book) =>
            categoryFilter
              ? book.category.toLowerCase().includes(categoryFilter.toLowerCase())
              : true
          )
          .map((book) => (
            <div className="col-md-6 mb-3" key={book._id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{book.title}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">
                    {book.author}
                  </h6>
                  <p className="card-text">
                    Category: {book.category} <br />
                    Copies: {book.availableCopies}
                  </p>

                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => handleIncrease(book)}
                  >
                    +
                  </button>

                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleDecrease(book)}
                  >
                    -
                  </button>

                  {book.availableCopies === 0 && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(book._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* FOOTER */}
      <footer className="text-center mt-5 mb-3 text-muted">
        <hr />
        <p className="mb-1 fw-semibold">
          Designed & Developed by <strong>Jaivignesh M</strong>
        </p>
        <p className="small mb-0">
          © 2026 Library Book Management System
        </p>
      </footer>
    </div>
  );
}

export default App;
