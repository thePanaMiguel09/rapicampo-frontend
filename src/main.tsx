import { StrictMode } from "react";
import ReactDom from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@core/auth/AuthContext";
import { useAuth } from "@core/auth/useAuth";
import { SocketProvider } from "./context/SocketContext";
import AppRouter from "./app/router/AppRouter";
import "./styles/tailwind.css";

// Lee user/token desde AuthContext para que el socket se reconecte
// automáticamente al hacer login sin necesidad de recargar la página.
function SocketBootstrap({ children }: { children: React.ReactNode }) {
    const { user, token } = useAuth();
    return (
        <SocketProvider userId={user?.userId ?? null} token={token}>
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
