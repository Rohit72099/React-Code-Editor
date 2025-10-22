// import { SandpackPreview } from "@codesandbox/sandpack-react";

// export default function LivePreview() {
//   return (
//     <div className="live-preview">
//       <h4>🧠 Live Preview</h4>
//       <SandpackPreview style={{ height: "90%" }} />
//     </div>
//   );
// }


import React, { useEffect, useMemo } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import { useProject } from "../context/ProjectContext";

export default function LivePreview() {
  const { files } = useProject();

  // Convert your MongoDB file list → Sandpack expected structure
  const sandpackFiles = useMemo(() => {
    const fileMap = {};

    files.forEach((f) => {
      if (f.type === "file" && f.name.endsWith(".js")) {
        // Example: files like src/App.js → '/App.js'
        fileMap[`/${f.name}`] = f.content || "";
      }
    });

    // Add a default entry point if not present
    if (!fileMap["/App.js"]) {
      fileMap["/App.js"] = "export default function App() { return <h1>Hello CipherStudio ⚡</h1>; }";
    }

    return fileMap;
  }, [files]);

  return (
    <div className="live-preview">
      <Sandpack
        template="react"
        files={sandpackFiles}
        options={{
          showNavigator: false,
          showTabs: true,
          showLineNumbers: true,
          editorHeight: 500,
          wrapContent: true,
          autorun: true,
          recompileMode: "immediate",
        }}
      />
    </div>
  );
}
