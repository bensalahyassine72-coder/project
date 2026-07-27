import api from "../api/axios";

export const login = (data) => api.post("/login", data);

export const logout = () => api.post("/logout");

export const me = () => api.get("/user");

export const forgotPassword = (data) =>
    api.post("/forgot-password", data);

export const resetPassword = (data) =>
    api.post("/reset-password", data);