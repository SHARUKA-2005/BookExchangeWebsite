const Book = require("../models/Book");


// @desc    Add new book
// @route   POST /api/books
// @access  Private
const createBook = async (req, res) => {
  try {
    const { title, author, description, condition } = req.body;

    const book = await Book.create({
      title,
      author,
      description,
      condition,
      owner: req.user.id, // comes from JWT middleware
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get all books
// @route   GET /api/books
// @access  Public
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("owner", "name email");
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get logged-in user's books
// @route   GET /api/books/my
// @access  Private
const getMyBooks = async (req, res) => {
  try {
    const books = await Book.find({ owner: req.user.id });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private
const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // 🔥 Ownership Check
    if (book.owner.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedBook);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // 🔥 Ownership check
    if (book.owner.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await book.deleteOne();

    res.json({ message: "Book removed successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};





module.exports = {
  createBook,
  getAllBooks,
  getMyBooks,
  updateBook,
  deleteBook,
};
