import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  deleteProject,
} from "../controllers/projectController.js";

const router = express.Router();

router.route("/").post(createProject).get(getProjects);
router.route("/:id").get(getProjectById).delete(deleteProject);

export default router;
