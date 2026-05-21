import { useState, useCallback, useEffect } from "react";
import { getUserAcceptedServices } from "../api/services.api";
import { useAuth } from "@core/auth/useAuth";
import { Service } from "../schemas/service.schema";

interface UseAcceptedServicesResult {
    services: Service[];
    loading: boolean;
    error: string | null;
}

export function useAcceptedServices(): UseAcceptedServicesResult {
    const { user } = useAuth();
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAcceptedSerives = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getUserAcceptedServices(user?.userId!);
            setServices(data);
            setIsLoading(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error desconocido");
            setServices([]);
        } finally {
            setIsLoading(false)
        }
    }, []);


    useEffect(() => {
        fetchAcceptedSerives()
    }, [fetchAcceptedSerives])

    return {
        services,
        loading,
        error
    }
}