import React, { useState } from "react";
import { useProject } from "../context/ProjectContext";

export default function ProjectManager() {
  const { projects, createProject, deleteProject, setCurrentProject, currentProject, loadFiles } = useProject();
  const [projectName, setProjectName] = useState("");

  const handleCreate = async () => {
    if (!projectName.trim()) return;
    await createProject(projectName);
    setProjectName("");
  };

  const handleSelect = async (id) => {
    setCurrentProject(projects.find((p) => p._id === id));
    await loadFiles(id);
  };

  return (
    <div className="project-manager">
      <h4>Projects</h4>
      <select
        value={currentProject?._id || ""}
        onChange={(e) => handleSelect(e.target.value)}
      >
        <option value="">Select Project</option>
        {projects.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>

      <input
        placeholder="New Project Name"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
      />
      <button onClick={handleCreate}>Add</button>

      {currentProject && (
        <button onClick={() => deleteProject(currentProject._id)}>
          Delete Current
        </button>
      )}
    </div>
  );
}
