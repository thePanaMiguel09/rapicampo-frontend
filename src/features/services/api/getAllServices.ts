import { ApiResponse } from "@core/api/api.types";
import { Service } from "../interfaces/service";
import api from "@core/api/axios.config";

export const getAllServices = async (): Promise<Service[]> => {
    try {
        const { data } = await api.get<ApiResponse<Service[]>>('/services');

        if (!data.success || !data.data) {
            throw new Error('Error al obtener servicios');
        }

        return data.data
    } catch (error) {
        console.error('Error obteniendo servicios', error);
        throw error;
    }
}