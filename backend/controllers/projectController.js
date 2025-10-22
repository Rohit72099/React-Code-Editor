import asyncHandler from "express-async-handler";
import Project from "../models/Project.js";
import File from "../models/File.js";

// Create project
export const createProject = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const project = await Project.create({ name, description });
  res.status(201).json(project);
});

// Get all projects
export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// Get single project
export const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }
  res.json(project);
});

// Delete project + its files
export const deleteProject = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await File.deleteMany({ projectId: id });
  await Project.findByIdAndDelete(id);
  res.json({ message: "Project deleted successfully" });
});
