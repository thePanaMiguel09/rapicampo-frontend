import { z } from 'zod';

// ─── Enums ───────────────────────────────────────────────────────────────────

export const ServiceStateSchema = z.enum([
    'PUBLICADO',
    'ACEPTADO',
    'EN_PROCESO',
    'COMPLETADO',
    'CANCELADO',
]);

export const PaymentTypeSchema = z.enum(['DINERO', 'TRUEQUE']);

// ─── Entidad Service (respuesta del backend) ─────────────────────────────────

export const ServiceSchema = z.object({
    id: z.string(),
    requesterUserId: z.string(),
    acceptorUserId: z.string().nullable().optional(),
    serviceDescription: z.string(),
    originAddress: z.string(),
    destinationAddress: z.string(),
    serviceState: ServiceStateSchema,
    payment: PaymentTypeSchema,
    offeredValue: z.string(),
    exchangeDetail: z.string().nullable(),
    updatedDate: z.string().nullable().transform((v) => (v ? new Date(v) : null)),
    postedDate: z.string().nullable().transform((v) => (v ? new Date(v) : null)),
});

export type Service = z.infer<typeof ServiceSchema>;
export type ServiceState = z.infer<typeof ServiceStateSchema>;
export type PaymentType = z.infer<typeof PaymentTypeSchema>;

// ─── ApiResponse genérico ────────────────────────────────────────────────────

export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
    z.object({
        success: z.boolean(),
        data: dataSchema.optional(),
        error: z.string().optional(),
        errors: z.record(z.string(), z.array(z.string())).optional(), timestamp: z.string().optional(),
        path: z.string().optional(),
    });

// ─── Formulario: Crear / Editar Servicio ─────────────────────────────────────

export const createServiceSchema = z
    .object({
        serviceDescription: z
            .string({ error: 'La descripción es obligatoria' })
            .min(10, 'La descripción debe tener al menos 10 caracteres'),
        originAddress: z
            .string({ error: 'La dirección de origen es obligatoria' })
            .min(5, 'Dirección de origen muy corta'),
        destinationAddress: z
            .string({ error: 'La dirección de destino es obligatoria' })
            .min(5, 'Dirección de destino muy corta'),
        payment: PaymentTypeSchema,
        offeredValue: z.string().min(1, 'El valor ofrecido es obligatorio'),
        exchangeDetail: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (data.payment === 'TRUEQUE' && !data.exchangeDetail?.trim()) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['exchangeDetail'],
                message: 'Los detalles del trueque son obligatorios',
            });
        }
    });

export type CreateServiceFormValues = z.infer<typeof createServiceSchema>;

// ─── WebSocket: Notificación entrante ────────────────────────────────────────

export const WsNotificationSchema = z.object({
    id: z.string(),
    type: z.enum([
        'NUEVA_ACEPTACION',
        'SERVICIO_ACEPTADO',
        'SERVICIO_EN_PROCESO',
        'SERVICIO_COMPLETADO',
        'SERVICIO_CANCELADO',
        'SISTEMA',
    ]),
    title: z.string(),
    message: z.string(),
    serviceId: z.string(),
    createdAt: z.string().transform((v) => new Date(v)),
});

export type WsNotification = z.infer<typeof WsNotificationSchema>;