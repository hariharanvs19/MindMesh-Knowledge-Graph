import React from "react";

const EmptyState = ({ onAction }) => {
  return (
    <div
      className="empty-state"
      data-testid="empty-state"
    >
      <div
        className="empty-state-icon"
        aria-hidden="true"
      >
        ◇
      </div>

      <h2>
        No interactive graphs yet
      </h2>

      <p>
        You haven't built any interactive
        graphs yet.
      </p>

      <button
        type="button"
        data-testid="empty-state-cta"
        onClick={onAction}
      >
        Build First Mesh
      </button>
    </div>
  );
};

export default EmptyState;