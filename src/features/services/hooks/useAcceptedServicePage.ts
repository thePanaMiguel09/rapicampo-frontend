import { useState, useCallback, useEffect } from "react";
import { Service } from "../schemas/service.schema";
import { useAcceptedServices } from "./useAcceptedServices";
import { useServiceMutations } from "./useServiceMutations";

export type AcceptedPageModal =
    | { type: "none" }
    | { type: "view"; service: Service }
    | { type: "complete"; serviceId: string }
    | { type: "cancel"; serviceId: string }
    | { type: "success"; message: string };

interface UseAcceptedServicePageResult {
    services: Service[];
    loading: boolean;
    error: string | null;
    modal: AcceptedPageModal;
    mutationLoading: boolean;
    mutationError: string | null;
    openView: (service: Service) => void;
    openComplete: (serviceId: string) => void;
    openCancel: (serviceId: string) => void;
    closeModal: () => void;
    handleComplete: () => Promise<void>;
    handleCancel: () => Promise<void>;
}

export function useAcceptedServicePage(): UseAcceptedServicePageResult {
    const { services, loading, error, refetch } = useAcceptedServices();
    const mutation = useServiceMutations();
    const [modal, setModal] = useState<AcceptedPageModal>({ type: "none" });

    const closeModal = useCallback(() => {
        mutation.clearError();
        setModal({ type: "none" });
    }, [mutation]);

    const openView = useCallback(
        (service: Service) => setModal({ type: "view", service }),
        [],
    );

    const openComplete = useCallback(
        (serviceId: string) => setModal({ type: "complete", serviceId }),
        [],
    );

    const openCancel = useCallback(
        (serviceId: string) => setModal({ type: "cancel", serviceId }),
        [],
    );

    const handleComplete = useCallback(async () => {
        if (modal.type !== "complete") return;
        await mutation.complete(modal.serviceId);
        await refetch();
        setModal({ type: "success", message: "¡Servicio completado exitosamente!" });
    }, [modal, mutation, refetch]);

    const handleCancel = useCallback(async () => {
        if (modal.type !== "cancel") return;
        await mutation.cancel(modal.serviceId);
        await refetch();
        setModal({ type: "none" });
    }, [modal, mutation, refetch]);

    return {
        services,
        loading,
        error,
        modal,
        mutationLoading: mutation.state.loading,
        mutationError: mutation.state.error,
        openView,
        openComplete,
        openCancel,
        closeModal,
        handleComplete,
        handleCancel,
    };
}
