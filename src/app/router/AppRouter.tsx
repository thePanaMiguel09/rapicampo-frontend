import { Navigate, Routes, Route } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import LoginPage from "@features/auth/pages/LoginPage";
import RegisterPage from "@features/auth/pages/RegisterPage";
import HomePage from "../../features/home/pages/HomePage";
import PublicServicePage from "@features/services/pages/PublicServicePage";
import AcceptServicePage from "@features/services/pages/AcceptServicePage";
import AcceptedServicesPage from "@features/services/pages/AcceptedServicesPage";

export default function AppRouter() {
    return (
        <Routes>
            {/* Rutas públicas */}
            <Route path="login"    element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />

            {/* Rutas protegidas */}
            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="mis-servicios"      element={<PublicServicePage />} />
                    <Route path="aceptar-servicio"   element={<AcceptServicePage />} />
                    <Route path="servicios-aceptados" element={<AcceptedServicesPage />} />
                </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
