const express = require("express");

const router = express.Router();

const {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");


router.post("/tasks", createTask);

router.get("/tasks", getAllTasks);

router.get("/tasks/:id", getSingleTask);

router.put("/tasks/:id", updateTask);

router.delete("/tasks/:id", deleteTask);


module.exports = router;