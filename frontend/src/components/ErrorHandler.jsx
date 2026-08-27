import React from "react";

function ErrorHandler({ error, onRetry }) {
  let message = "An unexpected error occurred in MindMesh";

  if (typeof error === "string" && error.trim()) {
    message = error;
  } else if (error?.message) {
    message = error.message;
  } else if (error?.response?.data?.message) {
    message = error.response.data.message;
  } else if (error?.response?.status === 500) {
    message = "Internal Server Error";
  }

  return (
    <div
      className="error-handler"
      role="alert"
      style={{
        padding: "15px",
        margin: "10px",
        border: "1px solid red",
        borderRadius: "5px",
        color: "red"
      }}
    >
      <p>{message}</p>

      {onRetry && (
        <button type="button" onClick={onRetry}>
          Retry Action
        </button>
      )}
    </div>
  );
}

export default ErrorHandler;