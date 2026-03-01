import { useState } from "react";
import { Search, MessageSquare, ChevronUp, ChevronDown as ChevronDownIcon } from "lucide-react";

type Risk = "ACTIVO" | "EN_RIESGO" | "INACTIVO";

interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  membership: string;
  lastAccessDays: number;
  visitsThisMonth: number;
  risk: Risk;
  riskScore: number; // 0–100
}

const MEMBERS: Member[] = [
  { id: 1,  name: "Luis Hernández",    email: "lhernandez@gmail.com",  phone: "+573001234567", membership: "Premium",  lastAccessDays: 0,  visitsThisMonth: 18, risk: "ACTIVO",    riskScore: 8  },
  { id: 2,  name: "María González",    email: "mgonzalez@gmail.com",   phone: "+573002345678", membership: "Premium",  lastAccessDays: 1,  visitsThisMonth: 14, risk: "ACTIVO",    riskScore: 12 },
  { id: 3,  name: "Carlos Pérez",      email: "cperez@hotmail.com",    phone: "+573003456789", membership: "Básico",   lastAccessDays: 14, visitsThisMonth: 3,  risk: "INACTIVO",  riskScore: 82 },
  { id: 4,  name: "Ana Ramírez",       email: "aramirez@gmail.com",    phone: "+573004567890", membership: "Estándar", lastAccessDays: 4,  visitsThisMonth: 9,  risk: "EN_RIESGO", riskScore: 55 },
  { id: 5,  name: "Pedro Torres",      email: "ptorres@gmail.com",     phone: "+573005678901", membership: "Premium",  lastAccessDays: 0,  visitsThisMonth: 22, risk: "ACTIVO",    riskScore: 5  },
  { id: 6,  name: "Sofía Morales",     email: "smorales@gmail.com",    phone: "+573006789012", membership: "Básico",   lastAccessDays: 21, visitsThisMonth: 1,  risk: "INACTIVO",  riskScore: 91 },
  { id: 7,  name: "Diego Flores",      email: "dflores@gmail.com",     phone: "+573007890123", membership: "Estándar", lastAccessDays: 2,  visitsThisMonth: 11, risk: "ACTIVO",    riskScore: 18 },
  { id: 8,  name: "Laura Castro",      email: "lcastro@yahoo.com",     phone: "+573008901234", membership: "Básico",   lastAccessDays: 7,  visitsThisMonth: 5,  risk: "EN_RIESGO", riskScore: 62 },
  { id: 9,  name: "Miguel Ángel Ruiz", email: "maruiz@gmail.com",      phone: "+573009012345", membership: "Premium",  lastAccessDays: 0,  visitsThisMonth: 19, risk: "ACTIVO",    riskScore: 9  },
  { id: 10, name: "Valeria Sánchez",   email: "vsanchez@gmail.com",    phone: "+573000123456", membership: "Básico",   lastAccessDays: 18, visitsThisMonth: 2,  risk: "INACTIVO",  riskScore: 87 },
  { id: 11, name: "Andrés Blanco",     email: "ablanco@gmail.com",     phone: "+573001234568", membership: "Estándar", lastAccessDays: 6,  visitsThisMonth: 6,  risk: "EN_RIESGO", riskScore: 58 },
  { id: 12, name: "Carolina Ríos",     email: "crios@hotmail.com",     phone: "+573002345679", membership: "Premium",  lastAccessDays: 1,  visitsThisMonth: 16, risk: "ACTIVO",    riskScore: 14 },
  { id: 13, name: "Fernando Díaz",     email: "fdiaz@gmail.com",       phone: "+573003456790", membership: "Estándar", lastAccessDays: 9,  visitsThisMonth: 4,  risk: "EN_RIESGO", riskScore: 68 },
  { id: 14, name: "Lucía Vargas",      email: "lvargas@gmail.com",     phone: "+573004567891", membership: "Premium",  lastAccessDays: 0,  visitsThisMonth: 21, risk: "ACTIVO",    riskScore: 7  },
  { id: 15, name: "Roberto Luna",      email: "rluna@gmail.com",       phone: "+573005678902", membership: "Básico",   lastAccessDays: 25, visitsThisMonth: 0,  risk: "INACTIVO",  riskScore: 95 },
  { id: 16, name: "Patricia Soto",     email: "psoto@gmail.com",       phone: "+573006789013", membership: "Básico",   lastAccessDays: 16, visitsThisMonth: 2,  risk: "INACTIVO",  riskScore: 80 },
  { id: 17, name: "Camilo Acosta",     email: "cacosta@gmail.com",     phone: "+573007890124", membership: "Estándar", lastAccessDays: 3,  visitsThisMonth: 12, risk: "ACTIVO",    riskScore: 22 },
  { id: 18, name: "Isabella Mora",     email: "imora@gmail.com",       phone: "+573008901235", membership: "Básico",   lastAccessDays: 8,  visitsThisMonth: 4,  risk: "EN_RIESGO", riskScore: 64 },
  { id: 19, name: "Sebastián Cruz",    email: "scruz@gmail.com",       phone: "+573009012346", membership: "Premium",  lastAccessDays: 1,  visitsThisMonth: 17, risk: "ACTIVO",    riskScore: 11 },
  { id: 20, name: "Natalia Herrera",   email: "nherrera@gmail.com",    phone: "+573000123457", membership: "Básico",   lastAccessDays: 31, visitsThisMonth: 0,  risk: "INACTIVO",  riskScore: 98 },
];

