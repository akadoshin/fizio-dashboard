import { useState } from "react";
import { Dumbbell, Users, AlertCircle, CheckCircle, Clock } from "lucide-react";

const CARD_BG = "#13131a";
const BORDER = "#1e1e2e";

type MachineStatus = "free" | "busy" | "reserved" | "maintenance";

interface Machine {
  id: string;
  name: string;
  type: string;
  status: MachineStatus;
  currentUser?: string;
  queueLength: number;
  lastUsed: string;
}

const machines: Machine[] = [
  { id: "1", name: "Treadmill A1", type: "Cardio", status: "busy", currentUser: "Luis H.", queueLength: 2, lastUsed: "Now" },
  { id: "2", name: "Treadmill A2", type: "Cardio", status: "free", queueLength: 0, lastUsed: "5 min ago" },
  { id: "3", name: "Chest Press Pro", type: "Strength", status: "reserved", currentUser: "Maria G.", queueLength: 1, lastUsed: "2 min ago" },
  { id: "4", name: "Lat Pulldown", type: "Strength", status: "free", queueLength: 0, lastUsed: "12 min ago" },
  { id: "5", name: "Leg Press X3", type: "Strength", status: "busy", currentUser: "Carlos P.", queueLength: 3, lastUsed: "Now" },
  { id: "6", name: "Rowing Machine", type: "Cardio", status: "maintenance", queueLength: 0, lastUsed: "Yesterday" },
  { id: "7", name: "Cable Crossover", type: "Functional", status: "free", queueLength: 0, lastUsed: "8 min ago" },
  { id: "8", name: "Smith Machine", type: "Strength", status: "busy", currentUser: "Ana R.", queueLength: 1, lastUsed: "Now" },
];

const statusConfig: Record<MachineStatus, { label: string; color: string; bg: string; icon: React.FC<any> }> = {
  free: { label: "Free", color: "#00e5a0", bg: "#00e5a015", icon: CheckCircle },
  busy: { label: "In Use", color: "#3b82f6", bg: "#3b82f615", icon: Users },
  reserved: { label: "Reserved", color: "#f59e0b", bg: "#f59e0b15", icon: Clock },
  maintenance: { label: "Maintenance", color: "#ef4444", bg: "#ef444415", icon: AlertCircle },
};

export default function Machines() {
  const [filter, setFilter] = useState<MachineStatus | "all">("all");

  const filtered = filter === "all" ? machines : machines.filter((m) => m.status === filter);

  const counts = {
    free: machines.filter((m) => m.status === "free").length,
    busy: machines.filter((m) => m.status === "busy").length,
    reserved: machines.filter((m) => m.status === "reserved").length,
    maintenance: machines.filter((m) => m.status === "maintenance").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Machines</h1>
          <p style={{ color: "#64748b" }}>{machines.length} machines registered</p>
        </div>
      </div>

      {/* Status filter chips */}
      <div className="flex gap-2">
        {(["all", "free", "busy", "reserved", "maintenance"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
            style={
              filter === s
                ? { backgroundColor: "#00e5a0", color: "#0f0f14" }
                : { backgroundColor: "#1e1e2e", color: "#94a3b8" }
            }
          >
            {s === "all" ? `All (${machines.length})` : `${s} (${counts[s]})`}
          </button>
        ))}
      </div>

      {/* Machine grid */}
      <div className="grid grid-cols-2 gap-4">
        {filtered.map((machine) => {
          const cfg = statusConfig[machine.status];
          const StatusIcon = cfg.icon;
          return (
            <div
              key={machine.id}
              className="rounded-xl p-5 border flex items-start justify-between"
              style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: cfg.bg }}
                >
                  <Dumbbell size={20} style={{ color: cfg.color }} />
                </div>
                <div>
                  <div className="text-white font-semibold">{machine.name}</div>
                  <div className="text-xs" style={{ color: "#64748b" }}>
                    {machine.type}
                  </div>
                  {machine.currentUser && (
                    <div className="text-xs mt-1" style={{ color: "#94a3b8" }}>
                      👤 {machine.currentUser}
                    </div>
                  )}
                  {machine.queueLength > 0 && (
                    <div className="text-xs mt-0.5" style={{ color: "#64748b" }}>
                      {machine.queueLength} in queue
                    </div>
                  )}
                </div>
              </div>
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                style={{ backgroundColor: cfg.bg, color: cfg.color }}
              >
                <StatusIcon size={12} />
                {cfg.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
