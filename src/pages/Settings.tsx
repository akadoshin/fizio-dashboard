import { Building2, User, Bell, Shield } from "lucide-react";
import { useStore } from "../store/useStore";

const CARD = "#1a1a26";
const BORDER = "rgba(255,255,255,0.06)";
const DIM = "#5c5c78";
const TEXT = "#e8e8f0";
const ACCENT = "#00e5a0";

function Section({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="rounded border p-6" style={{ backgroundColor: CARD, borderColor: BORDER }}>
      <div className="flex items-center gap-2 mb-5 pb-4 border-b" style={{ borderColor: BORDER }}>
        <Icon size={16} style={{ color: ACCENT }} />
        <h2 className="text-sm font-semibold" style={{ color: TEXT }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b last:border-0" style={{ borderColor: BORDER }}>
      <span className="text-xs" style={{ color: DIM }}>{label}</span>
      <span className="text-xs font-medium" style={{ color: TEXT }}>{value}</span>
    </div>
  );
}

export default function Settings() {
  const { gymInfo, currentUser } = useStore();
  return (
    <div className="space-y-5 max-w-2xl overflow-y-auto" style={{ height: "100%" }}>
      <p className="text-sm" style={{ color: DIM }}>Configuración del gimnasio y cuenta de administrador</p>

      <Section title="Información del Gimnasio" icon={Building2}>
        <Field label="Nombre" value={gymInfo.name} />
        <Field label="Ubicación" value={gymInfo.location} />
        <Field label="Máquinas registradas" value={String(gymInfo.totalMachines)} />
        <Field label="Plan Fizio" value={gymInfo.plan} />
      </Section>

      <Section title="Administrador" icon={User}>
        <Field label="Nombre" value={currentUser.name} />
        <Field label="Email" value={currentUser.email} />
        <Field label="Rol" value={currentUser.role} />
      </Section>

      <Section title="Notificaciones" icon={Bell}>
        <Field label="Alertas de churn" value="Activadas" />
        <Field label="Resumen diario" value="8:00 AM" />
        <Field label="Canal" value="Email + App" />
      </Section>

      <Section title="Seguridad" icon={Shield}>
        <Field label="Autenticación 2FA" value="Activada" />
        <Field label="Sesión expira en" value="24 horas" />
        <Field label="Versión Fizio" value="v0.2.0 Beta" />
      </Section>
    </div>
  );
}
