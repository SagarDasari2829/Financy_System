const FinanceRecord = require("../models/FinanceRecord");
const appError = require("../utils/appError");
const { validateRecordInput } = require("../utils/validators");

// Admin creates a new finance record like income or expense.
const createRecord = async (req, res, next) => {
  try {
    const errors = validateRecordInput(req.body);

    if (errors.length > 0) {
      return next(appError(errors.join(", "), 400));
    }

    const record = await FinanceRecord.create({
      ...req.body,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Finance record created successfully",
      data: record
    });
  } catch (error) {
    next(error);
  }
};

// Analyst or admin uses this API to get records.
// Filters are optional and help frontend show filtered data.
const getRecords = async (req, res, next) => {
  try {
    const query = {};

    if (req.query.type) {
      query.type = req.query.type;
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    if (req.query.startDate || req.query.endDate) {
      query.date = {};

      if (req.query.startDate) {
        query.date.$gte = new Date(req.query.startDate);
      }

      if (req.query.endDate) {
        query.date.$lte = new Date(req.query.endDate);
      }
    }

    const records = await FinanceRecord.find(query)
      .populate("createdBy", "name email role")
      .sort({ date: -1, createdAt: -1 });

    res.json({
      success: true,
      count: records.length,
      data: records
    });
  } catch (error) {
    next(error);
  }
};

// Analyst or admin uses this API to see one record by id.
const getRecordById = async (req, res, next) => {
  try {
    const record = await FinanceRecord.findById(req.params.id).populate(
      "createdBy",
      "name email role"
    );

    if (!record) {
      return next(appError("Finance record not found", 404));
    }

    res.json({
      success: true,
      data: record
    });
  } catch (error) {
    next(error);
  }
};

// Admin uses this API to update an old record.
const updateRecord = async (req, res, next) => {
  try {
    const errors = validateRecordInput(req.body, true);

    if (errors.length > 0) {
      return next(appError(errors.join(", "), 400));
    }

    const record = await FinanceRecord.findById(req.params.id);

    if (!record) {
      return next(appError("Finance record not found", 404));
    }

    Object.assign(record, req.body);
    await record.save();

    res.json({
      success: true,
      message: "Finance record updated successfully",
      data: record
    });
  } catch (error) {
    next(error);
  }
};

// Admin uses this API to delete a record.
const deleteRecord = async (req, res, next) => {
  try {
    const record = await FinanceRecord.findById(req.params.id);

    if (!record) {
      return next(appError("Finance record not found", 404));
    }

    await record.deleteOne();

    res.json({
      success: true,
      message: "Finance record deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
};
