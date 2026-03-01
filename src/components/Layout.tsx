import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Dumbbell,
  Users,
  Settings,
  BarChart2,
  Bell,
  LogOut,
  Building2,
} from "lucide-react";
import { useStore } from "../store/useStore";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/machines", label: "Máquinas", icon: Dumbbell },
  { to: "/members", label: "Miembros", icon: Users },
  { to: "/analytics", label: "Analytics", icon: BarChart2 },
  { to: "/settings", label: "Configuración", icon: Settings },
];

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/machines": "Mapa de Máquinas",
  "/members": "Gestión de Miembros",
  "/analytics": "Analytics",
  "/settings": "Configuración",
};

export default function Layout() {
  const location = useLocation();
  const { gymInfo, currentUser, notificationCount, clearNotifications } = useStore();
  const pageTitle = pageTitles[location.pathname] ?? "Fizio Admin";

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ backgroundColor: "#0f0f14", color: "#e8e8f0" }}
    >
      {/* Sidebar */}
      <aside
        className="w-60 flex flex-col flex-shrink-0 border-r"
        style={{ backgroundColor: "#12121a", borderColor: "rgba(255,255,255,0.06)" }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-2 px-6 py-5 border-b"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <span className="text-2xl font-bold tracking-tight" style={{ color: "#e8e8f0" }}>
            Fi<span style={{ color: "#00e5a0" }}>zio</span>
          </span>
          <span
            className="text-xs px-1.5 py-0.5 rounded font-medium ml-1"
            style={{ backgroundColor: "#00e5a020", color: "#00e5a0" }}
          >
            Admin
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-all duration-150 ${
                  isActive ? "" : "hover:bg-white/5"
                }`
              }
              style={({ isActive }) =>
                isActive
                  ? {
                      backgroundColor: "#00e5a0",
                      color: "#0a0a0f",
                    }
                  : { color: "#9090a8" }
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer — gym name + logout */}
        <div
          className="px-4 py-4 border-t"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Building2 size={14} style={{ color: "#00e5a0" }} />
            <div>
              <div className="text-xs font-semibold" style={{ color: "#e8e8f0" }}>
                {gymInfo.name}
              </div>
              <div className="text-xs" style={{ color: "#5c5c78" }}>
                {gymInfo.location}
              </div>
            </div>
          </div>
          <button
            className="flex items-center gap-2 text-xs w-full px-2 py-1.5 rounded transition-all hover:bg-white/5"
            style={{ color: "#5c5c78" }}
          >
            <LogOut size={13} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header
          className="flex items-center justify-between px-8 border-b flex-shrink-0"
          style={{
            height: 60,
            backgroundColor: "#12121a",
            borderColor: "rgba(255,255,255,0.06)",
          }}
        >
          <h1 className="text-base font-semibold" style={{ color: "#e8e8f0" }}>
            {pageTitle}
          </h1>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button
              onClick={clearNotifications}
              className="relative p-2 rounded transition-all hover:bg-white/5"
            >
              <Bell size={17} style={{ color: "#9090a8" }} />
              {notificationCount > 0 && (
                <span
                  className="absolute top-1 right-1 text-xs font-bold min-w-[16px] h-4 flex items-center justify-center rounded-full px-0.5"
                  style={{ backgroundColor: "#00e5a0", color: "#0a0a0f", fontSize: 10 }}
                >
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Admin avatar */}
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: "#00e5a020", color: "#00e5a0" }}
              >
                {currentUser.initials}
              </div>
              <div className="text-sm" style={{ color: "#9090a8" }}>
                {currentUser.name.split(" ")[0]}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-auto p-8"
          style={{ backgroundColor: "#0f0f14" }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
