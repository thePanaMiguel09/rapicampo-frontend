import { IonIcon } from "@ionic/react";
import { closeOutline, notificationsOffOutline, trashOutline } from "ionicons/icons";
import { useNotifications } from "../hooks/useNotifications";
import { NOTIFICATION_TYPE_CONFIG } from "../constants/notificationTypes";
import { WsNotification } from "../schemas/service.schema";

interface NotificationPanelItemProps {
  notification: WsNotification;
  onDismiss: (id: string) => void;
}

function NotificationPanelItem({ notification, onDismiss }: NotificationPanelItemProps) {
  const config = NOTIFICATION_TYPE_CONFIG[notification.type];

  const elapsed = Math.max(
    1,
    Math.round((Date.now() - notification.createdAt.getTime()) / 60_000),
  );
  const timeLabel = elapsed < 60
    ? `Hace ${elapsed} min`
    : `Hace ${Math.round(elapsed / 60)} h`;

  return (
    <div
      className={`
        flex items-start gap-3 p-4 rounded-rc-md border
        ${config.bg} ${config.border}
        animate-rc-slide-up shadow-sm
      `}
    >
      <span className="text-2xl flex-shrink-0 mt-0.5" aria-hidden="true">
        {config.icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className={`font-bold text-sm leading-tight ${config.textColor}`}>
          {notification.title}
        </p>
        <p className="text-xs text-rc-text-soft mt-1 leading-snug">
          {notification.message}
        </p>
        <p className="text-xs text-rc-text-faint mt-1">{timeLabel}</p>
      </div>
      <button
        onClick={() => onDismiss(notification.id)}
        aria-label="Descartar notificación"
        className="flex-shrink-0 text-rc-text-faint hover:text-rc-text transition-colors mt-0.5"
      >
        <IonIcon icon={closeOutline} className="text-lg" />
      </button>
    </div>
  );
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationPanel({ isOpen, onClose }: NotificationPanelProps) {
  const { notifications, clearAll, dismiss } = useNotifications();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-label="Lista de notificaciones"
        aria-modal="true"
        className={`fixed inset-y-0 right-0 z-50 w-80 bg-white flex flex-col shadow-rc-modal transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="bg-rc-navy p-5 flex items-center justify-between flex-shrink-0">
          <h2 className="text-white font-bold font-serif text-lg leading-none">
            Notificaciones
          </h2>
          <button
            onClick={onClose}
            aria-label="Cerrar panel de notificaciones"
            className="text-white/60 hover:text-white transition-colors"
          >
            <IonIcon icon={closeOutline} className="text-2xl" />
          </button>
        </div>

        {/* Lista */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-rc-text-faint py-12">
              <IonIcon
                icon={notificationsOffOutline}
                className="text-5xl opacity-40"
              />
              <p className="text-sm font-medium">Sin notificaciones</p>
              <p className="text-xs text-center opacity-70">
                Aquí aparecerán los cambios en tus servicios en tiempo real.
              </p>
            </div>
          ) : (
            notifications.map((n) => (
              <NotificationPanelItem
                key={n.id}
                notification={n}
                onDismiss={dismiss}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="p-4 border-t border-rc-border-soft flex-shrink-0">
            <button
              onClick={clearAll}
              className="w-full flex items-center justify-center gap-2 text-sm text-rc-text-faint hover:text-rc-text transition-colors py-2 rounded-rc-sm hover:bg-rc-green-muted"
            >
              <IonIcon icon={trashOutline} className="text-base" />
              Limpiar todo
            </button>
          </div>
        )}
      </div>
    </>
  );
}
