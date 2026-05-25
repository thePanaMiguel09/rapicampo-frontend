import { useSocket } from "../../../context/SocketContext";

export function useNotifications() {
    const { notifications, clearNotifications, dismissNotification } = useSocket();

    return {
        notifications,
        unreadCount: notifications.length,
        clearAll: clearNotifications,
        dismiss: dismissNotification,
    };
}
