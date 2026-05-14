import api from "@core/api/axios.config";
import { ApiResponse } from "@core/api/api.types";

export const acceptService = async (serviceId: string) => {
    try {
        const { data } = await api.post<ApiResponse<{ message: string }>>(`/services/${serviceId}/accept`);

        if (!data.success) {
            throw new Error('Error al aceptar servico');
        }

    } catch (error) {
        console.error('Error aceptando servicio:', error);
        throw error;
    }
}