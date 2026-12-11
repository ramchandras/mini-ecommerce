
const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getRecentOrders,
} = require("../controllers/admin.controller");

const {
  protect,
  adminOnly,
} = require("../middleware/auth.middleware");

// All admin routes require authentication and admin role
router.use(protect, adminOnly);

router.get("/dashboard", getDashboardStats);
router.get("/recent-orders", getRecentOrders);

module.exports = router;
