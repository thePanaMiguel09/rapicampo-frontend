import { z } from 'zod';
import api from '@core/api/axios.config';
import {
    ApiResponseSchema,
    ServiceSchema,
    CreateServiceFormValues,
    Service,
    ServiceState,
} from '../schemas/service.schema';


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

async function parseVoidResponse(
    promise: Promise<{ data: unknown }>,
): Promise<void> {
    const { data: raw } = await promise;
    const envelope = ApiResponseSchema(z.object({ message: z.string() })).safeParse(raw);

    if (!envelope.success || !envelope.data.success) {
        throw new Error(
            envelope.success
                ? (envelope.data.error ?? "Error en la operación")
                : "Respuesta inesperada del servidor",
        );
    }
}


/** GET /api/services — Lista todos los servicios activos */
export async function getAllServices(): Promise<Service[]> {
    return parseResponse(z.array(ServiceSchema), api.get('/services'));
}

/** GET /api/users/:id/services?state=... — Servicios del usuario autenticado */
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

/** GET /api/services/:id — Detalle de un servicio */
export async function getServiceById(id: string): Promise<Service> {
    return parseResponse(ServiceSchema, api.get(`/services/${id}`));
}

/** POST /api/services — Crea un servicio */
export async function createService(
    payload: CreateServiceFormValues,
): Promise<Service> {
    return parseResponse(ServiceSchema, api.post('/services', payload));
}

/** PUT /api/services/:id — Actualiza un servicio */
export async function updateService(
    id: string,
    payload: Partial<CreateServiceFormValues>,
): Promise<Service> {
    return parseResponse(ServiceSchema, api.put(`/services/${id}`, payload));
}

/** DELETE /api/services/:id — Soft-delete de un servicio (solo el solicitante) */
export async function deleteService(id: string): Promise<void> {
    return parseVoidResponse(api.delete(`/services/${id}`));
}

/** POST /api/services/:id/accept — Acepta un servicio disponible */
export async function acceptService(serviceId: string): Promise<void> {
    const { data: raw } = await api.post(`/services/${serviceId}/accept`);
    const envelope = ApiResponseSchema(
        z.object({ message: z.string() }),
    ).safeParse(raw);

    if (!envelope.success || !envelope.data.success) {
        throw new Error(
            envelope.success
                ? (envelope.data.error ?? 'Error al aceptar el servicio')
                : 'Respuesta inesperada al aceptar servicio',
        );
    }
}

/** POST /api/services/:id/complete — Marca un servicio como completado */
export async function completeService(serviceId: string): Promise<Service> {
    return parseResponse(
        ServiceSchema,
        api.post(`/services/${serviceId}/complete`),
    );
}

/** POST /api/services/:id/cancel — Cancela un servicio */
export async function cancelService(serviceId: string): Promise<Service> {
    return parseResponse(
        ServiceSchema,
        api.post(`/services/${serviceId}/cancel`),
    );
}

export async function getUserAcceptedServices(userId: string): Promise<Service[]> {
    return parseResponse(
        z.array(ServiceSchema), api.get(`/users/${userId}/accepted-services`)
    )
}