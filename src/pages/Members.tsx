import { useState } from "react";
import { Search, MessageSquare, ChevronUp, ChevronDown as ChevronDownIcon, UserPlus } from "lucide-react";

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
function nameInitials(n: string) {
  return n.split(" ").slice(0, 2).map((w) => w[0]).join("");
}

function lastAccessLabel(days: number) {
  if (days === 0) return "Hoy";
  if (days === 1) return "Ayer";
  return `Hace ${days}d`;
}

/** Color of last visit cell based on recency */
function lastVisitColor(days: number): string {
  if (days <= 7)  return "var(--success)";
  if (days <= 14) return "var(--text-secondary)";
  if (days <= 21) return "var(--warning)";
  return "var(--danger)";
}

/** Color of risk bar fill */
function riskColor(score: number): string {
  if (score < 40) return "var(--success)";
  if (score < 65) return "var(--warning)";
  return "var(--danger)";
}

const MEMBERSHIP_BADGE: Record<string, { bg: string; color: string }> = {
  Premium:  { bg: "rgba(168,85,247,0.12)",   color: "#a855f7" },
  Estándar: { bg: "rgba(96,165,250,0.12)",   color: "var(--info)" },
  Básico:   { bg: "var(--neutral-bg)",        color: "var(--neutral)" },
};

type FilterTab = "todos" | "activos" | "en_riesgo" | "inactivos";
type SortKey   = "name" | "lastAccessDays" | "visitsThisMonth" | "riskScore" | "membership";
type SortDir   = "asc" | "desc";

const TABS: { key: FilterTab; label: string; risk: Risk | null }[] = [
  { key: "todos",     label: "Todos",      risk: null },
  { key: "activos",   label: "Activos",    risk: "ACTIVO" },
  { key: "en_riesgo", label: "En Riesgo",  risk: "EN_RIESGO" },
  { key: "inactivos", label: "Inactivos",  risk: "INACTIVO" },
];

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey; sortDir: SortDir }) {
  if (col !== sortKey) {
    return <span style={{ opacity: 0.25, marginLeft: 4 }}><ChevronDownIcon size={12} /></span>;
  }
  return sortDir === "asc"
    ? <ChevronUp    size={12} style={{ marginLeft: 4, color: "var(--brand)" }} />
    : <ChevronDownIcon size={12} style={{ marginLeft: 4, color: "var(--brand)" }} />;
}

export default function Members() {
  const [search, setSearch]   = useState("");
  const [tab, setTab]         = useState<FilterTab>("todos");
  const [sortKey, setSortKey] = useState<SortKey>("riskScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const activeRisk = TABS.find((t) => t.key === tab)?.risk ?? null;

  const filtered = MEMBERS
    .filter((m) => {
      const q = search.toLowerCase();
      const matchSearch = m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q);
      const matchTab    = activeRisk === null || m.risk === activeRisk;
      return matchSearch && matchTab;
    })
    .sort((a, b) => {
      let av: any = a[sortKey];
      let bv: any = b[sortKey];
      if (typeof av === "string") av = av.toLowerCase();
      if (typeof bv === "string") bv = bv.toLowerCase();
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ?  1 : -1;
      return 0;
    });

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  }

  function ThCell({ label, col }: { label: string; col: SortKey }) {
    return (
      <th onClick={() => handleSort(col)}>
        <span style={{ display: "inline-flex", alignItems: "center" }}>
          {label}
          <SortIcon col={col} sortKey={sortKey} sortDir={sortDir} />
        </span>
      </th>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>

      {/* ── Page header row ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          {MEMBERS.length} miembros registrados
        </p>
        <button className="btn btn-primary btn-sm">
          <UserPlus size={14} />
          Agregar miembro
        </button>
      </div>

      {/* ── Filters row ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", flexShrink: 0 }}>
        {/* Search */}
        <div className="search-input-wrap">
          <Search size={14} style={{ color: "var(--text-secondary)", flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Chip filters */}
        <div style={{ display: "flex", gap: 6 }}>
          {TABS.map(({ key, label, risk }) => {
            const count = risk === null ? MEMBERS.length : MEMBERS.filter((m) => m.risk === risk).length;
            return (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`chip${tab === key ? " active" : ""}`}
              >
                {label}
                <span style={{ marginLeft: 4, opacity: 0.5 }}>{count}</span>
              </button>
            );
          })}
        </div>

        <span style={{ fontSize: 12, marginLeft: "auto", color: "var(--text-secondary)" }}>
          Mostrando <strong style={{ color: "var(--text-primary)" }}>{filtered.length}</strong> de {MEMBERS.length}
        </span>
      </div>

      {/* ── Table ── */}
      <div
        style={{
          flex: 1, minHeight: 0, overflowY: "auto",
          borderRadius: "var(--r-lg)",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
        }}
      >
        <table className="data-table">
          <thead>
            <tr>
              <ThCell label="Miembro"       col="name" />
              <ThCell label="Membresía"     col="membership" />
              <ThCell label="Última visita" col="lastAccessDays" />
              <ThCell label="Visitas / mes" col="visitsThisMonth" />
              <ThCell label="Riesgo"        col="riskScore" />
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const ini  = nameInitials(m.name);
              const risk = riskColor(m.riskScore);
              const mem  = MEMBERSHIP_BADGE[m.membership] ?? MEMBERSHIP_BADGE["Básico"];

              return (
                <tr key={m.id}>
                  {/* Avatar + name */}
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      {/* Brand-colored avatar — consistent, no random colors */}
                      <div
                        className="avatar avatar-brand"
                        style={{ width: 32, height: 32, borderRadius: 8, fontSize: 11 }}
                      >
                        {ini}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13.5, color: "var(--text-primary)" }}>
                          {m.name}
                        </div>
                        <div style={{ fontSize: 11, marginTop: 1, color: "var(--text-secondary)" }}>
                          {m.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Membership badge */}
                  <td>
                    <span
                      className="badge"
                      style={{ background: mem.bg, color: mem.color }}
                    >
                      {m.membership}
                    </span>
                  </td>

                  {/* Last visit — color based on days */}
                  <td>
                    <span style={{ fontSize: 12.5, color: lastVisitColor(m.lastAccessDays) }}>
                      {lastAccessLabel(m.lastAccessDays)}
                    </span>
                  </td>

                  {/* Visits this month */}
                  <td>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
                      {m.visitsThisMonth}
                    </span>
                    <span style={{ fontSize: 11, marginLeft: 4, color: "var(--text-secondary)" }}>
                      {m.visitsThisMonth === 1 ? "visita" : "visitas"}
                    </span>
                  </td>

                  {/* Risk score */}
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="risk-bar-track">
                        <div
                          className="risk-bar-fill"
                          style={{ width: `${m.riskScore}%`, background: risk }}
                        />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, width: 32, color: risk }}>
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
                      className="btn btn-ghost btn-xs"
                      style={{ display: "inline-flex", alignItems: "center", gap: 4, textDecoration: "none" }}
                    >
                      <MessageSquare size={11} />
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
                  style={{ textAlign: "center", padding: "48px 0", fontSize: 13, color: "var(--text-secondary)" }}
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
