import api from "@core/api/axios.config";
import type { ApiResponse } from "@core/api/api.types";
import type { Service, CreateServicePayload } from "../types/service.types";

export const servicesApi = {
    getAll: () => api.get<ApiResponse<Service[]>>('/services'),
    getById: (id: string) => api.get<ApiResponse<Service>>(`/services/${id}`),
    create: (payload: CreateServicePayload) => api.post('/services', payload).then(r => r.data),
}