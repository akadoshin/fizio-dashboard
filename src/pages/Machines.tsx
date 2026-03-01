import { useState, useEffect, useCallback } from "react";
import {
  Dumbbell,
  Bike,
  Activity,
  Waves,
  StretchHorizontal,
  Zap,
  RefreshCw,
} from "lucide-react";

const CARD = "#1a1a26";
const BORDER = "rgba(255,255,255,0.06)";
const DIM = "#5c5c78";
const TEXT = "#e8e8f0";

type Status = "LIBRE" | "OCUPADA" | "EN_COLA";

interface Machine {
  id: number;
  name: string;
  type: string;
  icon: React.ElementType;
  status: Status;
  user?: string;
  usedSince?: number; // minutes ago
  queue?: number;
}

const MACHINE_TEMPLATES: Omit<Machine, "status" | "user" | "usedSince" | "queue">[] = [
  { id: 1, name: "Caminadora A1", type: "Cardio", icon: Activity },
  { id: 2, name: "Caminadora A2", type: "Cardio", icon: Activity },
  { id: 3, name: "Bicicleta B1", type: "Cardio", icon: Bike },
  { id: 4, name: "Bicicleta B2", type: "Cardio", icon: Bike },
  { id: 5, name: "Press Pecho", type: "Fuerza", icon: Dumbbell },
  { id: 6, name: "Jalón al Pecho", type: "Fuerza", icon: Dumbbell },
  { id: 7, name: "Prensa de Pierna", type: "Fuerza", icon: Dumbbell },
  { id: 8, name: "Remo Machine", type: "Cardio", icon: Waves },
  { id: 9, name: "Smith Machine", type: "Fuerza", icon: StretchHorizontal },
  { id: 10, name: "Cable Cruce", type: "Funcional", icon: Zap },
  { id: 11, name: "Elíptica E1", type: "Cardio", icon: Activity },
  { id: 12, name: "Hip Thrust", type: "Fuerza", icon: Dumbbell },
];

const FAKE_USERS = [
  "Luis H.", "María G.", "Carlos P.", "Ana R.", "Pedro T.",
  "Sofía M.", "Diego F.", "Laura C.", "Miguel Á.", "Valeria S.",
];

function randomStatus(): Status {
  const r = Math.random();
  if (r < 0.4) return "OCUPADA";
  if (r < 0.55) return "EN_COLA";
  return "LIBRE";
}

function generateMachines(): Machine[] {
  return MACHINE_TEMPLATES.map((t) => {
    const status = randomStatus();
    return {
      ...t,
      status,
      user: status !== "LIBRE" ? FAKE_USERS[Math.floor(Math.random() * FAKE_USERS.length)] : undefined,
      usedSince: status === "OCUPADA" ? Math.floor(Math.random() * 45) + 1 : undefined,
      queue: status === "EN_COLA" ? Math.floor(Math.random() * 4) + 1 : undefined,
    };
  });
}

const STATUS_CFG: Record<Status, { label: string; color: string; bg: string }> = {
  LIBRE: { label: "LIBRE", color: "#00e5a0", bg: "#00e5a018" },
  OCUPADA: { label: "OCUPADA", color: "#ef4444", bg: "#ef444418" },
  EN_COLA: { label: "EN COLA", color: "#f59e0b", bg: "#f59e0b18" },
};

export default function Machines() {
  const [machines, setMachines] = useState<Machine[]>(generateMachines);
  const [filter, setFilter] = useState<Status | "TODAS">("TODAS");
  const [countdown, setCountdown] = useState(10);

  const refresh = useCallback(() => {
    setMachines(generateMachines());
    setCountdown(10);
  }, []);

  /* auto-refresh every 10s */
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          setMachines(generateMachines());
          return 10;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const counts = {
    TODAS: machines.length,
    LIBRE: machines.filter((m) => m.status === "LIBRE").length,
    OCUPADA: machines.filter((m) => m.status === "OCUPADA").length,
    EN_COLA: machines.filter((m) => m.status === "EN_COLA").length,
  };

  const filtered = filter === "TODAS" ? machines : machines.filter((m) => m.status === filter);

  const filters: (Status | "TODAS")[] = ["TODAS", "LIBRE", "OCUPADA", "EN_COLA"];

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{ color: DIM }}>
          {machines.length} máquinas — actualiza en {countdown}s
        </p>
        <button
          onClick={refresh}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border transition-all hover:bg-white/5"
          style={{ borderColor: BORDER, color: DIM }}
        >
          <RefreshCw size={13} />
          Actualizar ahora
        </button>
      </div>

      {/* Summary pills */}
      <div className="flex gap-2 flex-wrap">
        {filters.map((f) => {
          const cfg = f === "TODAS" ? null : STATUS_CFG[f as Status];
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-all"
              style={
                active
                  ? {
                      backgroundColor: cfg?.color ?? "#00e5a0",
                      color: "#0a0a0f",
                    }
                  : {
                      backgroundColor: cfg?.bg ?? "rgba(255,255,255,0.05)",
                      color: cfg?.color ?? TEXT,
                      border: `1px solid ${BORDER}`,
                    }
              }
            >
              {f} ({counts[f as keyof typeof counts]})
            </button>
          );
        })}
      </div>

      {/* Machine grid */}
      <div className="grid grid-cols-3 gap-4">
        {filtered.map((m) => {
          const cfg = STATUS_CFG[m.status];
          const Icon = m.icon;
          return (
            <div
              key={m.id}
              className="rounded border p-4 flex flex-col gap-3 transition-all"
              style={{ backgroundColor: CARD, borderColor: BORDER }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded" style={{ backgroundColor: cfg.bg }}>
                    <Icon size={18} style={{ color: cfg.color }} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: TEXT }}>
                      {m.name}
                    </div>
                    <div className="text-xs" style={{ color: DIM }}>
                      {m.type}
                    </div>
                  </div>
                </div>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded tracking-wide"
                  style={{ backgroundColor: cfg.bg, color: cfg.color }}
                >
                  {cfg.label}
                </span>
              </div>

              {/* Detail */}
              {m.status === "OCUPADA" && m.user && (
                <div className="text-xs" style={{ color: DIM }}>
                  <span style={{ color: "#9090a8" }}>👤 {m.user}</span>
                  {" · "}
                  <span>desde hace {m.usedSince} min</span>
                </div>
              )}
              {m.status === "EN_COLA" && (
                <div className="text-xs" style={{ color: DIM }}>
                  <span style={{ color: "#f59e0b" }}>👤 {m.user}</span>
                  {" · "}
                  <span>{m.queue} persona{(m.queue ?? 0) > 1 ? "s" : ""} en cola</span>
                </div>
              )}
              {m.status === "LIBRE" && (
                <div className="text-xs" style={{ color: DIM }}>
                  Disponible ahora
                </div>
              )}

              {/* Liberar button */}
              {m.status !== "LIBRE" && (
                <button
                  onClick={() => {
                    setMachines((prev) =>
                      prev.map((x) =>
                        x.id === m.id
                          ? { ...x, status: "LIBRE", user: undefined, usedSince: undefined, queue: undefined }
                          : x
                      )
                    );
                  }}
                  className="text-xs px-3 py-1.5 rounded border transition-all hover:bg-white/5 self-start"
                  style={{ borderColor: BORDER, color: "#9090a8" }}
                >
                  Liberar
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
