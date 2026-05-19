import { useCallback } from "react";
import { useSocket } from "../../../context/SocketContext";
import { WsNotification } from "../schemas/service.schema";

interface UseNotificationsResult {
    notifications: WsNotification[];
    unreadCount: number;
    clearAll: () => void;
}

export function useNotifications(): UseNotificationsResult {
    const { notifications, clearNotifications } = useSocket();

    const clearAll = useCallback(() => {
        clearNotifications();
    }, [clearNotifications]);

    return {
        notifications,
        unreadCount: notifications.length,
        clearAll,
    };
}