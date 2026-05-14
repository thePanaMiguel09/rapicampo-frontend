import { useNavigate } from "react-router-dom";

import { IonIcon } from "@ionic/react";

import CustomeCard from "../components/CustomeCard";
import Blob from "../components/Blob";

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <Blob className="w-50 h-50 top-2 left-2" />
      <Blob className="w-25 h-25 top-55 left-8" />

      <div className="bg-rc-navy p-4 rounded-rc-lg mb-4 z-10 shadow-rc-modal">
        <IonIcon
          icon="car"
          style={{ fontSize: "32px" }}
          className="text-white"
        />
      </div>

      <h1 className="text-4xl font-extrabold text-rc-navy mb-2 z-10">
        Rapicampo
      </h1>
      <p className="text-rc-text-soft mb-11 z-10">
        Conectando campo y servicio
      </p>

      <div className="flex gap-5 z-10">
        <CustomeCard
          icon="personOutline"
          title="Solicitar servicio"
          lable="Publica lo que necesitas"
          onClick={() => navigate("/mis-servicios")}
        />
        <CustomeCard
          icon="carOutline"
          title="Realizar Servicio"
          lable="Acepta servicios disponibles"
          onClick={() => navigate("/aceptar-servicio")}
        />
      </div>
    </div>
  );
}
