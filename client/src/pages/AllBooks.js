import { useEffect, useState } from "react";
import API from "../services/api";

const AllBooks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const { data } = await API.get("/books");
    setBooks(data);
  };

  const sendRequest = async (bookId) => {
    try {
      await API.post(`/exchanges/${bookId}`);
      alert("Exchange request sent");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="container">
      <h2>All Books</h2>
      {books.map(book => (
        <div key={book._id} className="card">
          <h4>{book.title}</h4>
          <p>{book.author}</p>
          <button onClick={() => sendRequest(book._id)}>
            Request Exchange
          </button>
        </div>
      ))}
    </div>
  );
};

export default AllBooks;
