import { useState, useCallback } from "react";
import {
    createService,
    updateService,
    deleteService,
    acceptService,
    completeService,
    cancelService,
} from "../api/services.api";
import { CreateServiceFormValues, Service } from "../schemas/service.schema";

interface MutationState {
    loading: boolean;
    error: string | null;
}

interface UseServiceMutationsResult {
    create: (payload: CreateServiceFormValues) => Promise<Service>;
    update: (id: string, payload: Partial<CreateServiceFormValues>) => Promise<Service>;
    remove: (id: string) => Promise<void>;
    accept: (serviceId: string) => Promise<void>;
    complete: (serviceId: string) => Promise<Service>;
    cancel: (serviceId: string) => Promise<Service>;
    state: MutationState;
    clearError: () => void;
}

export function useServiceMutations(): UseServiceMutationsResult {
    const [state, setState] = useState<MutationState>({
        loading: false,
        error: null,
    });

    const run = useCallback(async <T>(fn: () => Promise<T>): Promise<T> => {
        setState({ loading: true, error: null });
        try {
            const result = await fn();
            setState({ loading: false, error: null });
            return result;
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Error desconocido";
            setState({ loading: false, error: msg });
            throw err;
        }
    }, []);

    const create = useCallback(
        (payload: CreateServiceFormValues) => run(() => createService(payload)),
        [run],
    );

    const update = useCallback(
        (id: string, payload: Partial<CreateServiceFormValues>) =>
            run(() => updateService(id, payload)),
        [run],
    );

    const remove = useCallback(
        (id: string) => run(() => deleteService(id)),
        [run],
    );

    const accept = useCallback(
        (serviceId: string) => run(() => acceptService(serviceId)),
        [run],
    );

    const complete = useCallback(
        (serviceId: string) => run(() => completeService(serviceId)),
        [run],
    );

    const cancel = useCallback(
        (serviceId: string) => run(() => cancelService(serviceId)),
        [run],
    );

    const clearError = useCallback(
        () => setState((s) => ({ ...s, error: null })),
        [],
    );

    return { create, update, remove, accept, complete, cancel, state, clearError };
}