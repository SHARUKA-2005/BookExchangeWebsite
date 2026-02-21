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
    <div className="min-h-screen px-6 py-10" style={{ background: "#280905" }}>
      {/* Page Header */}
      <div className="max-w-5xl mx-auto mb-10">
        <h2 className="text-4xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>All Books</h2>
        <p className="text-sm mt-1" style={{ color: "#E6501B", fontFamily: "Georgia, serif" }}>Browse and request books from the community</p>
        <div className="mt-4 h-px w-24" style={{ background: "linear-gradient(90deg, #E6501B, transparent)" }} />
      </div>

      {/* Book Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book._id}
            className="group flex flex-col justify-between p-6 rounded-xl border transition-all duration-200 hover:border-red-500 hover:shadow-xl"
            style={{ background: "rgba(116,10,3,0.15)", borderColor: "#740A03" }}
          >
            {/* Book Icon */}
            <div className="flex items-start gap-4 mb-5">
              <div className="flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-white leading-snug" style={{ fontFamily: "Georgia, serif" }}>{book.title}</h4>
                <p className="text-xs mt-1" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>{book.author}</p>
              </div>
            </div>

            <button
              onClick={() => sendRequest(book._id)}
              className="w-full py-2.5 rounded-lg font-semibold uppercase tracking-widest text-white text-xs transition-all duration-200 hover:opacity-90 active:scale-95 shadow"
              style={{ background: "linear-gradient(90deg, #C3110C, #E6501B)", fontFamily: "Georgia, serif" }}
            >
              Request Exchange
            </button>
          </div>
        ))}
      </div>

      {books.length === 0 && (
        <div className="max-w-5xl mx-auto text-center py-24" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>
          No books available yet.
        </div>
      )}
    </div>
  );
};

export default AllBooks;