/* ─── Helpers ─── */
const AVATAR_COLORS = [
  "#00e5a0","#3b82f6","#a855f7","#f59e0b",
  "#ef4444","#06b6d4","#84cc16","#f97316","#ec4899","#6366f1",
];
function nameColor(n: string) {
  let h = 0;
  for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) & 0xffffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}
function nameInitials(n: string) {
  return n.split(" ").slice(0, 2).map((w) => w[0]).join("");
}
function lastAccessLabel(days: number) {
  if (days === 0) return "Hoy";
  if (days === 1) return "Ayer";
  return `Hace ${days}d`;
}

/** Returns a color interpolated green→yellow→red */
function riskColor(score: number): string {
  if (score < 40) return "var(--color-accent)";
  if (score < 65) return "var(--color-warning)";
  return "var(--color-danger)";
}

type FilterTab = "todos" | "activos" | "en_riesgo" | "inactivos";
type SortKey = "name" | "lastAccessDays" | "visitsThisMonth" | "riskScore" | "membership";
type SortDir = "asc" | "desc";

const TABS: { key: FilterTab; label: string; risk: Risk | null }[] = [
  { key: "todos",     label: "Todos",    risk: null },
  { key: "activos",   label: "Activos",  risk: "ACTIVO" },
  { key: "en_riesgo", label: "En Riesgo",risk: "EN_RIESGO" },
  { key: "inactivos", label: "Inactivos",risk: "INACTIVO" },
];

const MEMBERSHIP_BADGE: Record<string, { bg: string; color: string }> = {
  Premium:  { bg: "rgba(168,85,247,0.12)", color: "#a855f7" },
  Estándar: { bg: "rgba(59,130,246,0.12)", color: "#3b82f6" },
  Básico:   { bg: "rgba(255,255,255,0.06)", color: "#9090a8" },
};

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey; sortDir: SortDir }) {
  if (col !== sortKey) {
    return (
      <span style={{ opacity: 0.25, marginLeft: 4 }}>
        <ChevronDownIcon size={12} />
      </span>
    );
  }
  return sortDir === "asc"
    ? <ChevronUp size={12} style={{ marginLeft: 4, color: "var(--color-accent)" }} />
    : <ChevronDownIcon size={12} style={{ marginLeft: 4, color: "var(--color-accent)" }} />;
}

