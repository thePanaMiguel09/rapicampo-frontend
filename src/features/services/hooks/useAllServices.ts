import { useState, useEffect, useCallback } from "react";
import { Service } from "../schemas/service.schema";

import { getAllServices } from "../api/services.api";

interface UseAllServicesResult {
    services: Service[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}


export function useAllServices(): UseAllServicesResult {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetch = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAllServices();
            setServices(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
            setServices([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetch();
    }, [fetch]);

    return { services, loading, error, refetch: fetch };
}
