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
// CREATE TASK
// ========================================

router.post(
  "/tasks",
  validateCreateTask,
  handleValidationErrors,
  createTask
);


// ========================================
// GET ALL TASKS
// ========================================

router.get(
  "/tasks",
  validateCompletedQuery,
  handleValidationErrors,
  getAllTasks
);


// ========================================
// GET SINGLE TASK
// ========================================

router.get(
  "/tasks/:id",
  validateTaskId,
  handleValidationErrors,
  getSingleTask
);


// ========================================
// UPDATE TASK
// ========================================

router.put(
  "/tasks/:id",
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
  validateTaskId,
  handleValidationErrors,
  deleteTask
);


module.exports = router;