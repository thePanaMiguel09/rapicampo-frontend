import { useState, useEffect, useCallback } from "react";
import { Service, ServiceState } from '../schemas/service.schema';
import { getUserServices } from "../api/services.api";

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

    const fetchServices = useCallback(async () => {
        if (!userId) return;
        setLoading(true);
        setError(null);
        try {
            const data = await getUserServices(userId, state);
            setServices(data);
        } catch (err) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError(msg);
            setServices([]);
        } finally {
            setLoading(false);
        }
    }, [userId, state]);

    useEffect(() => {
        fetchServices();
    }, [fetchServices]);

    return { services, loading, error, refetch: fetchServices };
}