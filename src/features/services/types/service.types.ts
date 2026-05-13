export type PaymentType = 'DINERO' | 'TRUEQUE';
export type ServiceState = 'PUBLICADO' | 'ACEPTADO' | 'EN_PROCESO' | 'COMPLETADO' | 'CANCELADO'

export interface Service {
    id: string;
    serviceDescription: string;
    originAddress: string;
    destinationAddress: string;
    serviceState: ServiceState;
    payment: PaymentType;
    offeredValue: string;
    exchangeDetail: string | null;
    postedDate: string | null;
    requester?: {
        id: string;
        nombre: string;
        telefono: string;
        rol: string;
    };
}

export type CreateServicePayload = Omit<Service, 'id' | 'serviceState' | 'postedDate' | 'requester'>