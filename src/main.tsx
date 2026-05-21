import { StrictMode } from "react";
import ReactDom from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@core/auth/AuthContext";
import { SocketProvider } from "./context/SocketContext";
import AppRouter from "./app/router/AppRouter";
import "./styles/tailwind.css";

function SocketBootstrap({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("rc_token");
  const rawUser = localStorage.getItem("rc_user");
  const userId = rawUser
    ? (JSON.parse(rawUser) as { userId: string }).userId
    : null;

  return (
    <SocketProvider userId={userId} token={token}>
      {children}
    </SocketProvider>
  );
}

ReactDom.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SocketBootstrap>
          <AppRouter />
        </SocketBootstrap>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
