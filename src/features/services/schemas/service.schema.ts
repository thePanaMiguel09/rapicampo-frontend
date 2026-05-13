import { z } from 'zod'

export const createServiceSchema = z.object({
    serviceDescription: z
        .string({ error: 'La descripción es obligatoria' })
        .min(10, 'La descripción debe tener al menos 10 caracteres'),

    originAddress: z
        .string({ error: 'La dirección de origen es obligatoria' })
        .min(5, 'Dirección de origen muy corta'),

    destinationAddress: z
        .string({ error: 'La dirección de destino es obligatoria' })
        .min(5, 'Dirección de destino muy corta'),

    payment: z.enum(['DINERO', 'TRUEQUE'], {
        error: 'El tipo de pago es obligatorio',
    }),

    offeredValue: z
        .string()
        .min(1, 'El valor ofrecido es obligatorio'),

    exchangeDetail: z.string().optional(),
}).superRefine((data, ctx) => {
    if (data.payment === 'TRUEQUE' && !data.exchangeDetail?.trim()) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['exchangeDetail'],
            message: 'Los detalles del trueque son obligatorios',
        })
    }
})

export type CreateServiceFormValues = z.infer<typeof createServiceSchema>