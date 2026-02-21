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
    <div className="min-h-screen px-6 py-10" style={{ background: "#280905" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>My Books</h2>
          <p className="text-sm mt-1" style={{ color: "#E6501B", fontFamily: "Georgia, serif" }}>Books you've listed for exchange</p>
          <div className="mt-4 h-px w-24" style={{ background: "linear-gradient(90deg, #E6501B, transparent)" }} />
        </div>

        {/* Book List */}
        <div className="space-y-4">
          {books.map((book) => (
            <div
              key={book._id}
              className="flex items-center gap-5 p-5 rounded-xl border transition-all duration-200 hover:border-red-500"
              style={{ background: "rgba(116,10,3,0.15)", borderColor: "#740A03" }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>{book.title}</p>
                <p className="text-xs mt-0.5" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>{book.author}</p>
              </div>
            </div>
          ))}
        </div>

        {books.length === 0 && (
          <div className="text-center py-24" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>
            You haven't listed any books yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBooks;