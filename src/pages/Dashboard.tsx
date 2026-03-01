import { Users, Activity, Dumbbell, AlertTriangle } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { useState } from "react";

/* ─── Mock data ─── */
const mockStats = {
  activeToday: 47,
  totalMembers: 213,
  machinesBusy: 8,
  totalMachines: 15,
  churnAlerts: 12,
  attendanceByHour: [
    { hour: "6am", count: 12 },
    { hour: "7am", count: 28 },
    { hour: "8am", count: 35 },
    { hour: "9am", count: 30 },
    { hour: "12pm", count: 41 },
    { hour: "1pm", count: 38 },
    { hour: "5pm", count: 29 },
    { hour: "6pm", count: 47 },
    { hour: "7pm", count: 52 },
    { hour: "8pm", count: 43 },
    { hour: "9pm", count: 21 },
  ],
};

const churnAlertList = [
  { name: "Carlos Mendoza",  lastVisit: 21, phone: "+573001234567" },
  { name: "Patricia Soto",   lastVisit: 18, phone: "+573006789013" },
  { name: "Roberto Luna",    lastVisit: 15, phone: "+573005678902" },
  { name: "Valeria Torres",  lastVisit: 14, phone: "+573000123456" },
  { name: "Andrés Blanco",   lastVisit: 12, phone: "+573001234568" },
  { name: "Carolina Ríos",   lastVisit: 10, phone: "+573002345679" },
];

/* ─── Avatar colors ─── */
const AVATAR_COLORS = [
  "#00e5a0", "#3b82f6", "#a855f7", "#f59e0b",
  "#ef4444", "#06b6d4", "#84cc16", "#f97316",
];
function nameColor(n: string) {
  let h = 0;
  for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) & 0xffffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}
function initials(n: string) {
  return n.split(" ").slice(0, 2).map((w) => w[0]).join("");
}

/* ─── Progress ring ─── */
function ProgressRing({ pct, size = 56, stroke = 4 }: { pct: number; size?: number; stroke?: number }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const cx = size / 2;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={cx} cy={cx} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <circle
        cx={cx} cy={cx} r={r} fill="none"
        stroke="var(--color-accent)"
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
    </svg>
  );
}

/* ─── Custom bar tooltip ─── */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div
        className="px-3 py-2 rounded text-xs"
        style={{
          background: "#1a1a2e",
          border: "1px solid var(--color-border)",
          color: "var(--color-text)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ color: "var(--color-muted)" }}>{label}</div>
        <div className="font-bold mt-0.5" style={{ color: "var(--color-accent)" }}>
          {payload[0].value} personas
        </div>
      </div>
    );
  }
  return null;
};

/* ─── Stat card ─── */
interface StatCardProps {
  label: string;
  value: React.ReactNode;
  sub: string;
  icon: React.ElementType;
  delta?: { text: string; up: boolean };
  extra?: React.ReactNode;
}

function StatCard({ label, value, sub, icon: Icon, delta, extra }: StatCardProps) {
  return (
    <div className="stat-card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="icon-box">
          <Icon size={16} style={{ color: "var(--color-accent)" }} />
        </div>
        {delta && (
          <span
            className="text-[11px] font-semibold"
            style={{ color: delta.up ? "var(--color-accent)" : "var(--color-danger)" }}
          >
            {delta.up ? "↑" : "↓"} {delta.text}
          </span>
        )}
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div
            className="font-bold leading-none"
            style={{ fontSize: "2rem", color: "var(--color-text)" }}
          >
            {value}
          </div>
          <div className="text-xs mt-1.5" style={{ color: "var(--color-muted)" }}>
            {label}
          </div>
          <div className="text-[11px] mt-0.5" style={{ color: "var(--color-muted)", opacity: 0.7 }}>
            {sub}
          </div>
        </div>
        {extra}
      </div>
    </div>
  );
}

