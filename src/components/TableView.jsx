import React from "react";

function TableView({ data }) {
  if (!Array.isArray(data)) data = [data];
  const keys = Object.keys(data[0]);

  return (
    <div className="table-responsive mb-3">
      <table className="table table-bordered table-striped table-hover">
        <thead className="table-dark">
          <tr>
            {keys.map((key) => (
              <th key={key}>{key}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {keys.map((key) => (
                <td key={key}>{JSON.stringify(row[key])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableView;
