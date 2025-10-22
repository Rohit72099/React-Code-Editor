import React, { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { useProject } from "../context/ProjectContext";

export default function CodeEditor() {
  const { selectedFile, saveFile } = useProject();
  const [value, setValue] = useState("");

  useEffect(() => {
    if (selectedFile) setValue(selectedFile.content || "");
  }, [selectedFile]);

  if (!selectedFile) return <div className="code-editor">Select a file to view</div>;

  const handleSave = async (newVal) => {
    setValue(newVal);
    await saveFile(selectedFile._id, { content: newVal });
  };

  return (
    <div className="code-editor">
      <h4>{selectedFile.name}</h4>
      <Editor
        height="75vh"
        defaultLanguage="javascript"
        value={value}
        onChange={handleSave}
        theme="vs-dark"
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          wordWrap: "on",
          automaticLayout: true,
        }}
      />
    </div>
  );
}
