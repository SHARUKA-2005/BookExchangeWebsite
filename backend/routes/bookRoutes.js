const express = require("express");
const router = express.Router();

const {
  createBook,
  getAllBooks,
  getMyBooks,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

const protect = require("../middleware/authMiddleware");

router.get("/my", protect, getMyBooks);

router
  .route("/")
  .post(protect, createBook)
  .get(getAllBooks);


// /api/books
router
  .route("/")
  .get(getAllBooks)         // public
  .post(protect, createBook) // private

router
  .route("/:id")
  .put(protect, updateBook)  // private
  .delete(protect, deleteBook); // private

module.exports = router;
