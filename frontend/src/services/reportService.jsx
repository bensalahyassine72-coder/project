import api from "../api/axios";

export const getReports = () => api.get("/reports");

export const getReport = (id) => api.get(`/reports/${id}`);

export const createReport = (formData) =>
    api.post("/reports", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });



export const getDashboard = () =>
    api.get("/dashboard");

export const updateReportStatus = (id, status) => api.patch(`/reports/${id}/status`, { status });

export const getResponseData = (response) => response.data?.data ?? response.data;


export const getAssignedReports = () => api.get("/reports");
export const assignReport = (id, assigned_to_id) =>
    api.patch(`/reports/${id}/assign`, {
        assigned_to_id,
    });
export const getReportsAssigned = () =>
    api.get("/assigned-reports");
export const reportAssign =()=>api.get("/reports/assign");
