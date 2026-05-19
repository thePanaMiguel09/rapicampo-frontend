import { useState, useEffect, useCallback } from "react";
import { Service, WsNotification } from "../schemas/service.schema";
import { getAllServices, getServiceById } from "../api/services.api";
import { useSocket } from "../../../context/SocketContext";

interface UseAllServicesResult {
    services: Service[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

export function useAllServices(): UseAllServicesResult {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { subscribe } = useSocket();

    const fetchAll = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAllServices();
            setServices(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error desconocido");
            setServices([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const unsubscribe = subscribe("new_notification", async (raw) => {
            const notification = raw as WsNotification;
            try {
                const updated = await getServiceById(notification.serviceId);
                setServices((prev) => {
                    const idx = prev.findIndex((s) => s.id === notification.serviceId);
                    if (idx === -1) {
                        return prev;
                    }
                    const next = [...prev];
                    next[idx] = updated;
                    return next;
                });
            } catch {
                setServices((prev) =>
                    prev.filter((s) => s.id !== notification.serviceId),
                );
            }
        });

        return unsubscribe;
    }, [subscribe]);

    useEffect(() => {
        fetchAll();
    }, [fetchAll]);

    return { services, loading, error, refetch: fetchAll };
}