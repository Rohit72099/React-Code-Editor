import express from "express";
import {
  createFile,
  getFilesByProject,
  updateFile,
  deleteFile,
} from "../controllers/fileController.js";

const router = express.Router();

router.route("/").post(createFile);
router.route("/:projectId").get(getFilesByProject);
router.route("/:id").put(updateFile).delete(deleteFile);

export default router;
