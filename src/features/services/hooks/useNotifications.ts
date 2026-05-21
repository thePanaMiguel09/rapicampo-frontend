import { useState, useEffect, useCallback } from "react";
import { useSocket } from "../../../context/SocketContext";
import { WsNotification } from "../schemas/service.schema";

interface UseNotificationsResult {
    notifications: WsNotification[];
    unreadCount: number;
    clearAll: () => void;
}

export function useNotifications(userId: string | null): UseNotificationsResult {
    const [notifications, setNotifications] = useState<WsNotification[]>([]);
    const { subscribe } = useSocket();

    useEffect(() => {
        if (!userId) return;

        const unsubscribe = subscribe("new_notification", (raw) => {
            const notification = raw as WsNotification;
            setNotifications((prev) => [notification, ...prev]);
        });

        return unsubscribe;
    }, [subscribe, userId]);

    const clearAll = useCallback(() => {
        setNotifications([]);
    }, []);

    return {
        notifications,
        unreadCount: notifications.length,
        clearAll,
    };
}