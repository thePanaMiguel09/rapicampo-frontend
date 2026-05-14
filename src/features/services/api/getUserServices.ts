import api from "@core/api/axios.config";
import { ApiResponse } from "@core/api/api.types";
import { Service } from "../interfaces/service";
import { ServiceState } from "../types/service.types";


export const getUserServices = async (userId: string, state?: ServiceState): Promise<Service[]> => {
    try {
        const { data } = await api.get<ApiResponse<Service[]>>(
            `/users/${userId}/services`,
            {
                params: { state }
            }
        );

        if (!data.success || !data.data) {
            throw new Error('Error al obtener servicios');
        }

        return data.data;

    } catch (error) {
        console.error('Error obteniendo servicios del usuario:', error);
        throw error;
    }
} 