import "./App.css";
import Navbar from "./components/Navbar";
import ProjectManager from "./components/ProjectManager";
import FileExplorer from "./components/FileExplorer";
import CodeEditor from "./components/CodeEditor";
import LivePreview from "./components/LivePreview";
import { ProjectProvider } from "./context/ProjectContext";

export default function App() {
  return (
    <ProjectProvider>
      <div className="app">
        <Navbar />
        <div className="main-layout">
          <aside className="sidebar">
            <ProjectManager />
            <FileExplorer />
          </aside>
          <main className="editor-area">
            <CodeEditor />
          </main>
          <section className="preview-area">
            <LivePreview />
          </section>
        </div>
      </div>
    </ProjectProvider>
  );
}
