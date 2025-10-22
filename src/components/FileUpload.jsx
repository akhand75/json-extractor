import React, { useState } from "react";

function FileUpload({ setJsonData, setAlert }) {
  const [text, setText] = useState("");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        setJsonData(parsed);
        setAlert({ show: true, type: "success", message: "JSON parsed successfully!" });
      } catch {
        setAlert({ show: true, type: "danger", message: "Invalid JSON file!" });
      }
    };
    reader.readAsText(file);
  };

  const handleTextSubmit = () => {
    try {
      const parsed = JSON.parse(text);
      setJsonData(parsed);
      setAlert({ show: true, type: "success", message: "JSON parsed successfully!" });
    } catch {
      setAlert({ show: true, type: "danger", message: "Invalid JSON text!" });
    }
  };

  const loadSampleJSON = () => {
    const sample = [
      { name: "Akhand", role: "Developer", country: "India" },
      { name: "Rahul", role: "Designer", country: "India" },
      { name: "John", role: "Tester", country: "USA" },
    ];
    setJsonData(sample);
    setAlert({ show: true, type: "info", message: "Sample JSON loaded!" });
  };

  return (
    <div className="card p-3 mb-4 shadow-sm">
      <h5>Upload JSON File or Paste JSON</h5>
      <input
        type="file"
        accept=".json"
        className="form-control my-2"
        onChange={handleFileUpload}
      />
      <textarea
        rows="5"
        className="form-control"
        placeholder="Paste JSON here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <div className="d-flex gap-2 mt-2">
        <button className="btn btn-primary" onClick={handleTextSubmit}>
          Parse JSON
        </button>
        <button className="btn btn-secondary" onClick={loadSampleJSON}>
          Load Sample JSON
        </button>
      </div>
    </div>
  );
}

export default FileUpload;
