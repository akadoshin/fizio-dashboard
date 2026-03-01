import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const CARD = "#1a1a26";
const BORDER = "rgba(255,255,255,0.06)";
const DIM = "#5c5c78";
const TEXT = "#e8e8f0";
const ACCENT = "#00e5a0";
const DANGER = "#ef4444";
const INFO = "#3b82f6";

/* ─── Mock data ─── */
const memberTrend = [
  { month: "Oct", activos: 168, churn: 18 },
  { month: "Nov", activos: 181, churn: 14 },
  { month: "Dic", activos: 194, churn: 11 },
  { month: "Ene", activos: 207, churn: 9 },
  { month: "Feb", activos: 210, churn: 13 },
  { month: "Mar", activos: 213, churn: 12 },
];

const machineUsage = [
  { name: "Caminadora A1", sessions: 312 },
  { name: "Bicicleta B1", sessions: 287 },
  { name: "Prensa Pierna", sessions: 261 },
  { name: "Press Pecho", sessions: 234 },
  { name: "Smith Machine", sessions: 198 },
  { name: "Cable Cruce", sessions: 175 },
  { name: "Jalón al Pecho", sessions: 163 },
  { name: "Elíptica E1", sessions: 142 },
];

const kpis = [
  { label: "Tasa de retención", value: "78%", note: "Meta: 80%", color: ACCENT },
  { label: "NPS estimado", value: "62", note: "Excelente (>50)", color: INFO },
  { label: "Sesiones/miembro/mes", value: "8.4", note: "+0.6 vs mes anterior", color: "#a855f7" },
  { label: "Churn rate", value: "5.6%", note: "Objetivo: <5%", color: DANGER },
];

/* Peak hours heatmap (7 days × 16 hours) */
const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const HOURS = ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"];

// Simulate attendance intensity 0–100
function intensity(dayIdx: number, hourIdx: number) {
  const isWeekend = dayIdx >= 5;
  const isPeak = (hourIdx >= 1 && hourIdx <= 3) || (hourIdx >= 10 && hourIdx <= 13);
  const base = isPeak ? 60 : 25;
  const weekendMult = isWeekend && hourIdx >= 4 && hourIdx <= 8 ? 1.4 : 1;
  return Math.min(100, Math.round((base + Math.random() * 35) * weekendMult));
}

// pre-compute heatmap so it doesn't re-randomize on render
const heatmapData: number[][] = DAYS.map((_, d) => HOURS.map((_, h) => intensity(d, h)));

function heatColor(val: number) {
  // from dark (0) to accent green (100)
  const alpha = Math.round((val / 100) * 255);
  const alphaHex = alpha.toString(16).padStart(2, "0");
  return `#00e5a0${alphaHex}`;
}

/* Custom tooltips */
const LineTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded border text-xs" style={{ backgroundColor: "#1e1e2e", borderColor: BORDER, color: TEXT }}>
      <div className="font-semibold mb-1" style={{ color: DIM }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ color: p.color }}>
          {p.name}: <strong>{p.value}</strong>
        </div>
      ))}
    </div>
  );
};

const BarTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded border text-xs" style={{ backgroundColor: "#1e1e2e", borderColor: BORDER, color: TEXT }}>
      <div style={{ color: DIM }}>{label}</div>
      <div style={{ color: ACCENT }}><strong>{payload[0].value}</strong> sesiones</div>
    </div>
  );
};

