const express = require("express");
const User = require("../models/User");

const {
  bootstrapAdmin,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} = require("../controllers/userController");
const { protect, allowRoles } = require("../middlewares/authMiddleware");
const appError = require("../utils/appError");
const { validateUserInput } = require("../utils/validators");

const router = express.Router();

router.post("/bootstrap-admin", bootstrapAdmin);

router.use(protect, allowRoles("admin"));

router
  .route("/")
  .post(async (req, res, next) => {
    try {
      const errors = validateUserInput(req.body);

      if (errors.length > 0) {
        return next(appError(errors.join(", "), 400));
      }

      const user = await User.create(req.body);

      res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user
      });
    } catch (error) {
      if (error.code === 11000) {
        return next(appError("Email already exists", 400));
      }

      next(error);
    }
  })
  .get(getUsers);
router.route("/:id").get(getUserById).patch(updateUser).delete(deleteUser);

module.exports = router;
