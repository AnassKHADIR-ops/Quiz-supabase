import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ImagePlus,
  Inbox,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import MathMarkdown from "./MathMarkdown.jsx";
import {
  compressImageFile,
  deleteTeacherInboxItem,
  fetchTeacherInbox,
  fetchTelegramStatus,
  replyTeacherInboxItem,
  sendTelegramTestAlert,
  updateTeacherInboxStatus,
} from "../../services/aiTutorService.js";
import "./aiTutor.css";

const REASON_LABELS = {
  blocage: "Blocage exercice",
  essai: "Vérification brouillon",
  probleme: "Problème / PDF",
};

function sanitizePhone(phone) {
  const digits = String(phone || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0") && digits.length === 10) return `212${digits.slice(1)}`;
  return digits;
}

export default function ProfessorAiInboxPanel({ onNewCountChange, onToast }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [missingTable, setMissingTable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("new"); // new | resolved | all

  // États par carte de réponse
  const [drafts, setDrafts] = useState({});
  const [draftImages, setDraftImages] = useState({});
  const [submittingId, setSubmittingId] = useState(null);
  const [zoomImage, setZoomImage] = useState(null);
  const [telegramStatus, setTelegramStatus] = useState({
    loading: true,
    configured: false,
    hasToken: false,
    hasChatId: false,
    verified: false,
    botUsername: "",
    error: "",
  });
  const [testingTelegram, setTestingTelegram] = useState(false);

  const fileInputRefs = useRef({});

  const loadInbox = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchTeacherInbox();
      setItems(res.items);
      setMissingTable(res.missingTable);
      const newCount = res.items.filter((i) => i.status === "new").length;
      onNewCountChange?.(newCount);
    } catch (err) {
      setError(err.message || "Erreur lors du chargement de la boîte de réception.");
    } finally {
      setLoading(false);
    }
  }, [onNewCountChange]);

  useEffect(() => {
    loadInbox();
    fetchTelegramStatus(true)
      .then((res) =>
        setTelegramStatus({
          loading: false,
          configured: Boolean(res?.configured),
          hasToken: Boolean(res?.hasToken),
          hasChatId: Boolean(res?.hasChatId),
          verified: Boolean(res?.verification?.ok),
          botUsername: res?.verification?.bot?.username || "",
          error: res?.verification?.error || res?.error || "",
        })
      )
      .catch(() =>
        setTelegramStatus({
          loading: false,
          configured: false,
          hasToken: false,
          hasChatId: false,
          verified: false,
          botUsername: "",
          error: "Impossible de joindre /api/telegram/notify",
        })
      );
  }, [loadInbox]);

  const handleTestTelegram = async () => {
    setTestingTelegram(true);
    setError("");
    try {
      await sendTelegramTestAlert();
      onToast?.("Notification de test envoyée sur Telegram !");
    } catch (err) {
      setError(err.message || "Erreur lors du test Telegram.");
    } finally {
      setTestingTelegram(false);
    }
  };

  const counts = useMemo(() => {
    const newC = items.filter((i) => i.status === "new").length;
    const resC = items.filter((i) => i.status === "resolved").length;
    return { new: newC, resolved: resC, all: items.length };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((i) => i.status === filter);
  }, [items, filter]);

  const handleAttachReplyImage = async (itemId, e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setDraftImages((prev) => ({ ...prev, [itemId]: compressed }));
    } catch (err) {
      setError(err.message || "Image non valide.");
    }
  };

  const handleSendReply = async (item) => {
    const text = String(drafts[item.id] || "").trim();
    const img = draftImages[item.id];
    if (!text && !img) return;

    setSubmittingId(item.id);
    setError("");
    try {
      const updated = await replyTeacherInboxItem(item, {
        authorName: user?.name || "Pr. Anass Khadir",
        text: text || "Voici une indication / correction en image.",
        imageDataUrl: img?.previewUrl || null,
      });
      setItems((prev) => {
        const next = prev.map((it) => (it.id === item.id ? updated : it));
        onNewCountChange?.(next.filter((i) => i.status === "new").length);
        return next;
      });
      setDrafts((prev) => ({ ...prev, [item.id]: "" }));
      setDraftImages((prev) => ({ ...prev, [item.id]: null }));
      onToast?.(`Réponse envoyée à ${item.student_name || "l'étudiant"}`);
    } catch (err) {
      setError(err.message || "Erreur lors de l'envoi de la réponse.");
    } finally {
      setSubmittingId(null);
    }
  };

  const handleToggleStatus = async (item) => {
    const nextStatus = item.status === "resolved" ? "new" : "resolved";
    try {
      await updateTeacherInboxStatus(item.id, nextStatus, user?.name || "Pr. Anass Khadir");
      setItems((prev) => {
        const next = prev.map((it) => (it.id === item.id ? { ...it, status: nextStatus } : it));
        onNewCountChange?.(next.filter((i) => i.status === "new").length);
        return next;
      });
      onToast?.(nextStatus === "resolved" ? "Demande marquée comme résolue" : "Demande rouverte");
    } catch (err) {
      setError(err.message || "Impossible de mettre à jour le statut.");
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Supprimer définitivement la demande de ${item.student_name || "cet étudiant"} ?`)) {
      return;
    }
    try {
      await deleteTeacherInboxItem(item.id);
      setItems((prev) => {
        const next = prev.filter((it) => it.id !== item.id);
        onNewCountChange?.(next.filter((i) => i.status === "new").length);
        return next;
      });
      onToast?.("Demande supprimée");
    } catch (err) {
      setError(err.message || "Impossible de supprimer cette demande.");
    }
  };

  if (missingTable) {
    return (
      <div className="card" style={{ padding: 24, borderColor: "rgba(245, 158, 11, 0.4)" }}>
        <h3 style={{ display: "flex", alignItems: "center", gap: 8, color: "#d97706", marginBottom: 8 }}>
          <AlertTriangle size={20} /> Migration SQL Supabase requise
        </h3>
        <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
          Les tables <code>public.ai_inbox</code> et <code>public.ai_threads</code> ne sont pas encore créées dans
          votre base Supabase. Exécutez le fichier{" "}
          <code>supabase/migrations/20261216000000_ai_tutor_and_inbox.sql</code> dans le SQL Editor de Supabase, puis
          cliquez sur Actualiser.
        </p>
        <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={loadInbox}>
          <RefreshCw size={14} /> Actualiser
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "var(--primary)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              margin: 0,
            }}
          >
            <Inbox size={20} /> Messages &amp; Questions d&apos;étudiants
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", marginTop: 4 }}>
            Répondez aux messages envoyés par vos étudiants. Vos réponses s&apos;affichent instantanément dans
            leur onglet « Prof », et chaque nouveau message déclenche une alerte Telegram.
          </p>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={loadInbox} disabled={loading}>
          <RefreshCw size={14} /> {loading ? "Chargement..." : "Actualiser"}
        </button>
      </div>

      {/* Bandeau Notifications Telegram instantanées (@BotFather) */}
      <div
        style={{
          marginBottom: 18,
          padding: "12px 15px",
          borderRadius: 12,
          border: telegramStatus.configured
            ? "1px solid rgba(14, 165, 233, 0.35)"
            : "1px solid rgba(217, 119, 6, 0.35)",
          background: telegramStatus.configured
            ? "rgba(14, 165, 233, 0.08)"
            : "rgba(245, 158, 11, 0.07)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <Send
              size={16}
              style={{ color: telegramStatus.configured ? "#0284c7" : "#d97706", flexShrink: 0 }}
            />
            <div style={{ fontSize: "0.84rem", color: "var(--text)" }}>
              <strong>Notifications Telegram (@BotFather) : </strong>
              {telegramStatus.loading ? (
                <span style={{ color: "var(--text-muted)" }}>Vérification…</span>
              ) : telegramStatus.configured && telegramStatus.verified ? (
                <span style={{ color: "#0284c7", fontWeight: 700 }}>
                  Actives &amp; vérifiées{telegramStatus.botUsername ? ` (@${telegramStatus.botUsername})` : ""} — alertes instantanées à chaque demande
                </span>
              ) : telegramStatus.configured ? (
                <span style={{ color: "#b45309", fontWeight: 700 }}>
                  Variables présentes mais erreur détectée : {telegramStatus.error || "échec de vérification"}
                </span>
              ) : (
                <span style={{ color: "#b45309", fontWeight: 700 }}>
                  Manquant sur le serveur :{" "}
                  {[
                    !telegramStatus.hasToken ? "TELEGRAM_BOT_TOKEN" : null,
                    !telegramStatus.hasChatId ? "TELEGRAM_CHAT_ID" : null,
                  ]
                    .filter(Boolean)
                    .join(" + ") || "Configuration Vercel"}{" "}
                  (pensez à redéployer Vercel après ajout)
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleTestTelegram}
            disabled={testingTelegram || telegramStatus.loading}
            style={{ borderColor: "rgba(2, 132, 199, 0.4)", color: "#0284c7", fontWeight: 700 }}
          >
            <Send size={13} /> {testingTelegram ? "Envoi…" : "Tester sur Telegram"}
          </button>
        </div>

        {!telegramStatus.loading && !telegramStatus.configured && (
          <details style={{ fontSize: "0.79rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
            <summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--primary)" }}>
              Guide rapide de configuration (2 minutes avec @BotFather)
            </summary>
            <ol style={{ margin: "6px 0 0", paddingLeft: 18 }}>
              <li>
                Ouvrez <strong>@BotFather</strong> sur Telegram, envoyez <code>/newbot</code>, choisissez un nom et copiez le token obtenu (<code>TELEGRAM_BOT_TOKEN</code>).
              </li>
              <li>
                Démarrez une discussion avec votre nouveau bot (cliquez sur <strong>Démarrer / Start</strong> puis envoyez <code>bonjour</code>), puis ouvrez <code>https://api.telegram.org/botVOTRE_TOKEN/getUpdates</code> dans votre navigateur : le nombre dans <code>&quot;chat&quot;:{`{"id": ...}`}</code> est votre <code>TELEGRAM_CHAT_ID</code>.
              </li>
              <li>
                Dans <strong>Vercel → Settings → Environment Variables</strong>, ajoutez <code>TELEGRAM_BOT_TOKEN</code> et <code>TELEGRAM_CHAT_ID</code>, puis redéployez : chaque message ou photo d&apos;élève arrivera instantanément sur votre Telegram.
              </li>
            </ol>
          </details>
        )}
      </div>

      {/* Filtres */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
        {[
          { key: "new", label: `Nouveaux (${counts.new})` },
          { key: "resolved", label: `Résolus (${counts.resolved})` },
          { key: "all", label: `Tous (${counts.all})` },
        ].map((f) => (
          <button
            key={f.key}
            type="button"
            className={`btn btn-sm ${filter === f.key ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="ak-ai-error" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ padding: 32, textAlign: "center", color: "var(--text-muted)" }}>
          Chargement des questions d&apos;étudiants...
        </div>
      ) : filteredItems.length === 0 ? (
        <div style={{ padding: 36, textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Aucune demande dans cette catégorie pour le moment.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {filteredItems.map((item) => {
            const replies = Array.isArray(item.professor_replies) ? item.professor_replies : [];
            const waPhone = sanitizePhone(item.student_phone);
            const draftImg = draftImages[item.id];
            const isBusy = submittingId === item.id;

            return (
              <div
                key={item.id}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  padding: 16,
                  background: "var(--surface-2)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {/* En-tête de la demande */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: 8,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.94rem", color: "var(--text)" }}>
                      {item.student_name || "Étudiant"}{" "}
                      <span style={{ fontWeight: 500, fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        ({item.student_email || "—"})
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 6,
                        marginTop: 4,
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      <span className="ak-ai-res-badge" style={{ marginBottom: 0 }}>
                        {item.branch || "CPGE"}
                      </span>
                      <span className="ak-ai-res-badge" style={{ marginBottom: 0 }}>
                        {REASON_LABELS[item.reason] || item.reason || "Question"}
                      </span>
                      <span>Page : {item.current_path || "/"}</span>
                      <span>· {item.created_at ? new Date(item.created_at).toLocaleString("fr-FR") : ""}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: "0.75rem",
                        fontWeight: 800,
                        padding: "3px 9px",
                        borderRadius: 999,
                        background:
                          item.status === "resolved" ? "rgba(22, 163, 74, 0.14)" : "rgba(245, 158, 11, 0.16)",
                        color: item.status === "resolved" ? "#15803d" : "#b45309",
                      }}
                    >
                      {item.status === "resolved" ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                      {item.status === "resolved" ? "Résolu" : "Nouveau"}
                    </span>

                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleToggleStatus(item)}
                      title={item.status === "resolved" ? "Rouvrir" : "Marquer résolu"}
                    >
                      {item.status === "resolved" ? <RotateCcw size={13} /> : <CheckCircle2 size={13} />}
                      {item.status === "resolved" ? "Rouvrir" : "Résoudre"}
                    </button>

                    {waPhone && (
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          `Bonjour ${item.student_name || ""}, j'ai répondu à ta question de Maths sur quiz.anasskhadir.com (onglet Tuteur IA → Prof).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                        title="Notifier par WhatsApp"
                      >
                        <MessageCircle size={13} /> WhatsApp
                      </a>
                    )}

                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ color: "var(--danger)" }}
                      onClick={() => handleDelete(item)}
                      title="Supprimer cette demande"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {/* Message étudiant */}
                <div
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 10,
                    padding: "10px 12px",
                    fontSize: "0.86rem",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {item.student_message}
                </div>

                {item.image_data_url && (
                  <div>
                    <img
                      src={item.image_data_url}
                      alt="Photo jointe par l'étudiant"
                      onClick={() => setZoomImage(item.image_data_url)}
                      style={{
                        maxWidth: 260,
                        maxHeight: 200,
                        borderRadius: 10,
                        border: "1px solid var(--border)",
                        cursor: "zoom-in",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                )}

                {item.ai_summary && (
                  <details style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    <summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--primary)" }}>
                      Voir la réponse précédente du Tuteur IA
                    </summary>
                    <div
                      style={{
                        marginTop: 6,
                        padding: 10,
                        borderRadius: 10,
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        color: "var(--text)",
                      }}
                    >
                      <MathMarkdown content={item.ai_summary} />
                    </div>
                  </details>
                )}

                {/* Réponses déjà envoyées */}
                {replies.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {replies.map((rep) => (
                      <div key={rep.id || rep.createdAt} className="ak-ai-prof-reply" style={{ marginTop: 0 }}>
                        <div style={{ fontWeight: 800, fontSize: "0.75rem", color: "var(--primary)", marginBottom: 4 }}>
                          {rep.authorName || "Pr. Anass Khadir"} ·{" "}
                          {rep.createdAt ? new Date(rep.createdAt).toLocaleString("fr-FR") : ""}
                        </div>
                        <MathMarkdown content={rep.text} />
                        {rep.imageDataUrl && (
                          <img
                            src={rep.imageDataUrl}
                            alt="Correction envoyée"
                            onClick={() => setZoomImage(rep.imageDataUrl)}
                            style={{
                              maxWidth: 220,
                              maxHeight: 170,
                              borderRadius: 8,
                              marginTop: 6,
                              cursor: "zoom-in",
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Zone de réponse Professeur */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
                  {draftImg && (
                    <div className="ak-ai-pending-img">
                      <img src={draftImg.previewUrl} alt="Aperçu correction" />
                      <span style={{ flex: 1 }}>{draftImg.name}</span>
                      <button
                        type="button"
                        className="ak-ai-callout-close"
                        onClick={() => setDraftImages((prev) => ({ ...prev, [item.id]: null }))}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}

                  <div style={{ display: "flex", gap: 8, alignItems: "flex-end", flexWrap: "wrap" }}>
                    <textarea
                      className="ak-ai-textarea"
                      rows={2}
                      style={{ flex: "1 1 260px", background: "var(--surface)" }}
                      placeholder="Rédigez votre réponse (LaTeX $...$ supporté)..."
                      value={drafts[item.id] || ""}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))}
                      disabled={isBusy}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => fileInputRefs.current[item.id]?.click()}
                      disabled={isBusy}
                      title="Joindre une photo manuscrite de correction"
                    >
                      <ImagePlus size={15} /> Photo
                    </button>
                    <input
                      ref={(el) => {
                        fileInputRefs.current[item.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => handleAttachReplyImage(item.id, e)}
                    />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={isBusy || (!String(drafts[item.id] || "").trim() && !draftImg)}
                      onClick={() => handleSendReply(item)}
                    >
                      <Send size={14} /> {isBusy ? "Envoi..." : "Répondre"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox zoom photo */}
      {zoomImage && (
        <div
          className="ak-ai-backdrop"
          style={{ justifyContent: "center", alignItems: "center", padding: 20 }}
          onClick={() => setZoomImage(null)}
        >
          <img
            src={zoomImage}
            alt="Aperçu agrandi"
            style={{ maxWidth: "92vw", maxHeight: "90vh", borderRadius: 12, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
          />
        </div>
      )}
    </div>
  );
}
