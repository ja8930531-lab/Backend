const { body, param, query } = require("express-validator");


// ========================================
// CREATE TASK VALIDATION
// ========================================

const validateCreateTask = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("completed")
    .optional()
    .isBoolean()
    .withMessage("Completed must be a boolean"),

  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Due date must be a valid ISO 8601 date")
    .custom((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const dueDate = new Date(value);
      dueDate.setHours(0, 0, 0, 0);

      if (dueDate < today) {
        throw new Error("Due date cannot be in the past");
      }

      return true;
    }),
];


// ========================================
// UPDATE TASK VALIDATION
// ========================================

const validateUpdateTask = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isString()
    .withMessage("Title must be a string"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("completed")
    .optional()
    .isBoolean()
    .withMessage("Completed must be a boolean"),

  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Due date must be a valid ISO 8601 date")
    .custom((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const dueDate = new Date(value);
      dueDate.setHours(0, 0, 0, 0);

      if (dueDate < today) {
        throw new Error("Due date cannot be in the past");
      }

      return true;
    }),
];


// ========================================
// MONGODB ID VALIDATION
// ========================================

const validateTaskId = [
  param("id")
    .isMongoId()
    .withMessage("Invalid task ID"),
];


// ========================================
// COMPLETED QUERY VALIDATION
// ========================================

const validateCompletedQuery = [
  query("completed")
    .optional()
    .isIn(["true", "false"])
    .withMessage("Completed must be either true or false"),
];


module.exports = {
  validateCreateTask,
  validateUpdateTask,
  validateTaskId,
  validateCompletedQuery,
};