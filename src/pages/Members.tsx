import { useState } from "react";
import { Search, MessageSquare } from "lucide-react";

const CARD = "#1a1a26";
const BORDER = "rgba(255,255,255,0.06)";
const DIM = "#5c5c78";
const TEXT = "#e8e8f0";

type Risk = "ACTIVO" | "EN_RIESGO" | "INACTIVO";

interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  lastAccessDays: number; // days ago (0 = today)
  visitsThisMonth: number;
  risk: Risk;
}

const MEMBERS: Member[] = [
  { id: 1, name: "Luis Hernández", email: "lhernandez@gmail.com", phone: "+573001234567", lastAccessDays: 0, visitsThisMonth: 18, risk: "ACTIVO" },
  { id: 2, name: "María González", email: "mgonzalez@gmail.com", phone: "+573002345678", lastAccessDays: 1, visitsThisMonth: 14, risk: "ACTIVO" },
  { id: 3, name: "Carlos Pérez", email: "cperez@hotmail.com", phone: "+573003456789", lastAccessDays: 14, visitsThisMonth: 3, risk: "INACTIVO" },
  { id: 4, name: "Ana Ramírez", email: "aramirez@gmail.com", phone: "+573004567890", lastAccessDays: 4, visitsThisMonth: 9, risk: "EN_RIESGO" },
  { id: 5, name: "Pedro Torres", email: "ptorres@gmail.com", phone: "+573005678901", lastAccessDays: 0, visitsThisMonth: 22, risk: "ACTIVO" },
  { id: 6, name: "Sofía Morales", email: "smorales@gmail.com", phone: "+573006789012", lastAccessDays: 21, visitsThisMonth: 1, risk: "INACTIVO" },
  { id: 7, name: "Diego Flores", email: "dflores@gmail.com", phone: "+573007890123", lastAccessDays: 2, visitsThisMonth: 11, risk: "ACTIVO" },
  { id: 8, name: "Laura Castro", email: "lcastro@yahoo.com", phone: "+573008901234", lastAccessDays: 7, visitsThisMonth: 5, risk: "EN_RIESGO" },
  { id: 9, name: "Miguel Ángel Ruiz", email: "maruiz@gmail.com", phone: "+573009012345", lastAccessDays: 0, visitsThisMonth: 19, risk: "ACTIVO" },
  { id: 10, name: "Valeria Sánchez", email: "vsanchez@gmail.com", phone: "+573000123456", lastAccessDays: 18, visitsThisMonth: 2, risk: "INACTIVO" },
  { id: 11, name: "Andrés Blanco", email: "ablanco@gmail.com", phone: "+573001234568", lastAccessDays: 6, visitsThisMonth: 6, risk: "EN_RIESGO" },
  { id: 12, name: "Carolina Ríos", email: "crios@hotmail.com", phone: "+573002345679", lastAccessDays: 1, visitsThisMonth: 16, risk: "ACTIVO" },
  { id: 13, name: "Fernando Díaz", email: "fdiaz@gmail.com", phone: "+573003456790", lastAccessDays: 9, visitsThisMonth: 4, risk: "EN_RIESGO" },
  { id: 14, name: "Lucía Vargas", email: "lvargas@gmail.com", phone: "+573004567891", lastAccessDays: 0, visitsThisMonth: 21, risk: "ACTIVO" },
  { id: 15, name: "Roberto Luna", email: "rluna@gmail.com", phone: "+573005678902", lastAccessDays: 25, visitsThisMonth: 0, risk: "INACTIVO" },
  { id: 16, name: "Patricia Soto", email: "psoto@gmail.com", phone: "+573006789013", lastAccessDays: 16, visitsThisMonth: 2, risk: "INACTIVO" },
  { id: 17, name: "Camilo Acosta", email: "cacosta@gmail.com", phone: "+573007890124", lastAccessDays: 3, visitsThisMonth: 12, risk: "ACTIVO" },
  { id: 18, name: "Isabella Mora", email: "imora@gmail.com", phone: "+573008901235", lastAccessDays: 8, visitsThisMonth: 4, risk: "EN_RIESGO" },
  { id: 19, name: "Sebastián Cruz", email: "scruz@gmail.com", phone: "+573009012346", lastAccessDays: 1, visitsThisMonth: 17, risk: "ACTIVO" },
  { id: 20, name: "Natalia Herrera", email: "nherrera@gmail.com", phone: "+573000123457", lastAccessDays: 31, visitsThisMonth: 0, risk: "INACTIVO" },
];

