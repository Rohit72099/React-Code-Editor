import asyncHandler from "express-async-handler";
import File from "../models/File.js";

// Create file or folder
export const createFile = asyncHandler(async (req, res) => {
  const { projectId, parentId, name, type, content } = req.body;
  const file = await File.create({ projectId, parentId, name, type, content });
  res.status(201).json(file);
});

// Get all files in a project
export const getFilesByProject = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const files = await File.find({ projectId });
  res.json(files);
});

// Update file content or rename
export const updateFile = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, content } = req.body;
  const file = await File.findByIdAndUpdate(id, { name, content }, { new: true });
  res.json(file);
});

// Delete file or folder
export const deleteFile = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await File.findByIdAndDelete(id);
  res.json({ message: "File deleted successfully" });
});
