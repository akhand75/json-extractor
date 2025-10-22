import React, { useEffect } from "react";

function AlertBox({ type, message }) {
  return (
    <div className={`alert alert-${type}`} role="alert">
      {message}
    </div>
  );
}

export default AlertBox;
