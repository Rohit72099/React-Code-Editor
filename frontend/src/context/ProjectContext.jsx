import { createContext, useContext, useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

const ProjectContext = createContext();

export const useProject = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  // 🧠 Fetch all projects
  const fetchProjects = async () => {
    const res = await axiosClient.get("/projects");
    setProjects(res.data);
  };

  // 🧠 Create new project
  const createProject = async (name) => {
    const res = await axiosClient.post("/projects", { name });
    setProjects([...projects, res.data]);
  };

  // 🧠 Delete project
  const deleteProject = async (id) => {
    await axiosClient.delete(`/projects/${id}`);
    setProjects(projects.filter((p) => p._id !== id));
    if (currentProject?._id === id) setCurrentProject(null);
  };

  // 🧠 Load files for selected project
  const loadFiles = async (projectId) => {
    const res = await axiosClient.get(`/projects/${projectId}`);
    setFiles(res.data.files || []);
  };

  // 🧠 Save file content
  const saveFile = async (fileId, data) => {
    await axiosClient.put(`/files/${fileId}`, data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        createProject,
        deleteProject,
        currentProject,
        setCurrentProject,
        files,
        loadFiles,
        selectedFile,
        setSelectedFile,
        saveFile,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};
