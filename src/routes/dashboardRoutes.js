const express = require("express");

const {
  getDashboardSummary,
  getMonthlyTrends
} = require("../controllers/dashboardController");
const { protect, allowRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(protect, allowRoles("viewer", "analyst", "admin"));

router.get("/summary", getDashboardSummary);
router.get("/trends/monthly", getMonthlyTrends);

module.exports = router;
