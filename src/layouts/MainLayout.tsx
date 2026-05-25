import { useState } from "react";
import { Outlet } from "react-router-dom";
import { IonIcon } from "@ionic/react";
import { notificationsOutline } from "ionicons/icons";

import Sidebar from "@shared/components/Sidebar";
import { useNotifications } from "@features/services/hooks/useNotifications";
import { NotificationBanner } from "@features/services/components/NotificationBanner";
import { NotificationPanel } from "@features/services/components/NotificationPanel";

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);

  const { unreadCount } = useNotifications();

  const toggleSidebar = () => setIsSidebarOpen((v) => !v);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen bg-rc-bg font-sans text-rc-text flex flex-col relative">
      <header className="flex items-center justify-between mt-4 mx-4 sticky top-0 z-30">
        <NotificationBanner />

        <button
          onClick={toggleSidebar}
          className="w-[44px] h-[44px] flex justify-center items-center rounded-lg hover:bg-rc-green-muted text-rc-text transition-colors focus:outline-none"
          aria-label="Abrir menú"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <button
          onClick={() => setIsNotificationPanelOpen(true)}
          className="w-[44px] h-[44px] flex justify-center items-center rounded-lg hover:bg-rc-green-muted focus:outline-none relative"
          aria-label="Ver notificaciones"
        >
          <IonIcon
            icon={notificationsOutline}
            className="text-2xl"
            style={
              {
                "--color":
                  unreadCount > 0 ? "#f59e0b" : "var(--rc-text, #e4e4e7)",
              } as React.CSSProperties
            }
          />

          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 bg-red-500 text-white text-[11px] font-bold rounded-full flex justify-center items-center shadow-md animate-pulse">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      </header>

      <Sidebar closeSidebar={closeSidebar} isSidebarOpen={isSidebarOpen} />

      <NotificationPanel
        isOpen={isNotificationPanelOpen}
        onClose={() => setIsNotificationPanelOpen(false)}
      />

      <main className="flex-1 p-4 md:p-6 w-full max-w-7xl mx-auto base-transition">
        <Outlet />
      </main>
    </div>
  );
}
