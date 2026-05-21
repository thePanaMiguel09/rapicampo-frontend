import { useState, useCallback, useEffect } from "react";
import { Service, CreateServiceFormValues } from "../schemas/service.schema";
import { useUserServices } from "./useUserServices";
import { useServiceMutations } from "./useServiceMutations";
import { useAuth } from "@core/auth/useAuth";

export type ModalState =
    | { type: "none" }
    | { type: "create" }
    | { type: "edit"; service: Service }
    | { type: "view"; service: Service }
    | { type: "delete"; serviceId: string }
    | { type: "success"; message: string };

interface UsePublicServicePageResult {
    services: Service[];
    loading: boolean;
    error: string | null;
    modal: ModalState;
    mutation: ReturnType<typeof useServiceMutations>;
    openCreate: () => void;
    openEdit: (service: Service) => void;
    openView: (service: Service) => void;
    openDelete: (serviceId: string) => void;
    closeModal: () => void;
    handleCreate: (data: CreateServiceFormValues) => Promise<void>;
    handleUpdate: (data: CreateServiceFormValues) => Promise<void>;
    handleDelete: () => Promise<void>;
}

export function usePublicServicePage(): UsePublicServicePageResult {
    const { user, token } = useAuth();

    const { services, loading, error, refetch } = useUserServices(
        user?.userId ?? null,
    );

    useEffect(() => {
        console.log("Cambio de Auth Detectado -> User:", user, "Token:", token);
    }, [user, token]);

    const mutation = useServiceMutations();
    const [modal, setModal] = useState<ModalState>({ type: "none" });

    const closeModal = useCallback(() => setModal({ type: "none" }), []);
    const openCreate = useCallback(() => setModal({ type: "create" }), []);
    const openEdit = useCallback(
        (service: Service) => setModal({ type: "edit", service }),
        [],
    );
    const openView = useCallback(
        (service: Service) => setModal({ type: "view", service }),
        [],
    );
    const openDelete = useCallback(
        (serviceId: string) => setModal({ type: "delete", serviceId }),
        [],
    );

    const handleCreate = useCallback(
        async (data: CreateServiceFormValues) => {
            await mutation.create(data);
            await refetch();
            setModal({ type: "success", message: "¡Servicio publicado exitosamente!" });
        },
        [mutation, refetch],
    );

    const handleUpdate = useCallback(
        async (data: CreateServiceFormValues) => {
            if (modal.type !== "edit") return;
            await mutation.update(modal.service.id, data);
            await refetch();
            setModal({ type: "success", message: "¡Servicio actualizado exitosamente!" });
        },
        [modal, mutation, refetch],
    );

    const handleDelete = useCallback(async () => {
        if (modal.type !== "delete") return;
        await mutation.remove(modal.serviceId);
        await refetch();
        setModal({ type: "none" });
    }, [modal, mutation, refetch]);

    return {
        services,
        loading,
        error,
        modal,
        mutation,
        openCreate,
        openEdit,
        openView,
        openDelete,
        closeModal,
        handleCreate,
        handleUpdate,
        handleDelete,
    };
}