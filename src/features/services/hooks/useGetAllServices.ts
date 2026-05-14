import { useState, useEffect } from "react";
import { Service } from "../interfaces/service";
import { getAllServices } from "../api/getAllServices";

interface UseGetAllServicesResult {
    services: Service[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}


export const useGetAllServices = (): UseGetAllServicesResult => {
    const [loading, setIsLoading] = useState<boolean>(false);
    const [services, setServices] = useState<Service[]>([]);
    const [error, setError] = useState<string | null>(null);
    
    const fetchAllServices = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await getAllServices();
            setServices(data);

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
            setServices([]);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchAllServices();
    }, [])

    return {
        services,
        loading,
        error,
        refetch: fetchAllServices
    }


} 
