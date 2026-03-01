import { Users, Dumbbell, TrendingDown, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const ACCENT = "#00e5a0";
const CARD_BG = "#13131a";
const BORDER = "#1e1e2e";

const stats = [
  { label: "Active Members", value: "247", delta: "+12", icon: Users, color: "#00e5a0" },
  { label: "Machines Occupied", value: "18/32", delta: "56%", icon: Dumbbell, color: "#3b82f6" },
  { label: "Churn Risk", value: "23", delta: "High risk", icon: TrendingDown, color: "#f59e0b" },
  { label: "Sessions Today", value: "89", delta: "+5%", icon: Activity, color: "#a855f7" },
];

const activityData = [
  { time: "6am", members: 12 },
  { time: "8am", members: 45 },
  { time: "10am", members: 38 },
  { time: "12pm", members: 22 },
  { time: "2pm", members: 18 },
  { time: "4pm", members: 35 },
  { time: "6pm", members: 67 },
  { time: "8pm", members: 52 },
  { time: "10pm", members: 20 },
];

const churnAlerts = [
  { name: "Carlos M.", lastVisit: "18 days ago", risk: "high", streak: 0 },
  { name: "Ana García", lastVisit: "14 days ago", risk: "high", streak: 0 },
  { name: "Pedro R.", lastVisit: "10 days ago", risk: "medium", streak: 2 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Gym Overview</h1>
        <p style={{ color: "#64748b" }}>Sunday, March 1, 2026</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl p-5 border"
            style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
          >
            <div className="flex items-center justify-between mb-3">
              <span style={{ color: "#64748b" }} className="text-sm">
                {stat.label}
              </span>
              <div
                className="p-2 rounded-lg"
                style={{ backgroundColor: stat.color + "15" }}
              >
                <stat.icon size={16} style={{ color: stat.color }} />
              </div>
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs mt-1" style={{ color: stat.color }}>
              {stat.delta}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Activity chart */}
        <div
          className="col-span-2 rounded-xl p-6 border"
          style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
        >
          <h2 className="text-white font-semibold mb-4">Member Activity Today</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e1e2e", border: "none", borderRadius: 8 }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Line
                type="monotone"
                dataKey="members"
                stroke={ACCENT}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Churn alerts */}
        <div
          className="rounded-xl p-6 border"
          style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
        >
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <TrendingDown size={16} style={{ color: "#f59e0b" }} />
            Churn Alerts
          </h2>
          <div className="space-y-3">
            {churnAlerts.map((alert) => (
              <div
                key={alert.name}
                className="p-3 rounded-lg flex items-center justify-between"
                style={{ backgroundColor: "#0f0f14" }}
              >
                <div>
                  <div className="text-sm font-medium text-white">{alert.name}</div>
                  <div className="text-xs" style={{ color: "#64748b" }}>
                    {alert.lastVisit}
                  </div>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    backgroundColor: alert.risk === "high" ? "#ef444420" : "#f59e0b20",
                    color: alert.risk === "high" ? "#ef4444" : "#f59e0b",
                  }}
                >
                  {alert.risk}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
