const FinanceRecord = require("../models/FinanceRecord");

// This API prepares the dashboard data.
// It gives totals, net balance, category totals, and recent records.
const getDashboardSummary = async (req, res, next) => {
  try {
    const records = await FinanceRecord.find().sort({ date: -1 });

    const totalIncome = records
      .filter((record) => record.type === "income")
      .reduce((sum, record) => sum + record.amount, 0);

    const totalExpenses = records
      .filter((record) => record.type === "expense")
      .reduce((sum, record) => sum + record.amount, 0);

    const netBalance = totalIncome - totalExpenses;

    const categoryMap = {};

    records.forEach((record) => {
      if (!categoryMap[record.category]) {
        categoryMap[record.category] = 0;
      }

      categoryMap[record.category] += record.amount;
    });

    const categoryTotals = Object.keys(categoryMap).map((category) => {
      return {
        category,
        total: categoryMap[category]
      };
    });

    const recentActivity = records.slice(0, 5);

    res.json({
      success: true,
      data: {
        totalIncome,
        totalExpenses,
        netBalance,
        totalRecords: records.length,
        categoryTotals,
        recentActivity
      }
    });
  } catch (error) {
    next(error);
  }
};

// This API groups records month by month.
// Frontend can use this for charts or graphs.
const getMonthlyTrends = async (req, res, next) => {
  try {
    const records = await FinanceRecord.find().sort({ date: 1 });
    const trendMap = {};

    records.forEach((record) => {
      const recordDate = new Date(record.date);
      const monthKey = `${recordDate.getFullYear()}-${String(recordDate.getMonth() + 1).padStart(2, "0")}`;

      if (!trendMap[monthKey]) {
        trendMap[monthKey] = {
          month: monthKey,
          income: 0,
          expense: 0
        };
      }

      trendMap[monthKey][record.type] += record.amount;
    });

    res.json({
      success: true,
      data: Object.values(trendMap)
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardSummary,
  getMonthlyTrends
};
