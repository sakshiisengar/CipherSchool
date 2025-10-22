import React, { useState, useEffect } from "react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
} from "@codesandbox/sandpack-react";
import FileExplorer from "./components/FileExplorer";
import Topbar from "./components/Topbar";

export default function App() {
  const [project, setProject] = useState(() => {
    const saved = localStorage.getItem("cipherstudio_local");
    return saved
      ? JSON.parse(saved)
      : {
          title: "Untitled",
          files: {
            "package.json": {
              code: JSON.stringify(
                {
                  name: "cipherstudio",
                  version: "1.0.0",
                  dependencies: {
                    react: "18.2.0",
                    "react-dom": "18.2.0",
                  },
                },
                null,
                2
              ),
            },
            "src/index.jsx": {
              code: `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
const root = createRoot(document.getElementById("root"));
root.render(<App />);`,
            },
            "src/App.jsx": {
              code: `export default function App(){
  return <div><h1>Hello CipherStudio 👋</h1></div>
}`,
            },
          },
          entry: "src/index.jsx",
        };
  });

  useEffect(() => {
    localStorage.setItem("cipherstudio_local", JSON.stringify(project));
  }, [project]);

  const sandpackFiles = {};
  Object.entries(project.files).forEach(([p, { code }]) => {
    sandpackFiles[p] = { code };
  });

  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        gridTemplateRows: "48px 1fr",
        gridTemplateColumns: "260px 1fr",
      }}
    >
      <Topbar project={project} setProject={setProject} />
      <FileExplorer project={project} setProject={setProject} />
      <div style={{ gridColumn: "2/3", gridRow: "2/3" }}>
        <SandpackProvider template="react" files={sandpackFiles}>
          <SandpackLayout>
            <SandpackCodeEditor style={{ height: "100%" }} />
            <SandpackPreview style={{ height: "100%" }} />
          </SandpackLayout>
        </SandpackProvider>
      </div>
    </div>
  );
}
