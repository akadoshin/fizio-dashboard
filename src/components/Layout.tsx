import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Dumbbell,
  Users,
  Settings,
  BarChart2,
  Bell,
  Building2,
  LogOut,
} from "lucide-react";
import { useStore } from "../store/useStore";

const navItems = [
  { to: "/dashboard",  label: "Dashboard",       icon: LayoutDashboard },
  { to: "/machines",   label: "Máquinas",         icon: Dumbbell },
  { to: "/members",    label: "Miembros",         icon: Users },
  { to: "/analytics",  label: "Analytics",        icon: BarChart2 },
  { to: "/settings",   label: "Configuración",    icon: Settings },
];

const pageTitles: Record<string, string> = {
  "/dashboard":  "Dashboard",
  "/machines":   "Mapa de Máquinas",
  "/members":    "Gestión de Miembros",
  "/analytics":  "Analytics",
  "/settings":   "Configuración",
};

export default function Layout() {
  const location = useLocation();
  const { gymInfo, currentUser, notificationCount, clearNotifications } = useStore();
  const pageTitle = pageTitles[location.pathname] ?? "Fizio Admin";

  const initials = currentUser.initials;

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}
    >
      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col flex-shrink-0"
        style={{
          width: 220,
          backgroundColor: "var(--color-surface)",
          borderRight: "1px solid var(--color-border)",
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-2.5 px-5 py-5"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <span
            className="text-xl tracking-tight"
            style={{ fontWeight: 800, color: "var(--color-text)" }}
          >
            Fi<span style={{ color: "var(--color-accent)" }}>zio</span>
          </span>
          <span
            className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
            style={{ backgroundColor: "var(--color-accent-dim)", color: "var(--color-accent)" }}
          >
            Admin
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div
          className="px-4 py-4"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <div
              className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "var(--color-accent-dim)" }}
            >
              <Building2 size={13} style={{ color: "var(--color-accent)" }} />
            </div>
            <div className="min-w-0">
              <div
                className="text-xs font-semibold truncate"
                style={{ color: "var(--color-text)" }}
              >
                {gymInfo.name}
              </div>
              <div className="text-[11px] truncate" style={{ color: "var(--color-muted)" }}>
                {gymInfo.location}
              </div>
            </div>
          </div>

          <button
            className="flex items-center gap-2 text-[11px] w-full px-2 py-1.5 rounded transition-all hover:bg-white/5"
            style={{ color: "var(--color-muted)" }}
          >
            <LogOut size={12} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header
          className="flex items-center justify-between px-8 flex-shrink-0"
          style={{
            height: 56,
            backgroundColor: "var(--color-surface)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <h1
            className="text-[14px] font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            {pageTitle}
          </h1>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button
              onClick={clearNotifications}
              className="relative p-2 rounded transition-all hover:bg-white/5"
            >
              <Bell size={16} style={{ color: "var(--color-muted)" }} />
              {notificationCount > 0 && (
                <span
                  className="absolute top-1 right-1 text-[9px] font-bold min-w-[14px] h-3.5 flex items-center justify-center rounded-full px-0.5"
                  style={{ backgroundColor: "var(--color-accent)", color: "#0a0a0f" }}
                >
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Avatar + name */}
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded flex items-center justify-center text-[11px] font-bold"
                style={{ backgroundColor: "var(--color-accent-dim)", color: "var(--color-accent)" }}
              >
                {initials}
              </div>
              <span className="text-[13px]" style={{ color: "var(--color-muted)" }}>
                {currentUser.name.split(" ")[0]}
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-hidden p-8"
          style={{
            backgroundColor: "var(--color-bg)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
