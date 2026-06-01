const express = require("express");
const controller = require("../controllers/reportController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.get("/dashboard", controller.getDashboardSummary);
router.get("/daily-income", controller.getDailyIncomeReport);
router.get("/receipt/:recordId", controller.getReceipt);

module.exports = router;
