import { Routes, Route } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import HomePage from "../../features/home/pages/HomePage";
import PublicServicePage from "@features/services/pages/PublicServicePage";
import AcceptServicePage from "@features/services/pages/AcceptServicePage";
import AcceptedServicesPage from "@features/services/pages/AcceptedServicesPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="mis-servicios" element={<PublicServicePage />} />
        <Route path="aceptar-servicio" element={<AcceptServicePage />} />
        <Route path="servicios-aceptados" element={<AcceptedServicesPage />} />
      </Route>
    </Routes>
  );
}
