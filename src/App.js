import React, { useState, useEffect } from "react";
import FileUpload from "./components/FileUpload";
import TableView from "./components/TableView";
import ExportButtons from "./components/ExportButtons";
import DarkModeToggle from "./components/DarkModeToggle";
import AlertBox from "./components/AlertBox";

function App() {
  const [jsonData, setJsonData] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.body.className = darkMode ? "bg-dark text-light" : "bg-light text-dark";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>JSON to Table / CSV Exporter</h2>
        <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>

      {alert.show && <AlertBox type={alert.type} message={alert.message} />}

      <FileUpload setJsonData={setJsonData} setAlert={setAlert} />

      {jsonData && (
        <>
          <TableView data={jsonData} />
          <ExportButtons data={jsonData} />
        </>
      )}
    </div>
  );
}

export default App;
