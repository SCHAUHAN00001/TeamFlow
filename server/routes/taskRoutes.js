const express = require("express")

const router = express.Router()

const auth = require(
  "../middleware/authMiddleware"
)

const admin = require(
  "../middleware/adminMiddleware"
)

const {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
} = require(
  "../controllers/taskController"
)

router.post(
  "/",
  auth,
  admin,
  createTask
)

router.get(
  "/",
  auth,
  getTasks
)

router.put(
  "/:id",
  auth,
  updateTaskStatus
)

router.delete(
  "/:id",
  auth,
  admin,
  deleteTask
)

module.exports = router