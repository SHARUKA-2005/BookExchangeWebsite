import { useEffect, useState } from "react";
import API from "../services/api";

const MyBooks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      const { data } = await API.get("/books/my");
      setBooks(data);
    };
    fetchBooks();
  }, []);

  return (
    <div>
      <h2>My Books</h2>
      {books.map(book => (
        <div key={book._id}>
          {book.title} - {book.author}
        </div>
      ))}
    </div>
  );
};

export default MyBooks;
