import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Dumbbell,
  Users,
  Settings,
  Activity,
  Bell,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/machines", label: "Machines", icon: Dumbbell },
  { to: "/members", label: "Members", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Layout() {
  return (
    <div className="flex h-screen" style={{ backgroundColor: "#0f0f14", color: "#e2e8f0" }}>
      {/* Sidebar */}
      <aside
        className="w-64 flex flex-col border-r"
        style={{ backgroundColor: "#13131a", borderColor: "#1e1e2e" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b" style={{ borderColor: "#1e1e2e" }}>
          <Activity size={28} style={{ color: "#00e5a0" }} />
          <span className="text-xl font-bold" style={{ color: "#00e5a0" }}>Fizio</span>
          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: "#00e5a020", color: "#00e5a0" }}>
            Admin
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "text-white"
                    : "hover:bg-white/5"
                }`
              }
              style={({ isActive }) =>
                isActive
                  ? { backgroundColor: "#00e5a015", color: "#00e5a0" }
                  : { color: "#94a3b8" }
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t text-xs" style={{ borderColor: "#1e1e2e", color: "#64748b" }}>
          Fizio v0.1.0 · Beta
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header
          className="flex items-center justify-between px-8 py-4 border-b"
          style={{ backgroundColor: "#13131a", borderColor: "#1e1e2e" }}
        >
          <div />
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-lg relative"
              style={{ backgroundColor: "#1e1e2e" }}
            >
              <Bell size={18} style={{ color: "#94a3b8" }} />
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: "#00e5a0" }}
              />
            </button>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ backgroundColor: "#00e5a020", color: "#00e5a0" }}
            >
              G
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
