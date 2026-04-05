const mongoose = require("mongoose");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    const userId = req.header("x-user-id");

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please send x-user-id in request headers"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "x-user-id is not a valid user id"
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    if (user.status === "inactive") {
      return res.status(403).json({
        success: false,
        message: "This user is inactive"
      });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "User is not logged in"
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to do this action"
      });
    }

    next();
  };
};

module.exports = {
  protect,
  allowRoles
};
