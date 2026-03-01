import { Search, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { useState } from "react";

const CARD_BG = "#13131a";
const BORDER = "#1e1e2e";

interface Member {
  id: string;
  name: string;
  email: string;
  plan: string;
  lastAccess: string;
  visitCount: number;
  streak: number;
  riskScore: "low" | "medium" | "high";
  goal: string;
  level: string;
  joinDate: string;
}

const members: Member[] = [
  { id: "1", name: "Luis Hernández", email: "luis@gym.com", plan: "Pro", lastAccess: "Today", visitCount: 48, streak: 7, riskScore: "low", goal: "Gain Muscle", level: "Intermediate", joinDate: "Jan 2026" },
  { id: "2", name: "Maria González", email: "maria@gym.com", plan: "Basic", lastAccess: "Yesterday", visitCount: 22, streak: 3, riskScore: "low", goal: "Lose Weight", level: "Beginner", joinDate: "Feb 2026" },
  { id: "3", name: "Carlos Pérez", email: "carlos@gym.com", plan: "Pro", lastAccess: "14 days ago", visitCount: 5, streak: 0, riskScore: "high", goal: "Endurance", level: "Beginner", joinDate: "Jan 2026" },
  { id: "4", name: "Ana Ramírez", email: "ana@gym.com", plan: "Basic", lastAccess: "2 days ago", visitCount: 31, streak: 1, riskScore: "medium", goal: "Maintain", level: "Advanced", joinDate: "Dec 2025" },
  { id: "5", name: "Pedro Torres", email: "pedro@gym.com", plan: "Pro", lastAccess: "Today", visitCount: 62, streak: 14, riskScore: "low", goal: "Gain Muscle", level: "Advanced", joinDate: "Nov 2025" },
  { id: "6", name: "Sofia Morales", email: "sofia@gym.com", plan: "Basic", lastAccess: "18 days ago", visitCount: 3, streak: 0, riskScore: "high", goal: "Lose Weight", level: "Beginner", joinDate: "Feb 2026" },
];

const riskConfig = {
  low: { color: "#00e5a0", bg: "#00e5a015", icon: TrendingUp },
  medium: { color: "#f59e0b", bg: "#f59e0b15", icon: Minus },
  high: { color: "#ef4444", bg: "#ef444415", icon: TrendingDown },
};

export default function Members() {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState<"all" | "low" | "medium" | "high">("all");

  const filtered = members.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase());
    const matchRisk = riskFilter === "all" || m.riskScore === riskFilter;
    return matchSearch && matchRisk;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Members</h1>
        <p style={{ color: "#64748b" }}>{members.length} registered members</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg border flex-1 max-w-sm"
          style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
        >
          <Search size={16} style={{ color: "#64748b" }} />
          <input
            type="text"
            placeholder="Search members..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-sm flex-1"
            style={{ color: "#e2e8f0" }}
          />
        </div>
        <div className="flex gap-2">
          {(["all", "low", "medium", "high"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRiskFilter(r)}
              className="px-3 py-1.5 rounded-full text-sm font-medium transition-all capitalize"
              style={
                riskFilter === r
                  ? { backgroundColor: "#00e5a0", color: "#0f0f14" }
                  : { backgroundColor: "#1e1e2e", color: "#94a3b8" }
              }
            >
              {r === "all" ? "All Risk" : `${r} risk`}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${BORDER}`, color: "#64748b" }}>
              <th className="text-left px-5 py-3 font-medium">Member</th>
              <th className="text-left px-5 py-3 font-medium">Plan</th>
              <th className="text-left px-5 py-3 font-medium">Last Access</th>
              <th className="text-left px-5 py-3 font-medium">Visits</th>
              <th className="text-left px-5 py-3 font-medium">Streak</th>
              <th className="text-left px-5 py-3 font-medium">Risk Score</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((member) => {
              const risk = riskConfig[member.riskScore];
              const RiskIcon = risk.icon;
              return (
                <tr
                  key={member.id}
                  className="border-b transition-colors hover:bg-white/5 cursor-pointer"
                  style={{ borderColor: BORDER }}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{ backgroundColor: "#00e5a020", color: "#00e5a0" }}
                      >
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-white">{member.name}</div>
                        <div style={{ color: "#64748b" }}>{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className="px-2 py-0.5 rounded text-xs font-medium"
                      style={{
                        backgroundColor: member.plan === "Pro" ? "#00e5a015" : "#1e1e2e",
                        color: member.plan === "Pro" ? "#00e5a0" : "#94a3b8",
                      }}
                    >
                      {member.plan}
                    </span>
                  </td>
                  <td className="px-5 py-3" style={{ color: "#94a3b8" }}>
                    {member.lastAccess}
                  </td>
                  <td className="px-5 py-3 text-white">{member.visitCount}</td>
                  <td className="px-5 py-3">
                    <span style={{ color: member.streak > 0 ? "#00e5a0" : "#64748b" }}>
                      {member.streak > 0 ? `🔥 ${member.streak}d` : "—"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className="flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{ backgroundColor: risk.bg, color: risk.color }}
                    >
                      <RiskIcon size={11} />
                      {member.riskScore}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
