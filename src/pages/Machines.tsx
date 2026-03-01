import { useState, useEffect, useCallback } from "react";
import {
  Dumbbell, Bike, Activity, Waves, StretchHorizontal,
  Zap, RefreshCw, X,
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

/* ─── Machine templates — nombres 100% en español ─── */
const MACHINE_TEMPLATES: Omit<Machine, "status" | "user" | "usedSince" | "queue">[] = [
  { id: 1,  name: "Caminadora A1",        type: "Cardio",     icon: Activity },
  { id: 2,  name: "Caminadora A2",        type: "Cardio",     icon: Activity },
  { id: 3,  name: "Bicicleta B1",         type: "Cardio",     icon: Bike },
  { id: 4,  name: "Bicicleta B2",         type: "Cardio",     icon: Bike },
  { id: 5,  name: "Press de Pecho",       type: "Fuerza",     icon: Dumbbell },
  { id: 6,  name: "Jalón al Pecho",       type: "Fuerza",     icon: Dumbbell },
  { id: 7,  name: "Prensa de Pierna",     type: "Fuerza",     icon: Dumbbell },
  { id: 8,  name: "Remo",                 type: "Cardio",     icon: Waves },
  { id: 9,  name: "Máquina Smith",        type: "Fuerza",     icon: StretchHorizontal },
  { id: 10, name: "Cruce de Cables",      type: "Funcional",  icon: Zap },
  { id: 11, name: "Elíptica E1",          type: "Cardio",     icon: Activity },
  { id: 12, name: "Elevación de Cadera",  type: "Fuerza",     icon: Dumbbell },
];

const FAKE_USERS = [
  "Luis H.", "María G.", "Carlos P.", "Ana R.", "Pedro T.",
  "Sofía M.", "Diego F.", "Laura C.", "Miguel Á.", "Valeria S.",
];

function randomStatus(): Status {
  const r = Math.random();
  if (r < 0.4)  return "OCUPADA";
  if (r < 0.55) return "EN_COLA";
  return "LIBRE";
}

function generateMachines(): Machine[] {
  return MACHINE_TEMPLATES.map((t) => {
    const status = randomStatus();
    return {
      ...t,
      status,
      user:      status !== "LIBRE"   ? FAKE_USERS[Math.floor(Math.random() * FAKE_USERS.length)] : undefined,
      usedSince: status === "OCUPADA" ? Math.floor(Math.random() * 45) + 1 : undefined,
      queue:     status === "EN_COLA" ? Math.floor(Math.random() * 4) + 1  : undefined,
    };
  });
}

interface ModalState { machine: Machine; mode: "start" | "queue"; }

const STATUS_LABEL: Record<Status, string> = {
  LIBRE:   "Libre",
  OCUPADA: "Ocupada",
  EN_COLA: "En cola",
};

const STATUS_FILTERS = ["TODAS", "LIBRE", "OCUPADA", "EN_COLA"] as const;
type FilterKey = typeof STATUS_FILTERS[number];

export default function Machines() {
  const [machines, setMachines] = useState<Machine[]>(generateMachines);
  const [filter, setFilter]     = useState<FilterKey>("TODAS");
  const [countdown, setCountdown] = useState(10);
  const [modal, setModal]       = useState<ModalState | null>(null);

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
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        {/* Inline stats */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 13 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span className="status-dot free" />
            <span style={{ color: "var(--success)", fontWeight: 600 }}>{counts.LIBRE} libres</span>
          </span>
          <span style={{ color: "var(--border)" }}>·</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span className="status-dot busy" />
            <span style={{ color: "var(--danger)", fontWeight: 600 }}>{counts.OCUPADA} ocupadas</span>
          </span>
          <span style={{ color: "var(--border)" }}>·</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span className="status-dot queue" />
            <span style={{ color: "var(--warning)", fontWeight: 600 }}>{counts.EN_COLA} en cola</span>
          </span>
        </div>

        {/* Auto-refresh indicator */}
        <button
          onClick={refresh}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            fontSize: 12, padding: "6px 12px", borderRadius: "var(--r-md)",
            border: "1px solid var(--border)", background: "transparent",
            color: "var(--text-secondary)", cursor: "pointer",
            transition: "background 0.15s, color 0.15s",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-hover)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text-secondary)";
          }}
        >
          <RefreshCw size={12} />
          Auto-actualiza cada 10s
          <span style={{
            background: "var(--bg-raised)", borderRadius: "var(--r-sm)",
            padding: "1px 6px", fontSize: 11, fontWeight: 600,
            color: "var(--brand)",
          }}>
            {countdown}s
          </span>
        </button>
      </div>

      {/* ── Filter chips ── */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flexShrink: 0 }}>
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`chip${filter === f ? " active" : ""}`}
          >
            {f === "TODAS" ? "Todas" : STATUS_LABEL[f as Status]}
            <span style={{ marginLeft: 4, opacity: 0.6 }}>({counts[f]})</span>
          </button>
        ))}
      </div>

      {/* ── Machine grid ── */}
      <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 16,
          }}
        >
          {filtered.map((m) => {
            const Icon = m.icon;
            const statusClass =
              m.status === "LIBRE"   ? "libre"
              : m.status === "OCUPADA" ? "ocupada"
              : "en_cola";

            /* Icon background and color based on status */
            const iconBg =
              m.status === "LIBRE"   ? "var(--brand-dim)"
              : m.status === "OCUPADA" ? "var(--danger-bg)"
              : "var(--warning-bg)";
            const iconColor =
              m.status === "LIBRE"   ? "var(--brand)"
              : m.status === "OCUPADA" ? "var(--danger)"
              : "var(--warning)";

            /* Badge class */
            const badgeClass =
              m.status === "LIBRE"   ? "badge badge-success"
              : m.status === "OCUPADA" ? "badge badge-danger"
              : "badge badge-warning";

            return (
              <div
                key={m.id}
                className={`machine-card ${statusClass}`}
                onClick={() => handleCardClick(m)}
              >
                {/* Icon */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                  <div
                    style={{
                      width: 52, height: 52,
                      borderRadius: "var(--r-xl)",
                      background: iconBg,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}
                  >
                    <Icon size={24} color={iconColor} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Name + type */}
                <div style={{ textAlign: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
                    {m.name}
                  </div>
                  <div style={{ fontSize: 11, marginTop: 2, color: "var(--text-secondary)" }}>
                    {m.type}
                  </div>
                </div>

                {/* Status badge */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                  <span className={badgeClass}>
                    {STATUS_LABEL[m.status]}
                  </span>
                </div>

                {/* Detail line */}
                <div style={{
                  fontSize: 11, color: "var(--text-secondary)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                }}>
                  {m.status === "OCUPADA" && (
                    <>
                      {/* User avatar — muted, consistent */}
                      <div
                        className="avatar avatar-muted"
                        style={{ width: 20, height: 20, fontSize: 9 }}
                      >
                        {m.user?.[0] ?? "?"}
                      </div>
                      <span>{m.user} · {m.usedSince}m</span>
                    </>
                  )}
                  {m.status === "EN_COLA" && (
                    <span style={{ color: "var(--warning)" }}>
                      {m.queue} {m.queue === 1 ? "persona" : "personas"} esperando
                    </span>
                  )}
                  {m.status === "LIBRE" && (
                    <span style={{ color: "var(--text-secondary)" }}>
                      Disponible — haz clic para ver detalles
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Modal ── */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
                  {modal.mode === "start" ? "¿Empezar sesión aquí?" : "Unirse a la cola"}
                </h3>
                <p style={{ fontSize: 12, marginTop: 4, color: "var(--text-secondary)" }}>
                  {modal.machine.name} · {modal.machine.type}
                </p>
              </div>
              <button className="btn btn-ghost btn-xs" style={{ padding: 6 }} onClick={() => setModal(null)}>
                <X size={14} />
              </button>
            </div>

            {modal.mode === "queue" && (
              <div
                style={{
                  fontSize: 12.5, padding: "12px 16px", borderRadius: "var(--r-md)",
                  marginBottom: 16,
                  background: "var(--danger-bg)", color: "var(--danger)",
                }}
              >
                Actualmente ocupada por <strong>{modal.machine.user}</strong>
                {" · "}{modal.machine.queue ?? 0}{" "}
                {(modal.machine.queue ?? 0) !== 1 ? "personas" : "persona"} antes en la cola
              </div>
            )}

            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>
                Cancelar
              </button>
              <button
                className="btn btn-primary"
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
