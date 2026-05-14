import { z } from 'zod';

export const serviceSchema = z.object({
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  origen: z.string().min(5, 'La dirección de origen es muy corta'),
  destino: z.string().min(5, 'La dirección de destino es muy corta'),
  precio: z.string().min(1, 'El precio es obligatorio'),
  tipoPago: z.enum(['DINERO', 'TRUEQUE']),
}).superRefine((data, ctx) => {
  if (data.tipoPago === 'TRUEQUE' && (!data.precio || data.precio.trim() === '')) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['precio'], message: 'Los detalles del trueque son obligatorios' });
  }
});

export type ServiceForm = z.infer<typeof serviceSchema>;

export interface Service {
  id: string;
  serviceDescription: string;
  originAddress: string;
  destinationAddress: string;
  offeredValue: string;
  payment: 'DINERO' | 'TRUEQUE';
  serviceState: 'PUBLICADO' | 'ACEPTADO' | 'EN_PROCESO' | 'COMPLETADO' | 'CANCELADO';
}