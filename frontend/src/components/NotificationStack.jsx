import React, { useEffect, useState } from "react";

function NotificationStack({ notifications = [] }) {
  const [items, setItems] = useState(notifications);

  useEffect(() => {
    setItems(notifications);
  }, [notifications]);

  const dismissNotification = (id) => {
    setItems((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  useEffect(() => {
    const timers = items.map((notification) => {
      if (notification.duration === 0) {
        return null;
      }

      return setTimeout(() => {
        dismissNotification(notification.id);
      }, notification.duration || 3000);
    });

    return () => {
      timers.forEach((timer) => {
        if (timer) clearTimeout(timer);
      });
    };
  }, [items]);

  return (
    <div className="notification-stack">
      {items.map((notification, index) => {
        const type =
          notification.type ||
          notification.status ||
          "success";

        const isError =
          type === "error" ||
          notification.status === 500 ||
          notification.code === 500;

        return (
          <div
            key={notification.id || index}
            role="alert"
            className={isError ? "alert-error" : "alert-success"}
            style={{
              padding: "12px",
              margin: "8px",
              color: isError ? "red" : "green",
              border: `1px solid ${isError ? "red" : "green"}`
            }}
          >
            {notification.message ||
              (isError ? "Internal Server Error" : "Success")}

            <button
              type="button"
              onClick={() =>
                dismissNotification(notification.id)
              }
            >
              Dismiss
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default NotificationStack;