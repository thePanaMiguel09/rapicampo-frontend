import { useState, useCallback, useEffect } from "react";
import { Service } from "../schemas/service.schema";
import { useAllServices } from "./useAllServices";
import { useServiceMutations } from "./useServiceMutations";

interface UseAcceptServicePageResult {
  services: Service[];
  loading: boolean;
  error: string | null;
  processingId: string | null;
  detailService: Service | null;
  openDetail: (service: Service) => void;
  closeDetail: () => void;
  handleAccept: (serviceId: string) => Promise<void>;
}

export function useAcceptServicePage(): UseAcceptServicePageResult {
  const { services: allServices, loading, error, refetch } = useAllServices();
  const mutation = useServiceMutations();
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [detailService, setDetailService] = useState<Service | null>(null);


  const services = allServices.filter((s) => s.serviceState === "PUBLICADO");


  useEffect(() => {
    if (!detailService) return;
    const stillAvailable = services.find((s) => s.id === detailService.id);
    if (!stillAvailable) {
      setDetailService(null);
    }
  }, [services, detailService]);

  const openDetail = useCallback(
    (service: Service) => setDetailService(service),
    [],
  );
  const closeDetail = useCallback(() => setDetailService(null), []);

  const handleAccept = useCallback(
    async (serviceId: string) => {
      setProcessingId(serviceId);
      try {
        await mutation.accept(serviceId);

        await refetch();
      } finally {
        setProcessingId(null);
      }
    },
    [mutation, refetch],
  );

  return {
    services,
    loading,
    error,
    processingId,
    detailService,
    openDetail,
    closeDetail,
    handleAccept,
  };
}