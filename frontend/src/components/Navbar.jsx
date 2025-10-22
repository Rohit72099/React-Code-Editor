import { useProject } from "../context/ProjectContext";

export default function Navbar() {
  const { projects, currentProject, openProject } = useProject();

  return (
    <nav className="navbar">
      <h2>⚡ CipherStudio</h2>
      <select
        value={currentProject?._id || ""}
        onChange={(e) => {
          const proj = projects.find((p) => p._id === e.target.value);
          openProject(proj);
        }}
      >
        <option value="">Select Project</option>
        {projects.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>
    </nav>
  );
}
