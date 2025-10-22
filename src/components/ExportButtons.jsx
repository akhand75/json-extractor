import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function ExportButtons({ data }) {
  const [preview, setPreview] = useState(false);

  const exportToFile = (type) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    if (type === "csv") {
      const csv = XLSX.write(wb, { bookType: "csv", type: "array" });
      saveAs(new Blob([csv], { type: "text/csv" }), "data.csv");
    } else {
      const buffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(
        new Blob([buffer], { type: "application/octet-stream" }),
        "data.xlsx"
      );
    }
  };

  return (
    <div className="text-center mb-4">
      <div className="d-flex justify-content-center gap-3 mb-3">
        <button className="btn btn-success" onClick={() => exportToFile("csv")}>
          Export as CSV
        </button>
        <button className="btn btn-warning" onClick={() => exportToFile("xlsx")}>
          Export as Excel
        </button>
        <button className="btn btn-outline-info" onClick={() => setPreview(!preview)}>
          {preview ? "Hide Preview" : "Preview CSV"}
        </button>
      </div>

      {preview && (
        <div className="bg-light border p-3 text-start mx-auto" style={{ maxWidth: "800px" }}>
          <pre className="small">
            {data.slice(0, 5).map((row, i) => JSON.stringify(row, null, 2)).join("\n")}
          </pre>
          <p className="text-muted small">Preview limited to first 5 rows.</p>
        </div>
      )}
    </div>
  );
}

export default ExportButtons;