export default function Members() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<FilterTab>("todos");
  const [sortKey, setSortKey] = useState<SortKey>("riskScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const activeRisk = TABS.find((t) => t.key === tab)?.risk ?? null;

  const filtered = MEMBERS
    .filter((m) => {
      const q = search.toLowerCase();
      const matchSearch = m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q);
      const matchTab = activeRisk === null || m.risk === activeRisk;
      return matchSearch && matchTab;
    })
    .sort((a, b) => {
      let av: any = a[sortKey];
      let bv: any = b[sortKey];
      if (typeof av === "string") av = av.toLowerCase();
      if (typeof bv === "string") bv = bv.toLowerCase();
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function ThCell({ label, col }: { label: string; col: SortKey }) {
    return (
      <th
        onClick={() => handleSort(col)}
        style={{ cursor: "pointer", userSelect: "none", whiteSpace: "nowrap" }}
      >
        <span style={{ display: "inline-flex", alignItems: "center" }}>
          {label}
          <SortIcon col={col} sortKey={sortKey} sortDir={sortDir} />
        </span>
      </th>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      {/* subtitle + count */}
      <p className="text-[13px] flex-shrink-0" style={{ color: "var(--color-muted)" }}>
        {MEMBERS.length} miembros registrados
      </p>

      {/* ── Filters row ── */}
      <div className="flex items-center gap-3 flex-wrap flex-shrink-0">
        {/* Search */}
        <div className="search-input-wrap">
          <Search size={14} style={{ color: "var(--color-muted)", flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Chip filters */}
        <div className="flex gap-1.5">
          {TABS.map(({ key, label, risk }) => {
            const count = risk === null
              ? MEMBERS.length
              : MEMBERS.filter((m) => m.risk === risk).length;
            return (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`chip${tab === key ? " active" : ""}`}
              >
                {label}
                <span className="ml-1 opacity-50">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Result count */}
        <span className="text-[12px] ml-auto" style={{ color: "var(--color-muted)" }}>
          Mostrando <strong style={{ color: "var(--color-text)" }}>{filtered.length}</strong> de {MEMBERS.length} miembros
        </span>
      </div>

      {/* ── Table — scrollable, fills remaining space ── */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          borderRadius: 12,
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
      >
        <table className="data-table">
          <thead>
            <tr>
              <ThCell label="Miembro" col="name" />
              <ThCell label="Membresía" col="membership" />
              <ThCell label="Última visita" col="lastAccessDays" />
              <ThCell label="Visitas / mes" col="visitsThisMonth" />
              <ThCell label="Risk Score" col="riskScore" />
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const color = nameColor(m.name);
              const ini = nameInitials(m.name);
              const risk = riskColor(m.riskScore);
              const mem = MEMBERSHIP_BADGE[m.membership] ?? MEMBERSHIP_BADGE["Básico"];

              return (
                <tr key={m.id}>
                  {/* Avatar + name */}
                  <td>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: color + "22", color }}
                      >
                        {ini}
                      </div>
                      <div>
                        <div className="font-medium text-[13.5px]" style={{ color: "var(--color-text)" }}>
                          {m.name}
                        </div>
                        <div className="text-[11px] mt-0.5" style={{ color: "var(--color-muted)" }}>
                          {m.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Membership */}
                  <td>
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded"
                      style={{ background: mem.bg, color: mem.color }}
                    >
                      {m.membership}
                    </span>
                  </td>

                  {/* Last visit */}
                  <td>
                    <span
                      className="text-[12.5px]"
                      style={{
                        color: m.lastAccessDays === 0
                          ? "var(--color-accent)"
                          : m.lastAccessDays > 7
                          ? "var(--color-danger)"
                          : "var(--color-muted)",
                      }}
                    >
                      {lastAccessLabel(m.lastAccessDays)}
                    </span>
                  </td>

                  {/* Visits */}
                  <td>
                    <span className="text-[13px] font-semibold" style={{ color: "var(--color-text)" }}>
                      {m.visitsThisMonth}
                    </span>
                    <span className="text-[11px] ml-1" style={{ color: "var(--color-muted)" }}>
                      visitas
                    </span>
                  </td>

                  {/* Risk score */}
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="risk-bar-track">
                        <div
                          className="risk-bar-fill"
                          style={{ width: `${m.riskScore}%`, background: risk }}
                        />
                      </div>
                      <span className="text-[12px] font-semibold w-8" style={{ color: risk }}>
                        {m.riskScore}%
                      </span>
                    </div>
                  </td>

                  {/* Action */}
                  <td>
                    <a
                      href={`https://wa.me/${m.phone.replace(/\D/g, "")}?text=Hola%20${encodeURIComponent(m.name.split(" ")[0])}%2C%20te%20escribimos%20desde%20Fizio.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 w-fit px-2.5 py-1.5 rounded text-[12px] font-medium transition-all hover:bg-white/5"
                      style={{
                        border: "1px solid var(--color-border)",
                        color: "var(--color-muted)",
                      }}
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
                <td
                  colSpan={6}
                  className="text-center py-12 text-[13px]"
                  style={{ color: "var(--color-muted)" }}
                >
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
