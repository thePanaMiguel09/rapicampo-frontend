export type ServiceState = 'PUBLICADO' | 'ACEPTADO' | 'EN_PROCESO' | 'COMPLETADO' | 'CANCELADO';

export interface Usuario {
    id: string;
    nombre: string;
}

export interface Servicio {
    id: string;
    requester: Usuario;
    serviceDescription: string;
    originAddress: string;
    destinationAddress: string;
    offeredValue: string;
    payment: 'DINERO' | 'TRUEQUE';
    serviceState: ServiceState;
}