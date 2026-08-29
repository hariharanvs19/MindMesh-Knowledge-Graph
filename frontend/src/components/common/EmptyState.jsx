import React from "react";

function EmptyState({
  title = "No knowledge graphs yet",

  message =
    "Create your first knowledge graph to get started.",

  actionLabel = "Create Knowledge Graph",

  onAction,

  domain = "knowledge graph",
}) {
  return (
    <div
      className="empty-state"
      data-testid="empty-state"
    >

      {/* Empty state icon */}
      <div
        className="empty-state-icon"
        aria-hidden="true"
      >
        ◇
      </div>

      {/* Title */}
      <h2>
        {title}
      </h2>

      {/* Description */}
      <p>
        {message}
      </p>

      {/* T25: domain-aware text */}
      <p
        className="empty-state-domain"
        data-testid="empty-state-domain"
      >
        Start building your {domain}.
      </p>

      {/* Domain-specific CTA */}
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