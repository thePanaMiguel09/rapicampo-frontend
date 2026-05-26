import { NavLink, useNavigate } from "react-router-dom";
import { IonIcon } from "@ionic/react";
import { logOutOutline } from "ionicons/icons";
import { useAuth } from "@core/auth/useAuth";

interface SidebarProps {
    isSidebarOpen: boolean;
    closeSidebar: () => void;
}

export default function Sidebar({ closeSidebar, isSidebarOpen }: SidebarProps) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        closeSidebar();
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <>
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
                    onClick={closeSidebar}
                />
            )}
            <aside
                className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-zinc-800/80 z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${
                    isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {/* Header */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-zinc-800/50 shrink-0">
                    <span className="font-bold text-base tracking-wider text-zinc-400">
                        Rapicampo
                    </span>
                    <button
                        onClick={closeSidebar}
                        className="p-2 rounded-lg hover:bg-rc-green-muted hover:cursor-pointer hover:text-red-500 text-zinc-400 transition-colors"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                {/* Usuario */}
                {user && (
                    <div className="px-4 py-3 border-b border-zinc-800/20">
                        <p className="text-sm font-semibold text-rc-text truncate">
                            {user.nombre} {user.apellido}
                        </p>
                        <p className="text-xs text-rc-text-faint truncate">{user.email}</p>
                    </div>
                )}

                {/* Navegación */}
                <nav className="p-4 flex flex-col gap-1.5 flex-1">
                    <NavLink
                        to="/"
                        end
                        onClick={closeSidebar}
                        className={({ isActive }) =>
                            `px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 font-medium text-sm ${
                                isActive
                                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                                    : "text-zinc-400 hover:bg-rc-green-muted hover:text-rc-text"
                            }`
                        }
                    >
                        Inicio
                    </NavLink>

                    <NavLink
                        to="/mis-servicios"
                        onClick={closeSidebar}
                        className={({ isActive }) =>
                            `px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 font-medium text-sm ${
                                isActive
                                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                                    : "text-zinc-400 hover:bg-rc-green-muted hover:text-rc-text"
                            }`
                        }
                    >
                        Mis Servicios
                    </NavLink>

                    <NavLink
                        to="/aceptar-servicio"
                        onClick={closeSidebar}
                        className={({ isActive }) =>
                            `px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 font-medium text-sm ${
                                isActive
                                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                                    : "text-zinc-400 hover:bg-rc-green-muted hover:text-rc-text"
                            }`
                        }
                    >
                        Aceptar Servicio
                    </NavLink>

                    <NavLink
                        to="/servicios-aceptados"
                        onClick={closeSidebar}
                        className={({ isActive }) =>
                            `px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 font-medium text-sm ${
                                isActive
                                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                                    : "text-zinc-400 hover:bg-rc-green-muted hover:text-rc-text"
                            }`
                        }
                    >
                        Servicios Aceptados
                    </NavLink>
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-zinc-800/20 shrink-0">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                    >
                        <IonIcon icon={logOutOutline} className="text-base" />
                        Cerrar sesión
                    </button>
                </div>
            </aside>
        </>
    );
}
