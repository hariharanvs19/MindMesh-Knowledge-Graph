import React, { useEffect } from "react";

function NotificationStack({
  notifications = [],
  onDismiss,
  duration = 3000,
}) {
  useEffect(() => {
    const timers = notifications.map((notification) => {
      return setTimeout(() => {
        if (onDismiss) {
          onDismiss(notification.id);
        }
      }, duration);
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [notifications, onDismiss, duration]);

  return (
    <div className="notification-stack">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification ${notification.type || "info"}`}
          role="alert"
        >
          <span className="notification-message">
            {notification.message}
          </span>

          <button
            type="button"
            className="notification-close"
            onClick={() => onDismiss?.(notification.id)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export default NotificationStack;