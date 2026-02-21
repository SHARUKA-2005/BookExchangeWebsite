const Exchange = require("../models/Exchange");
const Book = require("../models/Book");


// @desc    Send exchange request
// @route   POST /api/exchanges/:bookId
// @access  Private
const createExchangeRequest = async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // ❌ Cannot request your own book
    if (book.owner.toString() === req.user.id) {
      return res.status(400).json({ message: "You cannot request your own book" });
    }

    // ❌ Prevent duplicate request
    const existingRequest = await Exchange.findOne({
      book: book._id,
      requester: req.user.id,
    });

    if (existingRequest) {
      return res.status(400).json({ message: "Exchange request already sent" });
    }

    const exchange = await Exchange.create({
      book: book._id,
      requester: req.user.id,
      owner: book.owner,
    });

    res.status(201).json(exchange);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update exchange status (accept/reject)
// @route   PUT /api/exchanges/:id
// @access  Private (Owner only)
const updateExchangeStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const exchange = await Exchange.findById(req.params.id);

    if (!exchange) {
      return res.status(404).json({ message: "Exchange not found" });
    }

    // 🔥 Only book owner can accept/reject
    if (exchange.owner.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    exchange.status = status;
    await exchange.save();

    res.json(exchange);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
// @desc    Get my sent exchange requests
// @route   GET /api/exchanges/my
// @access  Private
const getMyRequests = async (req, res) => {
  try {
    const requests = await Exchange.find({ requester: req.user.id })
      .populate("book", "title author")
      .populate("owner", "name email");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// @desc    Get incoming exchange requests (books I own)
// @route   GET /api/exchanges/incoming
// @access  Private
const getIncomingRequests = async (req, res) => {
  try {
    const requests = await Exchange.find({ owner: req.user.id })
      .populate("book", "title author")
      .populate("requester", "name email");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  createExchangeRequest,
  updateExchangeStatus,
  getMyRequests,
  getIncomingRequests,
  
};
