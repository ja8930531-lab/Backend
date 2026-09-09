const Task = require("../models/Task");


// ========================================
// CREATE TASK
// ========================================

const createTask = async (req, res) => {
  try {
    const { title, description, completed, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const task = await Task.create({
      title,
      description,
      completed,
      dueDate,

      // Get the logged-in user's ID from JWT
      user: req.user.userId,
    });

    res.status(201).json(task);

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// ========================================
// GET ALL TASKS
// ========================================

const getAllTasks = async (req, res) => {
  try {
    const filter = {
      // Only get tasks belonging to logged-in user
      user: req.user.userId,
    };

    // Optional completed filter
    if (req.query.completed !== undefined) {
      filter.completed = req.query.completed === "true";
    }

    const tasks = await Task.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json(tasks);

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// ========================================
// GET SINGLE TASK
// ========================================

const getSingleTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// ========================================
// UPDATE TASK
// ========================================

const updateTask = async (req, res) => {
  try {
    const { title, description, completed, dueDate } = req.body;

    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: req.params.id,

        // User can only update their own task
        user: req.user.userId,
      },
      {
        title,
        description,
        completed,
        dueDate,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(updatedTask);

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// ========================================
// DELETE TASK
// ========================================

const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,

      // User can only delete their own task
      user: req.user.userId,
    });

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};


module.exports = {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  deleteTask,
};