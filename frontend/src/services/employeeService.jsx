 import api from "../api/axios";
export const updateInfo = (id,data) => api.patch(`/users/${id}/info`, data);
export const getDepartment = (id) => api.get(`/department/${id}/name`);
export const updatePassword = (id,data) => api.patch(`/users/${id}/password`, data);
