import { useState, useEffect, useCallback } from "react";
import { Service, ServiceState, WsNotification } from "../schemas/service.schema";
import { getUserServices, getServiceById } from "../api/services.api";
import { useSocket } from "../../../context/SocketContext";

interface UseUserServicesResult {
  services: Service[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useUserServices(
  userId: string | null,
  state?: ServiceState,
): UseUserServicesResult {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { subscribe } = useSocket();

  const fetchServices = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getUserServices(userId, state);
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
      setServices([]);
    } finally {
      setLoading(false);
    }
  }, [userId, state]);

  useEffect(() => {
    if (!userId) return;

    const unsubscribe = subscribe("new_notification", async (raw) => {
      const notification = raw as WsNotification;
      try {
        const updated = await getServiceById(notification.serviceId);

        // Solo procesar si el servicio pertenece a este usuario
        if (updated.requesterUserId !== userId) return;

        setServices((prev) => {
          const idx = prev.findIndex((s) => s.id === notification.serviceId);

          // Si hay filtro de estado y el nuevo estado no coincide, sacar de la lista
          if (state && updated.serviceState !== state) {
            return prev.filter((s) => s.id !== notification.serviceId);
          }

          if (idx === -1) {
            return !state ? [updated, ...prev] : prev;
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
  }, [subscribe, userId, state]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return { services, loading, error, refetch: fetchServices };
}