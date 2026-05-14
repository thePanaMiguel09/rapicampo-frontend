export interface Service {
    requesterUserId: string;
    serviceDescription: string;
    originAddress: string;
    destinationAddress: string;
    serviceState: string;
    payment: string;
    offeredValue: string;
    exchangeDetail: string;
    updatedDate: null | Date;
    postedDate: Date;
    id: string;
}
