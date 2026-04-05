const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateUserInput = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.name !== undefined) {
    if (!data.name || String(data.name).trim() === "") {
      errors.push("Name is required");
    }
  }

  if (!isUpdate || data.email !== undefined) {
    if (!data.email || !isValidEmail(String(data.email))) {
      errors.push("A valid email is required");
    }
  }

  if (data.role !== undefined) {
    const validRoles = ["viewer", "analyst", "admin"];
    if (!validRoles.includes(data.role)) {
      errors.push("Role must be viewer, analyst, or admin");
    }
  }

  if (data.status !== undefined) {
    const validStatuses = ["active", "inactive"];
    if (!validStatuses.includes(data.status)) {
      errors.push("Status must be active or inactive");
    }
  }

  return errors;
};

const validateRecordInput = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.amount !== undefined) {
    if (data.amount === undefined || Number(data.amount) < 0) {
      errors.push("Amount is required and must be 0 or more");
    }
  }

  if (!isUpdate || data.type !== undefined) {
    const validTypes = ["income", "expense"];
    if (!validTypes.includes(data.type)) {
      errors.push("Type must be income or expense");
    }
  }

  if (!isUpdate || data.category !== undefined) {
    if (!data.category || String(data.category).trim() === "") {
      errors.push("Category is required");
    }
  }

  if (!isUpdate || data.date !== undefined) {
    if (!data.date || Number.isNaN(new Date(data.date).getTime())) {
      errors.push("A valid date is required");
    }
  }

  return errors;
};

module.exports = {
  validateUserInput,
  validateRecordInput
};
