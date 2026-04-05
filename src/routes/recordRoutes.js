const express = require("express");

const {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
} = require("../controllers/recordController");
const { protect, allowRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(protect);

router.route("/").get(allowRoles("analyst", "admin"), getRecords).post(allowRoles("admin"), createRecord);
router
  .route("/:id")
  .get(allowRoles("analyst", "admin"), getRecordById)
  .patch(allowRoles("admin"), updateRecord)
  .delete(allowRoles("admin"), deleteRecord);

module.exports = router;
