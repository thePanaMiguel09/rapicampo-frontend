import api from "@core/api/axios.config";
import { ApiResponse } from "@core/api/api.types";
import { Service } from "../interfaces/service";


export const createService = async (serviceData: Omit<Service, 'id' | 'postedDate' | 'updatedDate'>): Promise<Service> => {
    try {
        const { data } = await api.post<ApiResponse<Service>>('/services', serviceData);

        if (!data.success || !data.data) {
            throw new Error('Error al crear servicio');
        }

        return data.data;
    } catch (error) {
        console.error('Error creando servicio:', error);
        throw error;
    }
}
