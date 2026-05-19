import { useEffect } from "react";
import { useSocket } from "../../../context/SocketContext";
import type { WsNotification } from "../schemas/service.schema";

const SERVICE_CHANGE_TYPES: WsNotification['type'][] = [
    'SERVICE_ACCEPTED',
    'SERVICE_COMPLETED',
    'SERVICE_CANCELLED',
    'SERVICE_IN_PROGRESS',
];

export function useServiceWebSocket(onUpdate: () => void): void {
    const { subscribe } = useSocket();

    useEffect(() => {
        const unsubscribe = subscribe('new_notification', (raw) => {
            const notification = raw as WsNotification;

            if (
                notification?.type &&
                (SERVICE_CHANGE_TYPES as string[]).includes(notification.type)
            ) {
                onUpdate();
            }
        });

        return unsubscribe;
    }, [subscribe]);
}