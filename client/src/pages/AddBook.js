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
    <div>
      <h2>Add Book</h2>
      <form onSubmit={submitHandler}>
        <input placeholder="Title" onChange={(e)=>setTitle(e.target.value)} />
        <input placeholder="Author" onChange={(e)=>setAuthor(e.target.value)} />
        <button>Add</button>
      </form>
    </div>
  );
};

export default AddBook;
