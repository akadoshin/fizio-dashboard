import { Users, Dumbbell, TrendingDown, Shield, AlertTriangle } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

/* ─── Colors ─── */
const ACCENT = "#00e5a0";
const CARD = "#1a1a26";
const BORDER = "rgba(255,255,255,0.06)";
const DIM = "#5c5c78";
const TEXT = "#e8e8f0";

/* ─── Mock data ─── */
const mockStats = {
  activeToday: 47,
  totalMembers: 213,
  machinesBusy: 8,
  totalMachines: 15,
  retentionRate: 78,
  churnAlerts: 12,
  attendanceByHour: [
    { hour: "6am", count: 12 },
    { hour: "7am", count: 28 },
    { hour: "8am", count: 35 },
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
  { name: "Carlos Mendoza", lastVisit: 21, email: "carlos.m@gmail.com" },
  { name: "Patricia Soto", lastVisit: 18, email: "pat.soto@gmail.com" },
  { name: "Roberto Luna", lastVisit: 15, email: "rluna@hotmail.com" },
  { name: "Valeria Torres", lastVisit: 14, email: "vtorres@gmail.com" },
  { name: "Andrés Blanco", lastVisit: 12, email: "ablanco@yahoo.com" },
  { name: "Carolina Ríos", lastVisit: 10, email: "crios@gmail.com" },
  { name: "Fernando Díaz", lastVisit: 9, email: "fdiaz@gmail.com" },
  { name: "Lucía Vargas", lastVisit: 8, email: "lvargas@gmail.com" },
];

/* ─── Progress ring ─── */
function ProgressRing({
  pct,
  size = 72,
  stroke = 5,
  color = ACCENT,
}: {
  pct: number;
  size?: number;
  stroke?: number;
  color?: string;
}) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const cx = size / 2;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={cx} cy={cx} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
    </svg>
  );
}

/* ─── Stat card ─── */
function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  iconColor,
  extra,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ElementType;
  iconColor: string;
  extra?: React.ReactNode;
}) {
  return (
    <div
      className="rounded p-5 border flex flex-col gap-3"
      style={{ backgroundColor: CARD, borderColor: BORDER }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: DIM }}>
          {label}
        </span>
        <div className="p-2 rounded" style={{ backgroundColor: iconColor + "18" }}>
          <Icon size={15} style={{ color: iconColor }} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-3xl font-bold" style={{ color: TEXT }}>
            {value}
          </div>
          <div className="text-xs mt-1" style={{ color: DIM }}>
            {sub}
          </div>
        </div>
        {extra}
      </div>
    </div>
  );
}

/* ─── Custom tooltip ─── */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div
        className="px-3 py-2 rounded border text-xs"
        style={{ backgroundColor: "#1e1e2e", borderColor: BORDER, color: TEXT }}
      >
        <div style={{ color: DIM }}>{label}</div>
        <div className="font-bold mt-0.5" style={{ color: ACCENT }}>
          {payload[0].value} personas
        </div>
      </div>
    );
  }
  return null;
};

/* ─── Component ─── */
export default function Dashboard() {
  const machPct = Math.round((mockStats.machinesBusy / mockStats.totalMachines) * 100);

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Subtitle */}
      <p className="text-sm" style={{ color: DIM }}>
        Domingo, 1 de marzo de 2026 — Vista en tiempo real
      </p>

      {/* Metric cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="Miembros activos hoy"
          value={String(mockStats.activeToday)}
          sub={`de ${mockStats.totalMembers} totales`}
          icon={Users}
          iconColor={ACCENT}
        />

        <div
          className="rounded p-5 border flex flex-col gap-3"
          style={{ backgroundColor: CARD, borderColor: BORDER }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: DIM }}>
              Máquinas ocupadas
            </span>
            <div className="p-2 rounded" style={{ backgroundColor: "#3b82f618" }}>
              <Dumbbell size={15} style={{ color: "#3b82f6" }} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold" style={{ color: TEXT }}>
                {machPct}%
              </div>
              <div className="text-xs mt-1" style={{ color: DIM }}>
                {mockStats.machinesBusy}/{mockStats.totalMachines} en uso
              </div>
            </div>
            <div className="relative flex items-center justify-center" style={{ width: 72, height: 72 }}>
              <ProgressRing pct={machPct} color="#3b82f6" />
              <span
                className="absolute text-sm font-bold"
                style={{ color: "#3b82f6" }}
              >
                {machPct}%
              </span>
            </div>
          </div>
        </div>

        <StatCard
          label="Retención del mes"
          value={`${mockStats.retentionRate}%`}
          sub="meta: 80%"
          icon={Shield}
          iconColor="#a855f7"
        />

        <StatCard
          label="Alertas de churn"
          value={String(mockStats.churnAlerts)}
          sub="miembros en riesgo"
          icon={AlertTriangle}
          iconColor="#f59e0b"
        />
      </div>

      {/* Chart + Alert list */}
      <div className="grid grid-cols-3 gap-5">
        {/* Attendance BarChart */}
        <div
          className="col-span-2 rounded border p-6"
          style={{ backgroundColor: CARD, borderColor: BORDER }}
        >
          <div className="mb-5">
            <h2 className="text-sm font-semibold" style={{ color: TEXT }}>
              Asistencia por hora — hoy
            </h2>
            <p className="text-xs mt-0.5" style={{ color: DIM }}>
              Pico máximo a las 7pm
            </p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={mockStats.attendanceByHour}
              barSize={28}
              margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="hour"
                stroke={DIM}
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke={DIM} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
              <Bar dataKey="count" fill={ACCENT} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Churn alerts list */}
        <div
          className="rounded border p-5 flex flex-col"
          style={{ backgroundColor: CARD, borderColor: BORDER }}
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown size={15} style={{ color: "#f59e0b" }} />
            <h2 className="text-sm font-semibold" style={{ color: TEXT }}>
              Sin visita +7 días
            </h2>
            <span
              className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded"
              style={{ backgroundColor: "#f59e0b18", color: "#f59e0b" }}
            >
              {churnAlertList.length}
            </span>
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {churnAlertList.map((a) => (
              <div
                key={a.email}
                className="flex items-center justify-between p-2.5 rounded"
                style={{ backgroundColor: "#0f0f14" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: "#f59e0b18", color: "#f59e0b" }}
                  >
                    {a.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-medium" style={{ color: TEXT }}>
                      {a.name}
                    </div>
                    <div className="text-xs" style={{ color: DIM }}>
                      hace {a.lastVisit} días
                    </div>
                  </div>
                </div>
                <span
                  className="text-xs font-bold"
                  style={{ color: a.lastVisit >= 14 ? "#ef4444" : "#f59e0b" }}
                >
                  {a.lastVisit}d
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
