import { useNotifications } from "../hooks/useNotifications";
import { WsNotification } from "../schemas/service.schema";

const TYPE_CONFIG: Record<
  WsNotification["type"],
  { icon: string; bg: string; border: string; textColor: string }
> = {
  SERVICE_ACCEPTED: {
    icon: "✅",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    textColor: "text-emerald-800",
  },
  SERVICE_COMPLETED: {
    icon: "🎉",
    bg: "bg-blue-50",
    border: "border-blue-200",
    textColor: "text-blue-800",
  },
  SERVICE_CANCELLED: {
    icon: "❌",
    bg: "bg-red-50",
    border: "border-red-200",
    textColor: "text-red-800",
  },
  SERVICE_IN_PROGRESS: {
    icon: "🔄",
    bg: "bg-amber-50",
    border: "border-amber-200",
    textColor: "text-amber-800",
  },
};

// ─── Componente de item individual ───────────────────────────────────────────

interface NotificationItemProps {
  notification: WsNotification;
}

function NotificationItem({ notification }: NotificationItemProps) {
  const config = TYPE_CONFIG[notification.type];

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
        <p className="text-xs text-rc-text-faint mt-0.5 truncate">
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
  const { notifications, unreadCount, clearAll } = useNotifications();

  if (notifications.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Notificaciones"
      className="fixed top-4 right-4 z-50 w-80 space-y-2"
    >
      {/* Cabecera */}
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

      {/* Máximo 5 notificaciones visibles */}
      {notifications.slice(0, 5).map((n) => (
        <NotificationItem key={n.id} notification={n} />
      ))}
    </div>
  );
}
