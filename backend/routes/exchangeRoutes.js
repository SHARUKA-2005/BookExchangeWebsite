const express = require("express");
const router = express.Router();
const {
  createExchangeRequest,
  updateExchangeStatus,
  getMyRequests,
  getIncomingRequests,
} = require("../controllers/exchangeController");
const protect = require("../middleware/authMiddleware");

// Send exchange request
router.post("/:bookId", protect, createExchangeRequest);

// Accept / Reject
router.put("/:id", protect, updateExchangeStatus);

// Get my sent requests
router.get("/my", protect, getMyRequests);

// Get incoming requests (owner side)
router.get("/incoming", protect, getIncomingRequests);

module.exports = router;
