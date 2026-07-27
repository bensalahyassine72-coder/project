import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import Dashboard from "../pages/employee/Dashboard";
import MyReports from "../pages/employee/MyReports";
import CreateReport from "../pages/employee/CreateReport";
import ReportDetails from "../pages/employee/ReportDetails";

import ProtectedRoute from "../components/ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import AdminDashboard from "../pages/admin/Dashboard";
import AdminReports from "../pages/admin/Reports";
import Users from "../pages/admin/Users";
import RoleRoute from "../components/RoleRoute";
import Departments from "../pages/admin/Departments";
import ChefDashboard from "../pages/Chef/ChefDashboard";
import AssignedReports from "../pages/chef/AssignedReports";
import EmployeeAssignedReports from "../pages/employee/EmployeeAssignedReports";
import Profile from "../pages/employee/Profile";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />}/>
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route
                    element={
                        <ProtectedRoute>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="/dashboard" element={<RoleRoute roles={["employee"]}><Dashboard /></RoleRoute>} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin/dashboard" element={<RoleRoute roles={["admin"]}><AdminDashboard /></RoleRoute>} />
                    <Route path="/admin/reports" element={<RoleRoute roles={["admin"]}><AdminReports /></RoleRoute>} />
                    <Route path="/admin/users" element={<RoleRoute roles={["admin"]}><Users /></RoleRoute>} />
                    <Route path="/admin/departments" element={<RoleRoute roles={["admin"]}><Departments /></RoleRoute>} />
                    <Route path="/reports" element={<MyReports />} />

                    <Route path="/reports/create" element={<CreateReport />}/>

                    <Route path="/reports/:id" element={<ReportDetails />}/>
                    <Route path="/chef/dashboard" element={<RoleRoute roles={["chef"]}><ChefDashboard /></RoleRoute>} />

                    <Route path="/chef/AssignedReports" element={<AssignedReports />}/>

                    <Route path="/employee/assigned-reports" element={ <EmployeeAssignedReports />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}
