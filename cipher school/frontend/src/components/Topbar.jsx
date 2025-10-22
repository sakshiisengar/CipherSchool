import React from "react";

export default function Topbar({ project, setProject }) {
  const save = async () => {
    const body = {
      title: project.title,
      entry: project.entry,
      files: Object.entries(project.files).map(([path, { code }]) => ({
        path,
        content: code,
      })),
    };
    const url = project.projectId
      ? `/api/projects/${project.projectId}`
      : "/api/projects";
    const method = project.projectId ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (data.projectId) {
      setProject({ ...project, projectId: data.projectId });
      alert("Saved! Project ID: " + data.projectId);
    } else {
      alert("Saved changes!");
    }
  };

  return (
    <div
      style={{
        gridColumn: "1 / 3",
        background: "#222",
        color: "#fff",
        padding: "0 1rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <h3>{project.title}</h3>
      <button onClick={save}>💾 Save</button>
    </div>
  );
}
