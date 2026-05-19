import { z } from "zod";
import api from "@core/api/axios.config";

import {
    ApiResponseSchema,
    ServiceSchema,
    CreateServiceFormValues,
    Service,
    ServiceState
} from "../schemas/service.schema"


async function parseResponse<T extends z.ZodTypeAny>(
    schema: T,
    promise: Promise<{ data: unknown }>,
): Promise<z.infer<T>> {
    const { data: raw } = await promise;
    const envelope = ApiResponseSchema(schema).safeParse(raw);

    if (!envelope.success) {
        throw new Error(
            `Respuesta inesperada del servidor: ${envelope.error.message}`,
        );
    }
    if (!envelope.data.success || envelope.data.data === undefined) {
        throw new Error(envelope.data.error ?? 'Error desconocido del servidor');
    }

    return envelope.data.data as z.infer<T>;
}

export async function getAllServices(): Promise<Service[]> {
    return parseResponse(z.array(ServiceSchema), api.get('/services'));
}

export async function getUserServices(
    userId: string,
    state?: ServiceState,
): Promise<Service[]> {
    return parseResponse(
        z.array(ServiceSchema),
        api.get(`/users/${userId}/services`, {
            params: state ? { state } : undefined,
        }),
    );
}

export async function getServiceById(id: string): Promise<Service> {
    return parseResponse(ServiceSchema, api.get(`/services/${id}`));
}

export async function createService(
    payload: CreateServiceFormValues,
): Promise<Service> {
    return parseResponse(ServiceSchema, api.post('/services', payload));
}

export async function updateService(
    id: string,
    payload: Partial<CreateServiceFormValues>,
): Promise<Service> {
    return parseResponse(ServiceSchema, api.put(`/services/${id}`, payload));
}

export async function acceptService(serviceId: string): Promise<void> {
    const { data: raw } = await api.post(`/services/${serviceId}/accept`);
    const envelope = ApiResponseSchema(z.object({ message: z.string() })).safeParse(raw);

    if (!envelope.success || !envelope.data.success) {
        throw new Error(
            envelope.success
                ? (envelope.data.error ?? 'Error al aceptar el servicio')
                : 'Respuesta inesperada al aceptar servicio',
        );
    }
}