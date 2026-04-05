const User = require("../models/User");
const appError = require("../utils/appError");
const { validateUserInput } = require("../utils/validators");

// This API is used only one time in the beginning.
// It creates the first admin so that admin can manage the full system.
const bootstrapAdmin = async (req, res, next) => {
  try {
    const existingAdmin = await User.findOne({ role: "admin" });

    if (existingAdmin) {
      return next(appError("Admin already exists. Use admin APIs to manage more users.", 400));
    }

    const errors = validateUserInput({
      ...req.body,
      role: "admin"
    });

    if (errors.length > 0) {
      return next(appError(errors.join(", "), 400));
    }

    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      role: "admin",
      status: "active"
    });

    res.status(201).json({
      success: true,
      message: "First admin created successfully",
      data: user
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(appError("Email already exists", 400));
    }

    next(error);
  }
};

// Admin uses this API to create viewer, analyst, or another admin user.
const createUser = async (req, res, next) => {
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
};

// Admin uses this API to see all users in the system.
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

// Admin uses this API to see a single user by id.
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(appError("User not found", 404));
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// Admin uses this API to change user details like role or status.
const updateUser = async (req, res, next) => {
  try {
    const errors = validateUserInput(req.body, true);

    if (errors.length > 0) {
      return next(appError(errors.join(", "), 400));
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return next(appError("User not found", 404));
    }

    if (req.user._id.toString() === user._id.toString() && req.body.status === "inactive") {
      return next(appError("Admin cannot make their own account inactive", 400));
    }

    Object.assign(user, req.body);
    await user.save();

    res.json({
      success: true,
      message: "User updated successfully",
      data: user
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(appError("Email already exists", 400));
    }

    next(error);
  }
};

// Admin uses this API to remove a user from the system.
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(appError("User not found", 404));
    }

    if (req.user._id.toString() === user._id.toString()) {
      return next(appError("Admin cannot delete their own account", 400));
    }

    await user.deleteOne();

    res.json({
      success: true,
      message: "User deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  bootstrapAdmin,
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};