export default function Analytics() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%", overflowY: "auto" }}>
      <p className="text-sm flex-shrink-0" style={{ color: DIM }}>Últimos 6 meses · Datos actualizados al 1 mar 2026</p>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4 flex-shrink-0">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="rounded border p-5"
            style={{ backgroundColor: CARD, borderColor: BORDER }}
          >
            <div className="text-xs uppercase tracking-wider mb-3" style={{ color: DIM }}>
              {k.label}
            </div>
            <div className="text-3xl font-bold" style={{ color: k.color }}>
              {k.value}
            </div>
            <div className="text-xs mt-1.5" style={{ color: DIM }}>
              {k.note}
            </div>
          </div>
        ))}
      </div>

      {/* Line chart — members vs churn */}
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-3 rounded border p-6" style={{ backgroundColor: CARD, borderColor: BORDER }}>
          <h2 className="text-sm font-semibold mb-1" style={{ color: TEXT }}>
            Miembros activos vs Churn
          </h2>
          <p className="text-xs mb-5" style={{ color: DIM }}>Últimos 6 meses</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={memberTrend} margin={{ left: -20, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke={DIM} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={DIM} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip content={<LineTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 11, color: DIM, paddingTop: 12 }}
                formatter={(v) => <span style={{ color: "#9090a8" }}>{v}</span>}
              />
              <Line
                type="monotone"
                dataKey="activos"
                name="Activos"
                stroke={ACCENT}
                strokeWidth={2.5}
                dot={{ fill: ACCENT, r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="churn"
                name="Churn"
                stroke={DANGER}
                strokeWidth={2}
                dot={{ fill: DANGER, r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Horizontal bar chart — machine usage */}
        <div className="col-span-2 rounded border p-6" style={{ backgroundColor: CARD, borderColor: BORDER }}>
          <h2 className="text-sm font-semibold mb-1" style={{ color: TEXT }}>
            Máquinas más usadas
          </h2>
          <p className="text-xs mb-5" style={{ color: DIM }}>Sesiones este mes</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={machineUsage}
              layout="vertical"
              barSize={12}
              margin={{ left: 8, right: 8, top: 0, bottom: 0 }}
            >
              <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" stroke={DIM} fontSize={10} tickLine={false} axisLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                stroke={DIM}
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={90}
              />
              <Tooltip content={<BarTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="sessions" fill={INFO} radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Heatmap */}
      <div className="rounded border p-6" style={{ backgroundColor: CARD, borderColor: BORDER }}>
        <h2 className="text-sm font-semibold mb-1" style={{ color: TEXT }}>
          Horas pico — promedio semanal
        </h2>
        <p className="text-xs mb-5" style={{ color: DIM }}>
          Intensidad de asistencia por hora y día
        </p>

        {/* Grid */}
        <div style={{ overflowX: "auto" }}>
          <div style={{ minWidth: 600 }}>
            {/* Hour labels */}
            <div className="flex mb-1" style={{ paddingLeft: 44 }}>
              {HOURS.map((h) => (
                <div
                  key={h}
                  className="flex-1 text-center"
                  style={{ fontSize: 10, color: DIM }}
                >
                  {h}
                </div>
              ))}
            </div>

            {/* Rows */}
            {DAYS.map((day, di) => (
              <div key={day} className="flex items-center mb-1">
                <div className="w-11 text-right pr-2 text-xs flex-shrink-0" style={{ color: DIM }}>
                  {day}
                </div>
                {HOURS.map((_, hi) => {
                  const val = heatmapData[di][hi];
                  return (
                    <div
                      key={hi}
                      className="flex-1 mx-0.5 rounded-sm"
                      style={{
                        height: 22,
                        backgroundColor: heatColor(val),
                      }}
                      title={`${day} ${HOURS[hi]}: ${val}%`}
                    />
                  );
                })}
              </div>
            ))}

            {/* Legend */}
            <div className="flex items-center gap-2 mt-3" style={{ paddingLeft: 44 }}>
              <span className="text-xs" style={{ color: DIM }}>Baja</span>
              <div className="flex gap-0.5">
                {[8, 20, 35, 50, 65, 80, 95].map((v) => (
                  <div
                    key={v}
                    className="rounded-sm"
                    style={{ width: 16, height: 12, backgroundColor: heatColor(v) }}
                  />
                ))}
              </div>
              <span className="text-xs" style={{ color: DIM }}>Alta</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
