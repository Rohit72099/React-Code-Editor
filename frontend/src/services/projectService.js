import axiosClient from "../api/axiosClient";

// PROJECT CRUD
export const getAllProjects = async () => {
  const res = await axiosClient.get("/projects");
  return res.data;
};

export const createProject = async (data) => {
  const res = await axiosClient.post("/projects", data);
  return res.data;
};

export const updateProject = async (id, data) => {
  const res = await axiosClient.put(`/projects/${id}`, data);
  return res.data;
};

export const deleteProject = async (id) => {
  const res = await axiosClient.delete(`/projects/${id}`);
  return res.data;
};

// FILE CRUD
export const createFile = async (data) => {
  const res = await axiosClient.post("/files", data);
  return res.data;
};

export const updateFile = async (id, data) => {
  const res = await axiosClient.put(`/files/${id}`, data);
  return res.data;
};

export const deleteFile = async (id) => {
  const res = await axiosClient.delete(`/files/${id}`);
  return res.data;
};
