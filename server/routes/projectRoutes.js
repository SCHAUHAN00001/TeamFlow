const express = require("express")

const router = express.Router()

const auth = require(
  "../middleware/authMiddleware"
)

const admin = require(
  "../middleware/adminMiddleware"
)

const {
  createProject,
  getProjects,
  deleteProject,
} = require(
  "../controllers/projectController"
)

router.post(
  "/",
  auth,
  admin,
  createProject
)

router.get(
  "/",
  auth,
  getProjects
)

router.delete(
  "/:id",
  auth,
  admin,
  deleteProject
)

module.exports = router