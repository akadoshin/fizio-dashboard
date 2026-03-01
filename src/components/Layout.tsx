import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Dumbbell,
  Users,
  Settings,
  BarChart2,
  Bell,
  LogOut,
} from "lucide-react";
import { useStore } from "../store/useStore";

const navItems = [
  { to: "/dashboard", label: "Dashboard",      icon: LayoutDashboard },
  { to: "/machines",  label: "Máquinas",        icon: Dumbbell },
  { to: "/members",   label: "Miembros",        icon: Users },
  { to: "/analytics", label: "Analytics",       icon: BarChart2 },
  { to: "/settings",  label: "Configuración",   icon: Settings },
];

const pageTitles: Record<string, { title: string; sub: string }> = {
  "/dashboard":  { title: "Dashboard",             sub: "Vista general en tiempo real" },
  "/machines":   { title: "Mapa de Máquinas",      sub: "Estado actual del equipo" },
  "/members":    { title: "Gestión de Miembros",   sub: "Todos los miembros registrados" },
  "/analytics":  { title: "Analytics",             sub: "Métricas y tendencias" },
  "/settings":   { title: "Configuración",         sub: "Preferencias del gimnasio" },
};

export default function Layout() {
  const location = useLocation();
  const { gymInfo, currentUser, notificationCount, clearNotifications } = useStore();
  const page = pageTitles[location.pathname] ?? { title: "Fizio", sub: "" };
  const initials = currentUser.initials;

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: "var(--bg)",
        color: "var(--text-primary)",
      }}
    >
      {/* ─── Sidebar ─── */}
      <aside
        style={{
          width: 224,
          flexShrink: 0,
          backgroundColor: "var(--bg-card)",
          borderRight: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "20px 20px 18px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.5px", color: "var(--text-primary)" }}>
            Fi<span style={{ color: "var(--brand)" }}>zio</span>
          </span>
          <span style={{
            fontSize: "var(--text-xs)", fontWeight: 600,
            padding: "2px 6px", borderRadius: "var(--r-sm)",
            background: "var(--neutral-bg)", color: "var(--neutral)",
            marginLeft: 2,
          }}>
            Pro
          </span>
        </div>

        {/* Nav */}
        <nav
          style={{
            flex: 1,
            padding: "12px 10px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              <Icon size={18} strokeWidth={1.5} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Divider before footer */}
        <div className="divider" style={{ margin: "0 10px" }} />

        {/* Gym footer */}
        <div style={{ padding: "12px 16px 6px" }}>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)", marginBottom: 2, fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>
            Gimnasio
          </p>
          <p style={{
            fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)",
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          }}>
            {gymInfo.name}
          </p>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
            {gymInfo.location}
          </p>
        </div>

        {/* Logout */}
        <div style={{ padding: "8px 10px 12px" }}>
          <button
            style={{
              display: "flex", alignItems: "center", gap: 8,
              width: "100%", padding: "7px 10px", borderRadius: "var(--r-md)",
              background: "transparent", border: "none", cursor: "pointer",
              fontSize: "var(--text-xs)", color: "var(--text-secondary)",
              transition: "background 0.15s, color 0.15s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-hover)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-secondary)";
            }}
          >
            <LogOut size={14} strokeWidth={1.5} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* ─── Main area ─── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden" }}>

        {/* Header */}
        <header
          style={{
            height: 60,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 32px",
            backgroundColor: "var(--bg-card)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          {/* Page title */}
          <div>
            <h1 style={{ fontSize: "var(--text-lg)", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.2 }}>
              {page.title}
            </h1>
            {page.sub && (
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)", marginTop: 1 }}>
                {page.sub}
              </p>
            )}
          </div>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Notification bell */}
            <button
              onClick={clearNotifications}
              style={{
                position: "relative", padding: 8, borderRadius: "var(--r-md)",
                background: "transparent", border: "1px solid var(--border)",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-hover)"}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = "transparent"}
            >
              <Bell size={16} strokeWidth={1.5} style={{ color: "var(--text-secondary)" }} />
              {notificationCount > 0 && (
                <span
                  style={{
                    position: "absolute", top: 4, right: 4,
                    fontSize: 9, fontWeight: 700,
                    minWidth: 14, height: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    borderRadius: "50%", padding: "0 2px",
                    backgroundColor: "var(--danger)", color: "#fff",
                  }}
                >
                  {notificationCount}
                </span>
              )}
            </button>

            {/* User chip */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                className="avatar avatar-brand"
                style={{ width: 30, height: 30, fontSize: 11 }}
              >
                {initials}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{
                  fontSize: "var(--text-sm)", fontWeight: 500, color: "var(--text-primary)",
                  maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>
                  {currentUser.name}
                </div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
                  {currentUser.role}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main
          style={{
            flex: 1,
            overflow: "hidden",
            padding: 28,
            backgroundColor: "var(--bg)",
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
