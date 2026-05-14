export interface Service {
    id: string;
    requesterUserId: string;
    serviceDescription: string;
    originAddress: string;
    destinationAddress: string;
    serviceState: string;
    payment: string;
    offeredValue: string;
    exchangeDetail?: string;
    updatedDate: null | Date;
    postedDate: Date;
}
