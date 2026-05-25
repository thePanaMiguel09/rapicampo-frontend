import { useEffect } from "react";
import { useNotifications } from "../hooks/useNotifications";
import { NOTIFICATION_TYPE_CONFIG } from "../constants/notificationTypes";
import { WsNotification } from "../schemas/service.schema";

const AUTO_DISMISS_MS = 5_000;

interface NotificationItemProps {
  notification: WsNotification;
  onDismiss: (id: string) => void;
}

function NotificationItem({ notification, onDismiss }: NotificationItemProps) {
  const config = NOTIFICATION_TYPE_CONFIG[notification.type];

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(notification.id), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  return (
    <div
      className={`
        flex items-start gap-3 p-3 rounded-xl border
        ${config.bg} ${config.border}
        animate-rc-slide-up shadow-sm
      `}
    >
      <span className="text-xl flex-shrink-0" aria-hidden="true">
        {config.icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className={`font-bold text-sm leading-tight ${config.textColor}`}>
          {notification.title}
        </p>
        <p className="text-xs text-rc-text-soft mt-0.5 leading-snug">
          {notification.message}
        </p>
        <p className="text-xs text-rc-text-faint mt-0.5">
          Hace{" "}
          {Math.max(
            1,
            Math.round(
              (Date.now() - notification.createdAt.getTime()) / 60_000,
            ),
          )}{" "}
          min
        </p>
      </div>
    </div>
  );
}

export function NotificationBanner() {
  const { notifications, unreadCount, clearAll, dismiss } = useNotifications();

  if (notifications.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Notificaciones"
      className="fixed top-4 right-4 z-50 w-80 space-y-2"
    >
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-rc-text-soft">
          {unreadCount} notificación{unreadCount !== 1 ? "es" : ""} nueva
          {unreadCount !== 1 ? "s" : ""}
        </span>
        <button
          onClick={clearAll}
          className="text-xs text-rc-text-faint hover:text-rc-text transition-colors underline underline-offset-2"
        >
          Limpiar todo
        </button>
      </div>

      {notifications.slice(0, 5).map((n) => (
        <NotificationItem key={n.id} notification={n} onDismiss={dismiss} />
      ))}
    </div>
  );
}
