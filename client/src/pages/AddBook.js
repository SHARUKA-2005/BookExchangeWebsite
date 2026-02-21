import { useState } from "react";
import API from "../services/api";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await API.post("/books", { title, author });
      alert("Book added");
    } catch {
      alert("Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#280905" }}>
      <div className="w-full max-w-lg px-8 py-12 rounded-2xl shadow-2xl border" style={{ background: "rgba(40,9,5,0.9)", borderColor: "#740A03" }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>Add a Book</h2>
            <p className="text-xs" style={{ color: "#E6501B", fontFamily: "Georgia, serif" }}>List your book for exchange</p>
          </div>
        </div>

        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#E6501B" }}>Book Title</label>
            <input
              placeholder="e.g. The Great Gatsby"
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-lg text-white placeholder-red-900 outline-none border focus:border-red-500 transition-colors"
              style={{ background: "rgba(116,10,3,0.25)", borderColor: "#740A03", fontFamily: "Georgia, serif" }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#E6501B" }}>Author</label>
            <input
              placeholder="e.g. F. Scott Fitzgerald"
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-3 rounded-lg text-white placeholder-red-900 outline-none border focus:border-red-500 transition-colors"
              style={{ background: "rgba(116,10,3,0.25)", borderColor: "#740A03", fontFamily: "Georgia, serif" }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg font-bold uppercase tracking-widest text-white transition-all duration-200 hover:opacity-90 active:scale-95 shadow-lg"
            style={{ background: "linear-gradient(90deg, #C3110C, #E6501B)", fontFamily: "Georgia, serif", letterSpacing: "0.12em" }}
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;