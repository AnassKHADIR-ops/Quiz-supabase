import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  fetchNotificationChannelsStatus,
  fetchPendingJ1Followups,
  fetchRecentNotificationLogs,
  fetchTelegramDiagnostics,
  runJ1FollowupCampaign,
  sendRecentJ1WhatsAppButtonsToTelegram,
} from "../services/notificationService.js";
import { sendTelegramTestAlert } from "../services/aiTutorService.js";
import {
  EMAIL_TEMPLATES,
  PROF_INFO,
  buildWhatsAppDirectUrl,
  openGmailDirectly,
} from "../utils/emailTemplates.js";

function StatusPill({ ok, label }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: "0.74rem",
        fontWeight: 800,
        background: ok ? "rgba(22, 163, 74, 0.14)" : "rgba(217, 119, 6, 0.14)",
        color: ok ? "#15803d" : "#b45309",
      }}
    >
      {ok ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
      {label}
    </span>
  );
}

export default function NotificationsPanel({ onToast }) {
  const [loading, setLoading] = useState(true);
  const [tgDiag, setTgDiag] = useState(null);
  const [channels, setChannels] = useState(null);
  const [j1Data, setJ1Data] = useState({ count: 0, students: [], error: "" });
  const [logsState, setLogsState] = useState({ items: [], missingTable: false });
  const [testingTg, setTestingTg] = useState(false);
  const [runningJ1, setRunningJ1] = useState(false);
  const [sendingWaDigest, setSendingWaDigest] = useState(false);
  const [error, setError] = useState("");

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    const [tg, ch, logs] = await Promise.all([
      fetchTelegramDiagnostics({ verify: true }).catch((e) => ({ ok: false, error: e.message })),
      fetchNotificationChannelsStatus().catch((e) => ({ ok: false, error: e.message })),
      fetchRecentNotificationLogs(25),
    ]);
    setTgDiag(tg);
    setChannels(ch);
    setLogsState(logs);

    try {
      const pending = await fetchPendingJ1Followups();
      setJ1Data({ count: pending.count || 0, students: pending.students || [], error: "" });
    } catch (e) {
      setJ1Data({ count: 0, students: [], error: e.message || "Erreur chargement J+1." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleTestTelegram = async () => {
    setTestingTg(true);
    setError("");
    try {
      await sendTelegramTestAlert();
      onToast?.("Notification de test envoyée sur Telegram !");
      await loadAll();
    } catch (err) {
      setError(err.message || "Échec du test Telegram.");
    } finally {
      setTestingTg(false);
    }
  };

  const handleSendJ1Now = async () => {
    if (j1Data.count === 0) return;
    setRunningJ1(true);
    setError("");
    try {
      const res = await runJ1FollowupCampaign();
      onToast?.(
        `Campagne J+1 : ${res.sent} email(s) envoyé(s)` +
          (res.whatsappSent ? `, ${res.whatsappSent} WhatsApp auto` : "") +
          (res.telegramDigestSent ? `, ${res.telegramDigestSent} bouton(s) WhatsApp envoyés sur Telegram` : "") +
          `, ${res.failed} échec(s).`
      );
      if (res.failed > 0 && res.errors?.length) {
        setError(`Certains envois ont échoué : ${res.errors.map((e) => `${e.email} (${e.error})`).join(", ")}`);
      }
      await loadAll();
    } catch (err) {
      setError(err.message || "Erreur lors de l'envoi des emails J+1.");
    } finally {
      setRunningJ1(false);
    }
  };

  const handleSendRecentWaDigest = async () => {
    setSendingWaDigest(true);
    setError("");
    try {
      const res = await sendRecentJ1WhatsAppButtonsToTelegram();
      if (res.total === 0) {
        onToast?.("Aucun étudiant avec numéro de téléphone trouvé sur les dernières 48h.");
      } else {
        onToast?.(
          `${res.sent}/${res.total} bouton(s) WhatsApp envoyés individuellement sur Telegram` +
            (res.withoutPhone ? ` (${res.withoutPhone} sans numéro)` : "") +
            "."
        );
      }
      if (res.failed > 0 && res.errors?.length) {
        setError(`Échecs Telegram : ${res.errors.map((e) => `${e.email} (${e.error})`).join(", ")}`);
      }
    } catch (err) {
      setError(err.message || "Erreur lors de l'envoi des boutons WhatsApp sur Telegram.");
    } finally {
      setSendingWaDigest(false);
    }
  };

  const tgVerifiedOk = Boolean(tgDiag?.configured && tgDiag?.verification?.ok);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* En-tête */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: "var(--primary)", display: "flex", alignItems: "center", gap: 8 }}>
              <ShieldCheck size={20} /> Centre de Notifications &amp; Diagnostics
            </h2>
            <p style={{ margin: "4px 0 0", color: "var(--text-muted)", fontSize: "0.86rem" }}>
              Alertes Telegram instantanées, emails automatiques J+1 (offres Prépasciences), et notifications Email + WhatsApp lors de chaque validation ou période d&apos;essai.
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadAll} disabled={loading}>
            <RefreshCw size={14} /> {loading ? "Diagnostic…" : "Relancer le diagnostic"}
          </button>
        </div>

        {error && (
          <div className="error-msg" style={{ marginTop: 14, marginBottom: 0 }}>
            <AlertTriangle size={15} /> {error}
          </div>
        )}

        {/* Grille des 3 canaux */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 14,
            marginTop: 18,
          }}
        >
          {/* 1. Telegram */}
          <div style={{ border: "1px solid var(--border)", borderRadius: 14, padding: 16, background: "var(--surface-2)", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong style={{ display: "flex", alignItems: "center", gap: 7, fontSize: "0.94rem" }}>
                <Send size={16} style={{ color: "#0284c7" }} /> Telegram (Prof)
              </strong>
              <StatusPill
                ok={tgVerifiedOk}
                label={loading ? "Vérif…" : tgVerifiedOk ? "Vérifié & Actif" : "À corriger"}
              />
            </div>

            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
              {tgDiag?.configured ? (
                tgVerifiedOk ? (
                  <>
                    Bot connecté : <strong>@{tgDiag.verification?.bot?.username || "bot"}</strong> ({tgDiag.chatCount} destinataire(s)).<br />
                    Déclenché pour : inscriptions, redemandes, codes mot de passe et questions élèves.
                  </>
                ) : (
                  <span style={{ color: "#b45309", fontWeight: 600 }}>
                    {tgDiag?.verification?.error || tgDiag?.error || "Vérification Telegram échouée."}
                  </span>
                )
              ) : (
                <>
                  Variables manquantes sur Vercel :{" "}
                  <strong>
                    {[
                      !tgDiag?.hasToken ? "TELEGRAM_BOT_TOKEN" : null,
                      !tgDiag?.hasChatId ? "TELEGRAM_CHAT_ID" : null,
                    ].filter(Boolean).join(" + ") || "TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID"}
                  </strong>
                  . Pensez à redéployer Vercel après ajout.
                </>
              )}
            </div>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ alignSelf: "flex-start", marginTop: "auto" }}
              onClick={handleTestTelegram}
              disabled={testingTg || loading}
            >
              <Send size={13} /> {testingTg ? "Envoi…" : "Envoyer un test Telegram"}
            </button>
          </div>

          {/* 2. Email (Resend) */}
          <div style={{ border: "1px solid var(--border)", borderRadius: 14, padding: 16, background: "var(--surface-2)", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong style={{ display: "flex", alignItems: "center", gap: 7, fontSize: "0.94rem" }}>
                <Mail size={16} style={{ color: "#dc2626" }} /> Email Auto (Resend)
              </strong>
              <StatusPill
                ok={Boolean(channels?.email?.configured)}
                label={loading ? "Vérif…" : channels?.email?.configured ? "Configuré" : "À configurer"}
              />
            </div>

            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
              {channels?.email?.configured ? (
                <>
                  Expéditeur : <strong>{channels.email.from}</strong><br />
                  Envoi auto : relance J+1 (offres Prépasciences), validation de compte et activation d&apos;essai.
                </>
              ) : (
                <>
                  Ajoutez <code>RESEND_API_KEY</code> et <code>EMAIL_FROM</code> dans Vercel pour l&apos;envoi automatique. En attendant, le bouton Gmail 1-clic reste disponible partout.
                </>
              )}
            </div>

            <a
              href={PROF_INFO.tarifsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: "flex-start", marginTop: "auto" }}
            >
              Voir les offres Prépasciences ↗
            </a>
          </div>

          {/* 3. WhatsApp */}
          <div style={{ border: "1px solid var(--border)", borderRadius: 14, padding: 16, background: "var(--surface-2)", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong style={{ display: "flex", alignItems: "center", gap: 7, fontSize: "0.94rem" }}>
                <MessageCircle size={16} style={{ color: "#16a34a" }} /> WhatsApp (Étudiants)
              </strong>
              <StatusPill
                ok={true}
                label={channels?.whatsapp?.configured ? "Cloud API Active" : "0 DH · 1-tap"}
              />
            </div>

            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
              {channels?.whatsapp?.configured ? (
                <>
                  Meta WhatsApp Cloud API configurée. Chaque validation ou essai envoie automatiquement un message WhatsApp + un Email à l&apos;étudiant.
                </>
              ) : (
                <>
                  Mode <strong>0 DH garanti</strong> actif : chaque inscription, validation, essai et relance J+1 envoie un <strong>bouton cliquable « Envoyer WhatsApp »</strong> directement dans votre Telegram (et ici dans le Dashboard), ouvrant votre vrai WhatsApp Business (<strong>06 59 04 14 07</strong>) avec le message prêt.
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Campagne Email J+1 */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 14 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700, color: "var(--primary)", display: "flex", alignItems: "center", gap: 8 }}>
              <Clock size={18} /> Relances Email J+1 (24h après inscription)
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Cible uniquement les étudiants inscrits entre 24h et 7 jours (statuts <code>pending</code> / <code>approved</code>, hors comptes de test/rejetés). Cron quotidien auto à 09h00 UTC (10h00 Maroc).
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={sendingWaDigest || !tgVerifiedOk}
              onClick={handleSendRecentWaDigest}
              title="Reçoit 1 message Telegram individuel par étudiant (dernières 48h) sans ré-envoyer d'email"
            >
              <Send size={14} />{" "}
              {sendingWaDigest ? "Envoi…" : "Renvoyer boutons WhatsApp sur Telegram (48h)"}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={runningJ1 || j1Data.count === 0 || !channels?.email?.configured}
              onClick={handleSendJ1Now}
            >
              <Mail size={14} />{" "}
              {runningJ1 ? "Envoi…" : `Envoyer les ${j1Data.count} email(s) J+1`}
            </button>
          </div>
        </div>

        {j1Data.error ? (
          <div style={{ padding: 12, borderRadius: 10, background: "rgba(245, 158, 11, 0.1)", border: "1px solid rgba(217, 119, 6, 0.3)", fontSize: "0.83rem", color: "#b45309" }}>
            {j1Data.error}
          </div>
        ) : j1Data.count === 0 ? (
          <div style={{ fontSize: "0.86rem", color: "var(--text-muted)", padding: "8px 0" }}>
            Aucun étudiant inscrit depuis plus de 24h en attente d&apos;email J+1.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 300, overflowY: "auto" }}>
            {j1Data.students.map((st) => (
              <div
                key={st.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  background: "var(--surface-2)",
                  fontSize: "0.84rem",
                }}
              >
                <div>
                  <strong>{st.full_name || "Étudiant"}</strong>{" "}
                  <span style={{ color: "var(--text-muted)" }}>({st.email})</span>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    Inscrit le {new Date(st.created_at).toLocaleString("fr-FR")} · Statut : {st.status}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {st.phone && (
                    <a
                      href={buildWhatsAppDirectUrl(
                        st.phone,
                        EMAIL_TEMPLATES.followup_j1.getBody(st.full_name)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                      style={{
                        background: "linear-gradient(135deg, #25D366, #128C7E)",
                        color: "#fff",
                        border: "none",
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <MessageCircle size={13} /> WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      openGmailDirectly({
                        to: st.email,
                        subject: EMAIL_TEMPLATES.followup_j1.getSubject(st.full_name),
                        body: EMAIL_TEMPLATES.followup_j1.getBody(st.full_name),
                      })
                    }
                  >
                    <Mail size={13} /> Gmail 1-clic
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Historique des notifications */}
      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ margin: "0 0 12px", fontSize: "1.02rem", fontWeight: 700, color: "var(--primary)" }}>
          Journal récent des notifications
        </h3>
        {logsState.missingTable ? (
          <div style={{ fontSize: "0.83rem", color: "#b45309" }}>
            Exécutez la migration SQL <code>supabase/migrations/20261221000000_notifications_system.sql</code> dans Supabase pour activer l&apos;historique et le suivi J+1.
          </div>
        ) : logsState.items.length === 0 ? (
          <div style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Aucune notification enregistrée pour le moment.
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border)", color: "var(--text-muted)" }}>
                  <th style={{ padding: "6px 8px" }}>Date</th>
                  <th style={{ padding: "6px 8px" }}>Canal</th>
                  <th style={{ padding: "6px 8px" }}>Événement</th>
                  <th style={{ padding: "6px 8px" }}>Destinataire</th>
                  <th style={{ padding: "6px 8px" }}>Statut</th>
                </tr>
              </thead>
              <tbody>
                {logsState.items.map((log) => (
                  <tr key={log.id} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "6px 8px", whiteSpace: "nowrap" }}>
                      {new Date(log.created_at).toLocaleString("fr-FR")}
                    </td>
                    <td style={{ padding: "6px 8px", textTransform: "uppercase", fontWeight: 700 }}>{log.channel}</td>
                    <td style={{ padding: "6px 8px" }}>{log.event_type}</td>
                    <td style={{ padding: "6px 8px" }}>{log.recipient_email || log.recipient_phone || "Admin"}</td>
                    <td style={{ padding: "6px 8px" }}>
                      <span
                        style={{
                          fontWeight: 700,
                          color:
                            log.status === "sent"
                              ? "#15803d"
                              : log.status === "failed"
                              ? "#dc2626"
                              : "#b45309",
                        }}
                        title={log.error_message || ""}
                      >
                        {log.status}
                        {log.error_message ? ` (${log.error_message.slice(0, 48)})` : ""}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
