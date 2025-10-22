import React from "react";
import { useProject } from "../context/ProjectContext";

function TreeNode({ node, onSelect }) {
  const [expanded, setExpanded] = React.useState(true);

  return (
    <div style={{ marginLeft: 10 }}>
      <div
        style={{ cursor: "pointer", userSelect: "none" }}
        onClick={() => (node.type === "folder" ? setExpanded(!expanded) : onSelect(node))}
      >
        {node.type === "folder" ? (expanded ? "📂" : "📁") : "📄"} {node.name}
      </div>

      {expanded && node.children?.map((child) => (
        <TreeNode key={child._id} node={child} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default function FileExplorer() {
  const { files, setSelectedFile } = useProject();

  // Build nested tree from flat structure
  const buildTree = (list, parentId = null) => {
    return list
      .filter((f) => f.parentId === parentId)
      .map((f) => ({
        ...f,
        children: buildTree(list, f._id),
      }));
  };

  const tree = buildTree(files);

  return (
    <div className="file-explorer">
      <h4>File Explorer</h4>
      {tree.map((node) => (
        <TreeNode key={node._id} node={node} onSelect={setSelectedFile} />
      ))}
    </div>
  );
}
