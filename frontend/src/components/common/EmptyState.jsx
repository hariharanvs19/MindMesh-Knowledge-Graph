import React from "react";

function EmptyState({
  title = "No knowledge graphs yet",
  message = "Create your first knowledge graph to get started.",
  actionLabel = "Create Knowledge Graph",
  onAction,
  domain = "knowledge graph",
}) {
  const domainText =
    domain === "knowledge graph"
      ? "knowledge graph"
      : domain;

  return (
    <div
      className="empty-state"
      data-testid="empty-state"
    >
      <div className="empty-state-icon">
        ◇
      </div>

      <h2>
        {title}
      </h2>

      <p>
        {message}
      </p>

      <p className="empty-state-domain">
        Start building your {domainText} network.
      </p>

      {onAction && (
        <button
          type="button"
          onClick={onAction}
          data-testid="empty-state-cta"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;