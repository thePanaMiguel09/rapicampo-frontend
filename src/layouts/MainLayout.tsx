import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-rc-bg font-sans text-rc-text overflow-hidden relative">
      <main>
        <Outlet />
      </main>
    </div>
  );
}
