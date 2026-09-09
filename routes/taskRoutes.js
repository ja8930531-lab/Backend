const express = require("express");

const router = express.Router();


// ========================================
// CONTROLLERS
// ========================================

const {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");


// ========================================
// VALIDATION
// ========================================

const handleValidationErrors = require("../middleware/handleValidationErrors");

const {
  validateCreateTask,
  validateUpdateTask,
  validateTaskId,
  validateCompletedQuery,
} = require("../validators/taskValidators");


// ========================================
// AUTHENTICATION
// ========================================

const authenticate = require("../middleware/authenticate");


// ========================================
// CREATE TASK
// ========================================

router.post(
  "/tasks",
  authenticate,
  validateCreateTask,
  handleValidationErrors,
  createTask
);


// ========================================
// GET ALL TASKS
// ========================================

router.get(
  "/tasks",
  authenticate,
  validateCompletedQuery,
  handleValidationErrors,
  getAllTasks
);


// ========================================
// GET SINGLE TASK
// ========================================

router.get(
  "/tasks/:id",
  authenticate,
  validateTaskId,
  handleValidationErrors,
  getSingleTask
);


// ========================================
// UPDATE TASK
// ========================================

router.put(
  "/tasks/:id",
  authenticate,
  validateTaskId,
  validateUpdateTask,
  handleValidationErrors,
  updateTask
);


// ========================================
// DELETE TASK
// ========================================

router.delete(
  "/tasks/:id",
  authenticate,
  validateTaskId,
  handleValidationErrors,
  deleteTask
);


module.exports = router;