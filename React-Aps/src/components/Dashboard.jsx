import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle,
  Inbox,
  ShieldCheck,
  Users,
} from "./Icon.jsx";
import UserAccessManager from "./UserAccessManager.jsx";
import ProfessorAiInboxPanel from "./ai/ProfessorAiInboxPanel.jsx";
import NotificationsPanel from "./NotificationsPanel.jsx";
import { fetchTeacherInbox } from "../services/aiTutorService.js";

/* ─────────────────────────────────────────
   Dashboard principal (Espace Professeur)
   Rubriques actives :
     1. Accès & Étudiants (Validés + Essais à expiration auto)
     2. Messages Élèves (Boîte de réception + alertes Telegram)
───────────────────────────────────────── */
function Dashboard() {
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("utilisateurs");
  const [pendingCount, setPendingCount] = useState(0);
  const [trialCount, setTrialCount] = useState(0);
  const [inboxNewCount, setInboxNewCount] = useState(0);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  useEffect(() => {
    fetchTeacherInbox()
      .then((res) => {
        if (!res.missingTable) {
          setInboxNewCount(res.items.filter((i) => i.status === "new").length);
        }
      })
      .catch((err) => setError(err.message || ""));
  }, []);

  return (
    <div className="page">
      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 9999,
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--success)",
            boxShadow: "0 8px 24px rgba(16, 185, 129, 0.25)",
            padding: "12px 18px",
            borderRadius: "var(--radius)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: "0.9rem",
            fontWeight: 700,
            animation: "authSlideIn .3s ease",
          }}
        >
          <CheckCircle size={18} style={{ color: "var(--success)" }} />
          <span>{toast}</span>
        </div>
      )}

      <div className="page-header fade-up">
        <div className="section-label">⊙ ESPACE PROFESSEUR / ADMIN</div>
        <h1>Tableau de bord</h1>
        <p>Gestion des étudiants ayant accès, périodes d&apos;essai à expiration automatique et messages élèves</p>
      </div>

      {error && (
        <p className="error-msg">
          <AlertTriangle size={15} /> {error}
        </p>
      )}

      {/* Onglets actifs uniquement */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {[
          {
            key: "utilisateurs",
            Icon: Users,
            label: "Accès & Étudiants",
            badges: [
              ...(pendingCount > 0 ? [{ count: pendingCount, suffix: "demande(s)", bg: "var(--warning)", color: "black" }] : []),
              ...(trialCount > 0 ? [{ count: trialCount, suffix: "en essai", bg: "rgba(217, 119, 6, 0.2)", color: "#b45309" }] : []),
            ],
          },
          {
            key: "inbox",
            Icon: Inbox,
            label: "Messages Élèves",
            badges: inboxNewCount > 0 ? [{ count: inboxNewCount, suffix: "nouveau(x)", bg: "var(--warning)", color: "black" }] : [],
          },
          {
            key: "notifications",
            Icon: ShieldCheck,
            label: "Notifications",
            badges: [],
          },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`btn ${activeTab === tab.key ? "btn-primary" : "btn-secondary"}`}
            style={{ position: "relative" }}
          >
            <tab.Icon size={15} /> {tab.label}
            {tab.badges.map((b) => (
              <span
                key={b.suffix}
                className="badge"
                style={{
                  marginLeft: 6,
                  padding: "2px 7px",
                  fontSize: "0.72rem",
                  background: activeTab === tab.key ? "rgba(255,255,255,0.25)" : b.bg,
                  color: activeTab === tab.key ? "white" : b.color,
                  fontWeight: 800,
                }}
              >
                {b.count} {b.suffix}
              </span>
            ))}
          </button>
        ))}
      </div>

      {activeTab === "utilisateurs" ? (
        <div className="card" style={{ padding: "28px" }}>
          <div style={{ marginBottom: 20 }}>
            <h2
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                color: "var(--primary)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Users size={20} /> Étudiants ayant accès &amp; Périodes d&apos;essai
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", marginTop: 4 }}>
              Gérez vos étudiants ayant accès (définitifs et en essai) et consultez les nouvelles demandes dans leur onglet dédié.
            </p>
          </div>
          <UserAccessManager
            onPendingCountChange={setPendingCount}
            onTrialCountChange={setTrialCount}
          />
        </div>
      ) : activeTab === "inbox" ? (
        <ProfessorAiInboxPanel onNewCountChange={setInboxNewCount} onToast={showToast} />
      ) : (
        <NotificationsPanel onToast={showToast} />
      )}
    </div>
  );
}

export default Dashboard;
