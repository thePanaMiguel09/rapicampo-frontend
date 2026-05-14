import { useState, useEffect } from "react";
import { Service } from "../interfaces/service";
import { getUserServices } from "../api/getUserServices";
import { ServiceState } from "../types/service.types";

interface UseUserServicesResult {
    services: Service[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

export const useUserServices = (
    userId: string,
    state?: ServiceState
): UseUserServicesResult => {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchServices = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getUserServices(userId, state);
            setServices(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
            setServices([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchServices();
        }
    }, [userId, state]);

    return {
        services,
        loading,
        error,
        refetch: fetchServices
    };
};