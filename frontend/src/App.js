import React, { useState } from "react";
import Viewer from "./Viewer";
fetch("http://127.0.0.1:8000/generate")
function App() {
  const [model, setModel] = useState(null);

  const upload = async (e) => {
    const file = e.target.files[0];
    const data = new FormData();
    data.append("file", file);

    const res = await fetch("http://127.0.0.1:8000/generate", {
      method: "POST",
      body: data,
    });

    const result = await res.json();
    setModel(result.model);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>2D → 3D AI 🚀</h1>

      <input type="file" onChange={upload} />

      {model && <Viewer model={model} />}
    </div>
  );
}

export default App;