const RISK_CFG: Record<Risk, { color: string; bg: string; label: string }> = {
  ACTIVO: { color: "#00e5a0", bg: "#00e5a018", label: "ACTIVO" },
  EN_RIESGO: { color: "#f59e0b", bg: "#f59e0b18", label: "EN RIESGO" },
  INACTIVO: { color: "#ef4444", bg: "#ef444418", label: "INACTIVO" },
};

/* Color palette for avatars based on name hash */
const AVATAR_COLORS = [
  "#00e5a0", "#3b82f6", "#a855f7", "#f59e0b", "#ef4444",
  "#06b6d4", "#84cc16", "#f97316", "#ec4899", "#6366f1",
];

function nameColor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function lastAccessLabel(days: number) {
  if (days === 0) return "Hoy";
  if (days === 1) return "Ayer";
  return `Hace ${days} días`;
}

type FilterTab = "todos" | "activos" | "en_riesgo" | "inactivos";

const TABS: { key: FilterTab; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "activos", label: "Activos" },
  { key: "en_riesgo", label: "En riesgo" },
  { key: "inactivos", label: "Inactivos" },
];

export default function Members() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<FilterTab>("todos");

  const tabToRisk: Record<FilterTab, Risk | null> = {
    todos: null,
    activos: "ACTIVO",
    en_riesgo: "EN_RIESGO",
    inactivos: "INACTIVO",
  };

  const filtered = MEMBERS.filter((m) => {
    const q = search.toLowerCase();
    const matchSearch = m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q);
    const risk = tabToRisk[tab];
    const matchTab = risk === null || m.risk === risk;
    return matchSearch && matchTab;
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <p className="text-sm" style={{ color: DIM }}>
        {MEMBERS.length} miembros registrados
      </p>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* Search */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded border"
          style={{ backgroundColor: CARD, borderColor: BORDER, minWidth: 240 }}
        >
          <Search size={14} style={{ color: DIM }} />
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-sm flex-1"
            style={{ color: TEXT }}
          />
        </div>

        {/* Tab filters */}
        <div className="flex gap-1">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="px-3 py-1.5 rounded text-xs font-medium transition-all"
              style={
                tab === key
                  ? { backgroundColor: "#00e5a0", color: "#0a0a0f" }
                  : { backgroundColor: "rgba(255,255,255,0.05)", color: DIM }
              }
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div
        className="rounded border overflow-hidden"
        style={{ backgroundColor: CARD, borderColor: BORDER }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
              {["Miembro", "Último acceso", "Visitas/mes", "Estado", "Contactar"].map((h) => (
                <th
                  key={h}
                  className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: DIM }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const risk = RISK_CFG[m.risk];
              const color = nameColor(m.name);
              const initials = m.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("");
              return (
                <tr
                  key={m.id}
                  className="border-b transition-colors hover:bg-white/[0.02]"
                  style={{ borderColor: BORDER }}
                >
                  {/* Avatar + name */}
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ backgroundColor: color + "25", color }}
                      >
                        {initials}
                      </div>
                      <div>
                        <div className="font-medium" style={{ color: TEXT }}>
                          {m.name}
                        </div>
                        <div className="text-xs" style={{ color: DIM }}>
                          {m.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Last access */}
                  <td className="px-5 py-3 text-xs" style={{ color: m.lastAccessDays > 7 ? "#ef4444" : "#9090a8" }}>
                    {lastAccessLabel(m.lastAccessDays)}
                  </td>

                  {/* Visits */}
                  <td className="px-5 py-3 text-xs font-semibold" style={{ color: TEXT }}>
                    {m.visitsThisMonth}
                    <span className="font-normal ml-1" style={{ color: DIM }}>visitas</span>
                  </td>

                  {/* Risk badge */}
                  <td className="px-5 py-3">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded tracking-wide"
                      style={{ backgroundColor: risk.bg, color: risk.color }}
                    >
                      {risk.label}
                    </span>
                  </td>

                  {/* Contactar */}
                  <td className="px-5 py-3">
                    <a
                      href={`https://wa.me/${m.phone.replace(/\D/g, "")}?text=Hola%20${encodeURIComponent(m.name.split(" ")[0])}%2C%20te%20escribimos%20desde%20FitnessHub%20Pro.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded border transition-all hover:bg-white/5 w-fit"
                      style={{ borderColor: BORDER, color: DIM }}
                    >
                      <MessageSquare size={12} />
                      Contactar
                    </a>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-sm" style={{ color: DIM }}>
                  No se encontraron miembros
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