/* ─── Component ─── */
export default function Dashboard() {
  const machPct = Math.round((mockStats.machinesBusy / mockStats.totalMachines) * 100);
  const activePct = Math.round((mockStats.activeToday / mockStats.totalMembers) * 100);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      {/* Subtitle */}
      <p className="text-[13px] flex-shrink-0" style={{ color: "var(--color-muted)" }}>
        Domingo, 1 de marzo de 2026 — Vista en tiempo real
      </p>

      {/* ── Stat cards grid ── */}
      <div
        className="flex-shrink-0"
        style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}
      >
        {/* Total miembros */}
        <StatCard
          icon={Users}
          value="213"
          label="Total miembros"
          sub="+ 8 este mes"
          delta={{ text: "8 este mes", up: true }}
        />

        {/* Activos hoy */}
        <StatCard
          icon={Activity}
          value={`${mockStats.activeToday}`}
          label="Activos hoy"
          sub={`de ${mockStats.totalMembers} totales`}
          delta={{ text: "vs ayer +3", up: true }}
          extra={
            <div className="flex flex-col gap-1.5 w-20 flex-shrink-0">
              <div className="text-[11px] text-right" style={{ color: "var(--color-muted)" }}>
                {activePct}%
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${activePct}%`, background: "var(--color-accent)" }}
                />
              </div>
            </div>
          }
        />

        {/* Ocupación máquinas */}
        <StatCard
          icon={Dumbbell}
          value={`${mockStats.machinesBusy}/${mockStats.totalMachines}`}
          label="Ocupación máquinas"
          sub={`${machPct}% en uso`}
          delta={{ text: "2 vs ayer", up: false }}
          extra={
            <div className="relative flex items-center justify-center" style={{ width: 56, height: 56 }}>
              <ProgressRing pct={machPct} />
              <span
                className="absolute text-[10px] font-bold"
                style={{ color: "var(--color-accent)" }}
              >
                {machPct}%
              </span>
            </div>
          }
        />

        {/* Churn alerts */}
        <StatCard
          icon={AlertTriangle}
          value={String(mockStats.churnAlerts)}
          label="Alertas de churn"
          sub="miembros en riesgo"
          delta={{ text: "3 nuevos", up: false }}
        />
      </div>

      {/* ── Chart + Churn list — fills remaining space ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 16,
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* Attendance BarChart */}
        <div className="card" style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
          <div className="flex items-start justify-between mb-5 flex-shrink-0">
            <div>
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--color-text)" }}>
                Asistencia por hora
              </h2>
              <p className="text-[12px] mt-0.5" style={{ color: "var(--color-muted)" }}>
                Hoy · pico máximo a las 7pm
              </p>
            </div>
            <span
              className="text-[11px] font-medium px-2.5 py-1 rounded"
              style={{ background: "var(--color-accent-dim)", color: "var(--color-accent)" }}
            >
              En vivo
            </span>
          </div>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mockStats.attendanceByHour}
                barSize={24}
                margin={{ top: 0, right: 4, left: -24, bottom: 0 }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                />
                <XAxis
                  dataKey="hour"
                  stroke="var(--color-muted)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--color-muted)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                />
                <Bar
                  dataKey="count"
                  radius={[4, 4, 0, 0]}
                  onMouseEnter={(_, index) => setHoveredBar(index)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {mockStats.attendanceByHour.map((_, index) => (
                    <Cell
                      key={index}
                      fill={hoveredBar === index ? "var(--color-accent)" : "#1e2a3a"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Churn alerts list */}
        <div className="card" style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
          <div className="flex items-center gap-2 mb-4 flex-shrink-0">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--color-text)" }}>
              En riesgo de cancelar
            </h2>
            <span
              className="ml-auto text-[11px] font-bold px-2 py-0.5 rounded badge-red"
            >
              {churnAlertList.length}
            </span>
          </div>

          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
            {churnAlertList.map((a) => {
              const color = nameColor(a.name);
              const ini = initials(a.name);
              const isUrgent = a.lastVisit >= 14;
              return (
                <div
                  key={a.name}
                  className="flex items-center justify-between px-3 py-2.5 rounded card-hover"
                  style={{ background: "var(--color-bg)" }}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-7 h-7 rounded flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                      style={{ background: color + "22", color }}
                    >
                      {ini}
                    </div>
                    <div>
                      <div className="text-[12.5px] font-medium" style={{ color: "var(--color-text)" }}>
                        {a.name}
                      </div>
                      <div className="text-[11px]" style={{ color: "var(--color-muted)" }}>
                        hace {a.lastVisit} días
                      </div>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${a.phone.replace(/\D/g, "")}?text=Hola%20${encodeURIComponent(a.name.split(" ")[0])}%2C%20te%20extra%C3%B1amos%20en%20el%20gym.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium px-2 py-1 rounded transition-all flex-shrink-0"
                    style={{
                      background: isUrgent ? "rgba(255,77,109,0.1)" : "rgba(255,179,71,0.1)",
                      color: isUrgent ? "var(--color-danger)" : "var(--color-warning)",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Contactar
                  </a>
                </div>
              );
            })}
          </div>

          <a
            href="/members"
            className="mt-4 text-[12px] font-medium text-center block flex-shrink-0"
            style={{ color: "var(--color-accent)" }}
          >
            Ver todos →
          </a>
        </div>
      </div>
    </div>
  );
}
