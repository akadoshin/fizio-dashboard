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

/* ─── Attendance data — todas las horas ─── */
const attendance = [
  { h: "6am",  n: 12 }, { h: "7am",  n: 28 }, { h: "8am",  n: 35 },
  { h: "9am",  n: 29 }, { h: "10am", n: 18 }, { h: "11am", n: 22 },
  { h: "12pm", n: 41 }, { h: "1pm",  n: 38 }, { h: "2pm",  n: 20 },
  { h: "3pm",  n: 15 }, { h: "4pm",  n: 24 }, { h: "5pm",  n: 29 },
  { h: "6pm",  n: 47 }, { h: "7pm",  n: 52 }, { h: "8pm",  n: 43 },
  { h: "9pm",  n: 21 },
];

const churnAlertList = [
  { name: "Carlos Mendoza", lastVisit: 21, phone: "+573001234567" },
  { name: "Patricia Soto",  lastVisit: 18, phone: "+573006789013" },
  { name: "Roberto Luna",   lastVisit: 15, phone: "+573005678902" },
  { name: "Valeria Torres", lastVisit: 14, phone: "+573000123456" },
  { name: "Andrés Blanco",  lastVisit: 12, phone: "+573001234568" },
  { name: "Carolina Ríos",  lastVisit: 10, phone: "+573002345679" },
];

function initials(n: string) {
  return n.split(" ").slice(0, 2).map((w) => w[0]).join("");
}

/* ─── Custom tooltip ─── */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div
        style={{
          background: "var(--bg-raised)",
          border: "1px solid var(--border)",
          borderRadius: "var(--r-md)",
          padding: "8px 12px",
          fontSize: 12,
          color: "var(--text-primary)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ color: "var(--text-secondary)", marginBottom: 2 }}>{label}</div>
        <div style={{ fontWeight: 700, color: "var(--brand)" }}>
          {payload[0].value} personas
        </div>
      </div>
    );
  }
  return null;
};

/* ─── Unified KPI card ─── */
interface KpiCardProps {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  value: string;
  label: string;
  deltaText: string;
  deltaDir: "up" | "down" | "neutral";
  subtext: string;
}

function KpiCard({ icon: Icon, iconBg, iconColor, value, label, deltaText, deltaDir, subtext }: KpiCardProps) {
  return (
    <div className="kpi-card">
      {/* Top row: icon + delta */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div className="kpi-icon-wrap" style={{ background: iconBg }}>
          <Icon size={18} color={iconColor} />
        </div>
        <span className={`kpi-delta ${deltaDir}`}>{deltaText}</span>
      </div>

      {/* Value + label */}
      <div>
        <div className="kpi-value">{value}</div>
        <div className="kpi-label" style={{ marginTop: 4 }}>{label}</div>
      </div>

      {/* Divider */}
      <div className="divider" />

      {/* Subtext */}
      <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>{subtext}</div>
    </div>
  );
}

/* ─── Dashboard ─── */
export default function Dashboard() {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>

      {/* ── KPI Cards grid ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          flexShrink: 0,
        }}
      >
        <KpiCard
          icon={Users}
          iconBg="var(--brand-dim)"
          iconColor="var(--brand)"
          value="213"
          label="TOTAL MIEMBROS"
          deltaText="↑ +8 este mes"
          deltaDir="up"
          subtext="8 nuevos este mes"
        />
        <KpiCard
          icon={Activity}
          iconBg="rgba(96,165,250,0.1)"
          iconColor="var(--info)"
          value="47"
          label="ACTIVOS HOY"
          deltaText="↑ +3 vs ayer"
          deltaDir="up"
          subtext="22% del total"
        />
        <KpiCard
          icon={Dumbbell}
          iconBg="var(--neutral-bg)"
          iconColor="var(--neutral)"
          value="53%"
          label="OCUPACIÓN MÁQUINAS"
          deltaText="8 de 15"
          deltaDir="neutral"
          subtext="8 máquinas en uso ahora"
        />
        <KpiCard
          icon={AlertTriangle}
          iconBg="var(--danger-bg)"
          iconColor="var(--danger)"
          value="12"
          label="EN RIESGO DE CANCELAR"
          deltaText="↑ 3 nuevos"
          deltaDir="down"
          subtext="Llevan +7 días sin venir"
        />
      </div>

      {/* ── Chart + Churn list ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 16,
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* Attendance chart */}
        <div className="card" style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
          {/* Card header */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20, flexShrink: 0 }}>
            <div>
              <h2 style={{ fontSize: "var(--text-md)", fontWeight: 600, color: "var(--text-primary)" }}>
                Asistencia por hora
              </h2>
              <p style={{ fontSize: 12, marginTop: 2, color: "var(--text-secondary)" }}>
                Hoy · pico máximo a las 7pm
              </p>
            </div>
            {/* En vivo badge — inside card header */}
            <span className="badge badge-success">
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "var(--success)",
                display: "inline-block",
                animation: "pulse-dot 1.4s ease-in-out infinite",
              }} />
              En vivo
            </span>
          </div>

          {/* Chart */}
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={attendance}
                barSize={18}
                margin={{ top: 0, right: 4, left: -24, bottom: 0 }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                />
                <XAxis
                  dataKey="h"
                  stroke="var(--text-secondary)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--text-secondary)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                />
                <Bar
                  dataKey="n"
                  radius={[4, 4, 0, 0]}
                  onMouseEnter={(_: any, index: number) => setHoveredBar(index)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {attendance.map((_, index) => (
                    <Cell
                      key={index}
                      fill={
                        hoveredBar === index
                          ? "var(--brand)"
                          : "rgba(0,229,160,0.18)"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Churn alert list */}
        <div className="card" style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, flexShrink: 0 }}>
            <h2 style={{ fontSize: "var(--text-md)", fontWeight: 600, color: "var(--text-primary)" }}>
              En riesgo de cancelar
            </h2>
            <span className="badge badge-danger" style={{ marginLeft: "auto" }}>
              {churnAlertList.length}
            </span>
          </div>

          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
            {churnAlertList.map((a) => {
              const ini = initials(a.name);
              const isUrgent = a.lastVisit >= 14;
              return (
                <div
                  key={a.name}
                  className="card-hover"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "10px 12px", borderRadius: "var(--r-md)",
                    background: "var(--bg)", border: "1px solid var(--border)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {/* Avatar — brand color, consistent */}
                    <div
                      className="avatar avatar-brand"
                      style={{ width: 28, height: 28, fontSize: 10 }}
                    >
                      {ini}
                    </div>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--text-primary)" }}>
                        {a.name}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>
                        hace {a.lastVisit} días
                      </div>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${a.phone.replace(/\D/g, "")}?text=Hola%20${encodeURIComponent(a.name.split(" ")[0])}%2C%20te%20extra%C3%B1amos%20en%20el%20gym.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-xs ${isUrgent ? "btn-danger-ghost" : "btn-ghost"}`}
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
            style={{
              marginTop: 16, fontSize: 12, fontWeight: 500,
              textAlign: "center", display: "block", flexShrink: 0,
              color: "var(--brand)", textDecoration: "none",
            }}
          >
            Ver todos →
          </a>
        </div>
      </div>
    </div>
  );
}
