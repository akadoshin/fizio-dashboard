import { useState, useEffect, useCallback } from "react";
import {
  Dumbbell, Bike, Activity, Waves, StretchHorizontal,
  Zap, RefreshCw, ChevronDown, X,
} from "lucide-react";

type Status = "LIBRE" | "OCUPADA" | "EN_COLA";

interface Machine {
  id: number;
  name: string;
  type: string;
  icon: React.ElementType;
  status: Status;
  user?: string;
  usedSince?: number;
  queue?: number;
}

const MACHINE_TEMPLATES: Omit<Machine, "status" | "user" | "usedSince" | "queue">[] = [
  { id: 1,  name: "Caminadora A1",   type: "Cardio",     icon: Activity },
  { id: 2,  name: "Caminadora A2",   type: "Cardio",     icon: Activity },
  { id: 3,  name: "Bicicleta B1",    type: "Cardio",     icon: Bike },
  { id: 4,  name: "Bicicleta B2",    type: "Cardio",     icon: Bike },
  { id: 5,  name: "Press Pecho",     type: "Fuerza",     icon: Dumbbell },
  { id: 6,  name: "Jalón al Pecho",  type: "Fuerza",     icon: Dumbbell },
  { id: 7,  name: "Prensa de Pierna",type: "Fuerza",     icon: Dumbbell },
  { id: 8,  name: "Remo Machine",    type: "Cardio",     icon: Waves },
  { id: 9,  name: "Smith Machine",   type: "Fuerza",     icon: StretchHorizontal },
  { id: 10, name: "Cable Cruce",     type: "Funcional",  icon: Zap },
  { id: 11, name: "Elíptica E1",     type: "Cardio",     icon: Activity },
  { id: 12, name: "Hip Thrust",      type: "Fuerza",     icon: Dumbbell },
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

interface ModalState {
  machine: Machine;
  mode: "start" | "queue";
}

const STATUS_LABEL: Record<Status, string> = {
  LIBRE: "LIBRE",
  OCUPADA: "OCUPADA",
  EN_COLA: "EN COLA",
};

export default function Machines() {
  const [machines, setMachines] = useState<Machine[]>(generateMachines);
  const [filter, setFilter] = useState<Status | "TODAS">("TODAS");
  const [countdown, setCountdown] = useState(10);
  const [modal, setModal] = useState<ModalState | null>(null);

  const refresh = useCallback(() => {
    setMachines(generateMachines());
    setCountdown(10);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { setMachines(generateMachines()); return 10; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const counts = {
    TODAS:   machines.length,
    LIBRE:   machines.filter((m) => m.status === "LIBRE").length,
    OCUPADA: machines.filter((m) => m.status === "OCUPADA").length,
    EN_COLA: machines.filter((m) => m.status === "EN_COLA").length,
  };

  const filtered = filter === "TODAS" ? machines : machines.filter((m) => m.status === filter);

  function handleCardClick(m: Machine) {
    if (m.status === "LIBRE")   setModal({ machine: m, mode: "start" });
    if (m.status === "OCUPADA") setModal({ machine: m, mode: "queue" });
  }

  function confirmStart(id: number) {
    setMachines((prev) =>
      prev.map((x) => x.id === id ? { ...x, status: "OCUPADA", user: "Tú", usedSince: 0 } : x)
    );
    setModal(null);
  }

  function joinQueue(id: number) {
    setMachines((prev) =>
      prev.map((x) => x.id === id ? { ...x, queue: (x.queue ?? 0) + 1 } : x)
    );
    setModal(null);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      {/* ── Page header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          {/* Gym dropdown (decorative) */}
          <button
            className="flex items-center gap-2 text-[13.5px] font-semibold px-3 py-2 rounded"
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
            }}
          >
            Gym FitnessDemo
            <ChevronDown size={14} style={{ color: "var(--color-muted)" }} />
          </button>

          {/* Inline stats */}
          <div className="flex items-center gap-1 text-[12px]">
            <span style={{ color: "var(--color-accent)" }} className="font-semibold">
              {counts.LIBRE} libres
            </span>
            <span style={{ color: "var(--color-muted)" }}> · </span>
            <span style={{ color: "var(--color-danger)" }} className="font-semibold">
              {counts.OCUPADA} ocupadas
            </span>
            <span style={{ color: "var(--color-muted)" }}> · </span>
            <span style={{ color: "var(--color-warning)" }} className="font-semibold">
              {counts.EN_COLA} en cola
            </span>
          </div>
        </div>

        {/* Refresh */}
        <button
          onClick={refresh}
          className="flex items-center gap-1.5 text-[12px] px-3 py-1.5 rounded transition-all hover:bg-white/5"
          style={{ border: "1px solid var(--color-border)", color: "var(--color-muted)" }}
        >
          <RefreshCw size={12} />
          Actualizar · {countdown}s
        </button>
      </div>

      {/* ── Filter chips ── */}
      <div className="flex gap-2 flex-wrap flex-shrink-0">
        {(["TODAS", "LIBRE", "OCUPADA", "EN_COLA"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`chip${filter === f ? " active" : ""}`}
          >
            {f === "TODAS" ? "Todas" : STATUS_LABEL[f as Status]}
            <span className="ml-1 opacity-60">({counts[f]})</span>
          </button>
        ))}
      </div>

      {/* ── Machine grid — scrollable ── */}
      <div
        style={{ flex: 1, overflowY: "auto", minHeight: 0 }}
      >
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((m) => {
          const Icon = m.icon;
          const statusClass =
            m.status === "LIBRE" ? "libre"
            : m.status === "OCUPADA" ? "ocupada"
            : "en_cola";

          return (
            <div
              key={m.id}
              className={`machine-card ${statusClass}`}
              onClick={() => handleCardClick(m)}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div
                  className="flex items-center justify-center rounded-xl"
                  style={{
                    width: 56, height: 56,
                    background:
                      m.status === "LIBRE"   ? "var(--color-accent-dim)" :
                      m.status === "OCUPADA" ? "rgba(255,77,109,0.12)" :
                                               "rgba(255,179,71,0.12)",
                  }}
                >
                  <Icon
                    size={26}
                    style={{
                      color:
                        m.status === "LIBRE"   ? "var(--color-accent)" :
                        m.status === "OCUPADA" ? "var(--color-danger)" :
                                                 "var(--color-warning)",
                    }}
                  />
                </div>
              </div>

              {/* Name + type */}
              <div className="text-center mb-3">
                <div className="text-[13px] font-semibold" style={{ color: "var(--color-text)" }}>
                  {m.name}
                </div>
                <div className="text-[11px] mt-0.5" style={{ color: "var(--color-muted)" }}>
                  {m.type}
                </div>
              </div>

              {/* Status badge */}
              <div className="flex justify-center mb-3">
                <span
                  className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                  style={{
                    background:
                      m.status === "LIBRE"   ? "rgba(0,229,160,0.12)" :
                      m.status === "OCUPADA" ? "rgba(255,77,109,0.12)" :
                                               "rgba(255,179,71,0.12)",
                    color:
                      m.status === "LIBRE"   ? "var(--color-accent)" :
                      m.status === "OCUPADA" ? "var(--color-danger)" :
                                               "var(--color-warning)",
                  }}
                >
                  {STATUS_LABEL[m.status]}
                </span>
              </div>

              {/* Detail */}
              <div className="text-[11px]" style={{ color: "var(--color-muted)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                {m.status === "OCUPADA" && (
                  <>
                    <span className="pulse-dot" />
                    <span>{m.user} · hace {m.usedSince}m</span>
                  </>
                )}
                {m.status === "EN_COLA" && (
                  <span style={{ color: "var(--color-warning)" }}>
                    ⏳ {m.queue} esperando
                  </span>
                )}
                {m.status === "LIBRE" && (
                  <span style={{ color: "var(--color-accent)" }}>Toca para usar →</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      </div>{/* end scrollable wrapper */}

      {/* ── Modal ── */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-semibold" style={{ color: "var(--color-text)" }}>
                  {modal.mode === "start"
                    ? "¿Empezar sesión aquí?"
                    : "Unirse a la cola"}
                </h3>
                <p className="text-[12px] mt-1" style={{ color: "var(--color-muted)" }}>
                  {modal.machine.name} · {modal.machine.type}
                </p>
              </div>
              <button className="btn-ghost p-1.5" onClick={() => setModal(null)}>
                <X size={15} />
              </button>
            </div>

            {modal.mode === "queue" && (
              <div
                className="text-[12.5px] px-4 py-3 rounded mb-4"
                style={{ background: "rgba(255,77,109,0.08)", color: "var(--color-danger)" }}
              >
                Actualmente ocupada por <strong>{modal.machine.user}</strong>
                {" · "}{modal.machine.queue ?? 0} persona{(modal.machine.queue ?? 0) !== 1 ? "s" : ""} antes en la cola
              </div>
            )}

            <div className="flex gap-2 justify-end mt-2">
              <button className="btn-ghost" onClick={() => setModal(null)}>
                Cancelar
              </button>
              <button
                className="btn-primary"
                onClick={() =>
                  modal.mode === "start"
                    ? confirmStart(modal.machine.id)
                    : joinQueue(modal.machine.id)
                }
              >
                {modal.mode === "start" ? "Comenzar" : "Unirme a la cola"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
