import React from "react";

export default function FileExplorer({ project, setProject }) {
  const createFile = () => {
    const name = prompt("File name:", "src/NewFile.jsx");
    if (!name) return;
    setProject({
      ...project,
      files: { ...project.files, [name]: { code: "// new file" } },
    });
  };

  const deleteFile = (path) => {
    const files = { ...project.files };
    delete files[path];
    setProject({ ...project, files });
  };

  return (
    <div style={{ background: "#f7f7f7", padding: 10 }}>
      <button onClick={createFile}>➕ New File</button>
      <ul>
        {Object.keys(project.files).map((f) => (
          <li key={f} style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{f}</span>
            <button onClick={() => deleteFile(f)}>🗑</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
