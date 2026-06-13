const express = require("express");
const router = express.Router();
const InventoryController = require("../controllers/InventoryController");
const { verifyToken } = require("../middleware/authMiddleware");

// Route: GET /inventory - Protected by token validation
router.get("/inventory", verifyToken, InventoryController.getInventoryOverview);

module.exports = router;
