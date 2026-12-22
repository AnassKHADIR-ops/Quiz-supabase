import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  History,
  ImagePlus,
  Loader2,
  Lock,
  MessageSquare,
  MessageSquareReply,
  PlayCircle,
  Plus,
  Printer,
  Send,
  Sparkles,
  Target,
  Trash2,
  X,
} from "lucide-react";
import "katex/dist/katex.min.css";
import { useAuth } from "../../context/AuthContext.jsx";
import MathMarkdown from "./MathMarkdown.jsx";
import MathAssistantEmblem, { ProfessorAvatar } from "./MathAssistantEmblem.jsx";
import SecureVideoModal from "../SecureVideoModal.jsx";
import PdfPreviewModal from "../PdfPreviewModal.jsx";
import { searchLiveCatalog } from "../../services/aiCatalogBridge.js";
import {
  buildStudentAiContext,
  buildUltimatePrepPlan,
} from "../../services/aiCoachService.js";
import { formatVideoTime } from "../../utils/videoKey.js";
import {
  compressImageFile,
  deleteCloudThread,
  exportConversationToPrintPdf,
  fetchAiStatus,
  fetchCloudThreads,
  fetchStudentInboxItems,
  loadLocalThreads,
  markStudentInboxRead,
  saveLocalThreads,
  sendAiChatMessage,
  submitProfessorEscalation,
  upsertCloudThread,
} from "../../services/aiTutorService.js";

const WHATSAPP_NUMBER = "212659041407";

const BRANCH_OPTIONS = [
  "TSI 1",
  "TSI 2",
  "MPSI",
  "MP",
  "PCSI",
  "PC",
  "PSI",
  "Passerelle",
  "ISCAE",
];

function createEmptyThread() {
  const now = new Date().toISOString();
  return {
    id: `th-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    pole: "maths",
    title: "Nouvelle discussion Maths",
    messages: [],
    hasProfessorReply: false,
    createdAt: now,
    updatedAt: now,
  };
}

function inferBranchFromPath(pathname) {
  const p = String(pathname || "").toLowerCase();
  if (p.includes("passerelle-bac")) return "Passerelle Bac→Prépa";
  if (p.includes("passerelle")) return "Passerelle Sup→Spé";
  if (p.includes("concours")) return "Concours CPGE";
  if (p.includes("cours") || p.includes("cpge")) return "CPGE Maths";
  return "";
}

function getSuggestedPrompts(pathname) {
  const p = String(pathname || "").toLowerCase();
  if (p.includes("concours")) {
    return [
      "Méthode rapide pour diagonaliser une matrice 3x3 au CNC ?",
      "Comment étudier la convergence uniforme d'une série de fonctions ?",
      "Quels sujets CNC ou Mines-Ponts travailler en algèbre linéaire ?",
    ];
  }
  if (p.includes("passerelle")) {
    return [
      "Comment bien rédiger une récurrence forte en CPGE ?",
      "Quels réflexes pour calculer une limite avec un développement limité ?",
      "Montre-moi les ressources Passerelle disponibles sur la plateforme.",
    ];
  }
  return [
    "Explique-moi le théorème spectral et ses applications en réduction.",
    "Comment déterminer la nature d'une série numérique à termes positifs ?",
    "Propose-moi un plan de révision Maths CPGE / ISCAE avec les cours du site.",
  ];
}

function mergeThreads(localList, cloudList) {
  const map = new Map();
  for (const item of [...localList, ...cloudList]) {
    if (!item?.id) continue;
    const prev = map.get(item.id);
    if (!prev || new Date(item.updatedAt || 0) >= new Date(prev.updatedAt || 0)) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values())
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .slice(0, 25);
}

export default function AiTutorWidget({ open, initialTab = "chat", onClose, onUnreadChange }) {
  const { user, isApproved, isPending, isRejected, isRevoked, isStaff } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [tab, setTab] = useState(initialTab || "chat"); // chat | plan | history | replies
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [activePdfModal, setActivePdfModal] = useState(null);
  const [planTick, setPlanTick] = useState(0);

  useEffect(() => {
    if (open && initialTab) {
      setTab(initialTab);
    }
  }, [open, initialTab]);
  const [threads, setThreads] = useState([]);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [input, setInput] = useState("");
  const [pendingImage, setPendingImage] = useState(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [quota, setQuota] = useState(null);

  // Boîte de réponses Prof
  const [inboxItems, setInboxItems] = useState([]);
  const [loadingInbox, setLoadingInbox] = useState(false);

  // Escalade vers Pr. Anass Khadir
  const [showEscalate, setShowEscalate] = useState(false);
  const [escalateReason, setEscalateReason] = useState("blocage");
  const [escalateBranch, setEscalateBranch] = useState("TSI 1");
  const [escalateText, setEscalateText] = useState("");
  const [escalateImage, setEscalateImage] = useState(null);
  const [escalating, setEscalating] = useState(false);
  const [escalateFeedback, setEscalateFeedback] = useState("");

  const bodyRef = useRef(null);
  const fileInputRef = useRef(null);
  const escalateFileRef = useRef(null);

  const canUseAi = Boolean(user && isApproved);

  const activeThread = useMemo(() => {
    if (!threads.length) return null;
    return threads.find((t) => t.id === activeThreadId) || threads[0];
  }, [threads, activeThreadId]);

  const unreadCount = useMemo(
    () => inboxItems.filter((item) => item.student_unread).length,
    [inboxItems]
  );

  useEffect(() => {
    onUnreadChange?.(unreadCount);
  }, [unreadCount, onUnreadChange]);

  // Fermeture sur Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Chargement initial statut IA, fils de discussion & réponses prof
  const hydrateData = useCallback(async () => {
    if (!user?.id || !isApproved) return;

    const local = loadLocalThreads(user.id);
    if (local.length > 0) {
      setThreads(local);
      setActiveThreadId((prev) => prev || local[0].id);
    } else {
      const fresh = createEmptyThread();
      setThreads([fresh]);
      setActiveThreadId(fresh.id);
    }

    fetchAiStatus()
      .then((status) => {
        if (status?.quota) setQuota(status.quota);
      })
      .catch(() => {});

    fetchCloudThreads(user.id)
      .then((cloud) => {
        if (cloud.length > 0) {
          setThreads((prev) => {
            const merged = mergeThreads(prev, cloud);
            saveLocalThreads(user.id, merged);
            return merged;
          });
        }
      })
      .catch(() => {});

    setLoadingInbox(true);
    fetchStudentInboxItems(user.id)
      .then((items) => setInboxItems(items))
      .catch(() => {})
      .finally(() => setLoadingInbox(false));
  }, [user?.id, isApproved]);

  useEffect(() => {
    if (open && canUseAi) {
      hydrateData();
    }
  }, [open, canUseAi, hydrateData]);

  // Auto-scroll en bas des messages
  useEffect(() => {
    if (tab === "chat" && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [activeThread?.messages?.length, sending, tab, showEscalate]);

  // Marquer comme lu quand on ouvre l'onglet Réponses Prof
  useEffect(() => {
    if (tab === "replies" && user?.id) {
      const unreadIds = inboxItems.filter((i) => i.student_unread).map((i) => i.id);
      if (unreadIds.length > 0) {
        markStudentInboxRead(user.id, unreadIds);
        setInboxItems((prev) =>
          prev.map((item) => (unreadIds.includes(item.id) ? { ...item, student_unread: false } : item))
        );
      }
    }
  }, [tab, inboxItems, user?.id]);

  const handleNewThread = () => {
    const fresh = createEmptyThread();
    setThreads((prev) => {
      const next = [fresh, ...prev].slice(0, 25);
      if (user?.id) saveLocalThreads(user.id, next);
      return next;
    });
    setActiveThreadId(fresh.id);
    setTab("chat");
    setError("");
    setShowEscalate(false);
  };

  const handleDeleteThread = async (threadId) => {
    setThreads((prev) => {
      const remaining = prev.filter((t) => t.id !== threadId);
      const next = remaining.length > 0 ? remaining : [createEmptyThread()];
      if (activeThreadId === threadId) setActiveThreadId(next[0].id);
      if (user?.id) saveLocalThreads(user.id, next);
      return next;
    });
    if (user?.id) {
      await deleteCloudThread(user.id, threadId);
    }
  };

  const handlePickImage = async (e, target = "chat") => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    try {
      const compressed = await compressImageFile(file);
      if (target === "escalate") {
        setEscalateImage(compressed);
      } else {
        setPendingImage(compressed);
      }
    } catch (err) {
      setError(err.message || "Impossible de traiter cette image.");
    }
  };

  const handleSend = async (overrideText) => {
    if (!canUseAi || sending) return;
    const textToSend = String(overrideText ?? input).trim();
    if (!textToSend && !pendingImage) return;

    setError("");
    setEscalateFeedback("");
    setTab("chat");

    const currentThread = activeThread || createEmptyThread();
    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: textToSend || "Peux-tu analyser et résoudre l'exercice sur cette photo ?",
      imagePreviewUrl: pendingImage?.previewUrl,
      hasImage: Boolean(pendingImage),
      createdAt: new Date().toISOString(),
    };

    const imagePayload = pendingImage
      ? { base64: pendingImage.base64, mimeType: pendingImage.mimeType }
      : null;

    const historyForApi = (currentThread.messages || []).slice(-10).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    const nextTitle =
      currentThread.messages.length === 0
        ? (userMsg.text || "Exercice photo").slice(0, 58)
        : currentThread.title;

    const updatedWithUser = {
      ...currentThread,
      title: nextTitle,
      messages: [...(currentThread.messages || []), userMsg],
      updatedAt: new Date().toISOString(),
    };

    setThreads((prev) => {
      const exists = prev.some((t) => t.id === updatedWithUser.id);
      const next = exists
        ? prev.map((t) => (t.id === updatedWithUser.id ? updatedWithUser : t))
        : [updatedWithUser, ...prev];
      if (user?.id) saveLocalThreads(user.id, next);
      return next;
    });
    setActiveThreadId(updatedWithUser.id);
    setInput("");
    setPendingImage(null);
    setSending(true);

    try {
      const branchHint = inferBranchFromPath(location.pathname);
      const liveResources = searchLiveCatalog(userMsg.text, branchHint, 5);
      const studentContext = buildStudentAiContext(user?.id);

      const response = await sendAiChatMessage({
        message: userMsg.text,
        history: historyForApi,
        image: imagePayload,
        currentPath: location.pathname,
        branchHint: branchHint || studentContext?.trackLabel || "",
        liveResources,
        studentContext,
      });

      const assistantMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: response.reply,
        resources:
          Array.isArray(response.resources) && response.resources.length > 0
            ? response.resources
            : liveResources,
        provider: response.provider,
        createdAt: new Date().toISOString(),
      };

      if (response.quota) setQuota(response.quota);

      const finalizedThread = {
        ...updatedWithUser,
        messages: [...updatedWithUser.messages, assistantMsg],
        updatedAt: new Date().toISOString(),
      };

      setThreads((prev) => {
        const next = prev.map((t) => (t.id === finalizedThread.id ? finalizedThread : t));
        if (user?.id) saveLocalThreads(user.id, next);
        return next;
      });

      if (user?.id) {
        upsertCloudThread(user, finalizedThread).catch(() => {});
      }
    } catch (err) {
      setError(err.message || "Le Tuteur IA n'a pas pu répondre pour le moment.");
    } finally {
      setSending(false);
    }
  };

  const handleOpenResource = (res) => {
    if (!res) return;
    // 1. Direct Video player modal (with optional exact timestamp!)
    if (res.videoUrl) {
      setActiveVideoModal({
        url: res.videoUrl,
        title: res.title || "Séance vidéo",
        chapterKey: res.chapterKey || "",
        branchId: res.branchId || "",
        startSeconds: Number.isFinite(Number(res.startSeconds)) ? Number(res.startSeconds) : null,
      });
      return;
    }
    // 2. Direct PDF preview modal (with optional exact page number!)
    if (res.pdfUrl) {
      setActivePdfModal({
        url: res.pdfUrl,
        title: res.title || "Document PDF",
        docType: res.docType || "cours",
        initialPage: Number.isInteger(Number(res.page)) && Number(res.page) > 0 ? Number(res.page) : null,
      });
      return;
    }
    // 3. Route navigation or external fallback
    const target = res.href;
    if (!target) return;
    const url = String(target);
    if (url.startsWith("http://") || url.startsWith("https://")) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      navigate(url);
      onClose?.();
    }
  };

  const prepPlan = useMemo(() => {
    if (!canUseAi || !open) return null;
    return buildUltimatePrepPlan(user?.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canUseAi, open, user?.id, planTick]);

  useEffect(() => {
    if (tab === "plan") setPlanTick((v) => v + 1);
  }, [tab]);

  const openEscalateModal = () => {
    const msgs = activeThread?.messages || [];
    const lastUser = [...msgs].reverse().find((m) => m.role === "user");
    setEscalateText(lastUser?.text || "");
    setEscalateImage(
      lastUser?.imagePreviewUrl ? { previewUrl: lastUser.imagePreviewUrl, name: "photo-exercice.jpg" } : null
    );
    setEscalateFeedback("");
    setError("");
    setShowEscalate(true);
  };

  const handleSubmitEscalation = async (e) => {
    e.preventDefault();
    if (!user?.id || !escalateText.trim()) return;
    setEscalating(true);
    setError("");
    try {
      const msgs = activeThread?.messages || [];
      const lastAssistant = [...msgs].reverse().find((m) => m.role === "assistant");
      const created = await submitProfessorEscalation({
        user,
        studentMessage: escalateText.trim(),
        aiSummary: lastAssistant?.text ? lastAssistant.text.slice(0, 1400) : null,
        reason: escalateReason,
        branch: escalateBranch,
        currentPath: location.pathname,
        imageDataUrl: escalateImage?.previewUrl || null,
      });
      setInboxItems((prev) => [created, ...prev]);
      setShowEscalate(false);
      setEscalateText("");
      setEscalateImage(null);
      setEscalateFeedback("Ta question a bien été transmise au Pr. Anass Khadir ! Tu recevras sa réponse dans l'onglet « Réponses Prof ».");
    } catch (err) {
      setError(err.message || "Impossible d'envoyer votre demande au professeur.");
    } finally {
      setEscalating(false);
    }
  };

  if (!open) return null;

  const suggestedPrompts = getSuggestedPrompts(location.pathname);

  return (
    <>
    <div
      className="ak-ai-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Tuteur IA Maths CPGE"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <aside className="ak-ai-drawer">
        {/* ── Header Bleu Royal ── */}
        <header className="ak-ai-header">
          <div className="ak-ai-header-brand">
            <div className="ak-ai-header-icon">
              <MathAssistantEmblem size={24} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 className="ak-ai-header-title">Mentor Maths · CPGE</h2>
              <div className="ak-ai-header-sub">
                {canUseAi && quota?.unlimited
                  ? "Accès Professeur · Illimité"
                  : "Pr. Anass Khadir · CPGE, Passerelle & ISCAE"}
              </div>
            </div>
          </div>

          <div className="ak-ai-header-actions">
            {canUseAi && (
              <>
                <button
                  type="button"
                  className="ak-ai-icon-btn"
                  title="Nouvelle discussion"
                  onClick={handleNewThread}
                >
                  <Plus size={16} />
                </button>
                {activeThread?.messages?.length > 0 && (
                  <button
                    type="button"
                    className="ak-ai-icon-btn"
                    title="Exporter cette discussion en PDF"
                    onClick={() => exportConversationToPrintPdf(activeThread, user?.name)}
                  >
                    <Printer size={15} />
                  </button>
                )}
              </>
            )}
            <button
              type="button"
              className="ak-ai-icon-btn"
              title="Fermer"
              onClick={onClose}
            >
              <X size={17} />
            </button>
          </div>
        </header>

        {/* ── Onglets (utilisateurs validés) ── */}
        {canUseAi && (
          <nav className="ak-ai-tabs" aria-label="Navigation du Tuteur IA">
            <button
              type="button"
              className={`ak-ai-tab ${tab === "chat" ? "is-active" : ""}`}
              onClick={() => setTab("chat")}
            >
              <MessageSquare size={14} /> Chat
            </button>
            <button
              type="button"
              className={`ak-ai-tab ${tab === "plan" ? "is-active" : ""}`}
              onClick={() => setTab("plan")}
            >
              <Compass size={14} /> Plan
            </button>
            <button
              type="button"
              className={`ak-ai-tab ${tab === "history" ? "is-active" : ""}`}
              onClick={() => setTab("history")}
            >
              <History size={14} /> ({threads.length})
            </button>
            <button
              type="button"
              className={`ak-ai-tab ${tab === "replies" ? "is-active" : ""}`}
              onClick={() => setTab("replies")}
            >
              <ProfessorAvatar size={18} style={{ border: "1.5px solid rgba(29, 78, 216, 0.35)" }} />
              <span>Prof</span>
              {unreadCount > 0 && <span className="ak-ai-tab-pill">{unreadCount}</span>}
            </button>
          </nav>
        )}

        {/* ── Corps principal ── */}
        <div className="ak-ai-body" ref={bodyRef}>
          {/* Cas 1 : Invité non connecté */}
          {!user && (
            <div className="ak-ai-gate">
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: "var(--primary-light)",
                  color: "var(--primary)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Lock size={24} />
              </div>
              <h3>Mentor Maths réservé aux étudiants inscrits</h3>
              <p>
                Connecte-toi avec ton compte validé pour poser tes questions de Maths CPGE / ISCAE,
                envoyer une photo d&apos;exercice ou solliciter directement le Pr. Anass Khadir.
              </p>
              <div className="ak-ai-gate-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    onClose?.();
                    navigate("/login");
                  }}
                >
                  Se connecter <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    onClose?.();
                    navigate("/signup");
                  }}
                >
                  Créer un compte
                </button>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Bonjour Pr. Anass Khadir, je souhaite des informations pour accéder à la plateforme Maths CPGE / ISCAE."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ak-ai-escalate-btn"
                style={{ marginTop: 6, textDecoration: "none" }}
              >
                <ProfessorAvatar size={24} className="ak-prof-avatar-ring" />
                <span>Contacter Pr. Anass Khadir</span>
              </a>
            </div>
          )}

          {/* Cas 2 : Compte en attente / révoqué / refusé */}
          {user && !isApproved && (
            <div className="ak-ai-gate">
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: "rgba(245, 158, 11, 0.14)",
                  color: "#d97706",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Clock size={24} />
              </div>
              <h3>
                {isPending
                  ? "Validation du compte en cours"
                  : isRevoked || isRejected
                  ? "Accès restreint"
                  : "Compte non encore activé"}
              </h3>
              <p>
                {isPending
                  ? `Bonjour ${user.name || ""}, ton inscription est en attente de validation par le Pr. Anass Khadir. Dès validation, tu auras un accès complet au Mentor Maths et aux QCM.`
                  : "Ton accès à la plateforme privée est actuellement suspendu ou non validé. Contacte le Pr. Anass Khadir pour réactiver ton compte."}
              </p>
              <div className="ak-ai-gate-actions">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Bonjour Pr. Anass Khadir, je souhaite activer mon compte (${user.email || user.name}) sur quiz.anasskhadir.com pour accéder au Mentor Maths.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  <ProfessorAvatar size={22} style={{ border: "1.5px solid rgba(255,255,255,0.65)" }} />
                  <span>Contacter Pr. Anass Khadir (WhatsApp)</span>
                </a>
              </div>
            </div>
          )}

          {/* Cas 3 : Onglet CHAT */}
          {canUseAi && tab === "chat" && (
            <>
              {escalateFeedback && (
                <div
                  style={{
                    padding: "10px 12px",
                    borderRadius: 11,
                    background: "rgba(22, 163, 74, 0.12)",
                    color: "#15803d",
                    border: "1px solid rgba(22, 163, 74, 0.25)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 8,
                  }}
                >
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span>{escalateFeedback}</span>
                </div>
              )}

              {(!activeThread || activeThread.messages.length === 0) && !showEscalate && (
                <div className="ak-ai-welcome">
                  <div className="ak-ai-welcome-title">
                    Bonjour {user.name?.split(" ")[0] || "étudiant"}, prêt à travailler tes Maths ?
                  </div>
                  <div className="ak-ai-welcome-sub">
                    Pose une question de cours, envoie la photo d&apos;un exercice (TSI, MPSI/MP,
                    PCSI/PC, PSI, Passerelle, Concours ou ISCAE) ou demande un chapitre précis du site.
                  </div>
                  <div className="ak-ai-prompts">
                    {suggestedPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        className="ak-ai-prompt-chip"
                        onClick={() => handleSend(prompt)}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(activeThread?.messages || []).map((msg) => (
                <div
                  key={msg.id}
                  className={`ak-ai-msg ${msg.role === "user" ? "is-user" : "is-assistant"}`}
                >
                  <div className="ak-ai-bubble">
                    {msg.imagePreviewUrl && (
                      <img
                        src={msg.imagePreviewUrl}
                        alt="Photo d'exercice envoyée"
                        className="ak-ai-msg-img"
                      />
                    )}
                    {msg.role === "user" ? (
                      <div style={{ whiteSpace: "pre-wrap" }}>{msg.text}</div>
                    ) : (
                      <MathMarkdown content={msg.text} />
                    )}
                  </div>

                  {msg.role === "assistant" && Array.isArray(msg.resources) && msg.resources.length > 0 && (
                    <div className="ak-ai-resources">
                      {msg.resources.map((res) => {
                        const isVid = Boolean(res.videoUrl) || res.kind === "video";
                        const isPdf = !isVid && (Boolean(res.pdfUrl) || res.kind === "pdf");
                        const isDash = res.kind === "dashboard";
                        const actionHint = isVid
                          ? res.startSeconds
                            ? `Ouvrir à ${formatVideoTime(res.startSeconds)}`
                            : "Ouvrir la vidéo"
                          : isPdf
                          ? res.page
                            ? `Ouvrir le PDF · p. ${res.page}`
                            : "Ouvrir le PDF"
                          : isDash
                          ? "Ouvrir mon suivi"
                          : "Ouvrir";
                        return (
                          <button
                            key={`${msg.id}-${res.id}`}
                            type="button"
                            className={`ak-ai-res-card ${isVid ? "is-video" : isPdf ? "is-pdf" : ""}`}
                            onClick={() => handleOpenResource(res)}
                          >
                            <div style={{ textAlign: "left", minWidth: 0, flex: 1 }}>
                              <span className={`ak-ai-res-badge ${isVid ? "is-video" : isPdf ? "is-pdf" : ""}`}>
                                {res.badge || "Ressource"}
                              </span>
                              <div className="ak-ai-res-title">{res.title}</div>
                              {res.subtitle && <div className="ak-ai-res-sub">{res.subtitle}</div>}
                              <div className="ak-ai-res-cta">{actionHint} →</div>
                            </div>
                            {isVid ? (
                              <PlayCircle size={18} style={{ flexShrink: 0, color: "#ef4444" }} />
                            ) : isPdf ? (
                              <FileText size={16} style={{ flexShrink: 0, color: "var(--primary)" }} />
                            ) : isDash ? (
                              <Target size={16} style={{ flexShrink: 0, color: "#15803d" }} />
                            ) : (
                              <BookOpen size={15} style={{ flexShrink: 0, color: "var(--primary)" }} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              {sending && (
                <div className="ak-ai-msg is-assistant">
                  <div
                    className="ak-ai-bubble"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--text-muted)" }}
                  >
                    <Loader2 size={15} className="spin" />
                    <span>Rédaction de la démonstration en cours...</span>
                  </div>
                </div>
              )}

              {/* Formulaire d'escalade vers Pr. Anass Khadir */}
              {showEscalate && (
                <form className="ak-ai-escalate-modal" onSubmit={handleSubmitEscalation}>
                  <div className="ak-ai-list-head">
                    <div className="ak-ai-prof-card-head">
                      <ProfessorAvatar size={38} className="ak-prof-avatar-ring" />
                      <div>
                        <strong style={{ fontSize: "0.88rem", display: "block", lineHeight: 1.2 }}>
                          Contacter Pr. Anass Khadir
                        </strong>
                        <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                          Professeur agrégé de Mathématiques CPGE
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="ak-ai-callout-close"
                      onClick={() => setShowEscalate(false)}
                      aria-label="Fermer le formulaire"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <label style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)" }}>
                      Type de demande
                      <select
                        value={escalateReason}
                        onChange={(e) => setEscalateReason(e.target.value)}
                        style={{
                          width: "100%",
                          marginTop: 4,
                          padding: "7px 9px",
                          borderRadius: 9,
                          border: "1px solid var(--border)",
                          background: "var(--surface-2)",
                          color: "var(--text)",
                          fontSize: "0.78rem",
                        }}
                      >
                        <option value="blocage">Blocage sur un exercice</option>
                        <option value="essai">Vérifier mon brouillon</option>
                        <option value="probleme">Signaler un souci / PDF</option>
                      </select>
                    </label>
                    <label style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)" }}>
                      Filière / Niveau
                      <select
                        value={escalateBranch}
                        onChange={(e) => setEscalateBranch(e.target.value)}
                        style={{
                          width: "100%",
                          marginTop: 4,
                          padding: "7px 9px",
                          borderRadius: 9,
                          border: "1px solid var(--border)",
                          background: "var(--surface-2)",
                          color: "var(--text)",
                          fontSize: "0.78rem",
                        }}
                      >
                        {BRANCH_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <textarea
                    className="ak-ai-textarea"
                    rows={3}
                    required
                    placeholder="Explique précisément où tu bloques ou quelle étape tu veux faire vérifier..."
                    value={escalateText}
                    onChange={(e) => setEscalateText(e.target.value)}
                  />

                  {escalateImage && (
                    <div className="ak-ai-pending-img">
                      <img src={escalateImage.previewUrl} alt="Pièce jointe" />
                      <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>
                        {escalateImage.name || "Photo jointe"}
                      </span>
                      <button
                        type="button"
                        className="ak-ai-callout-close"
                        onClick={() => setEscalateImage(null)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => escalateFileRef.current?.click()}
                    >
                      <ImagePlus size={14} /> Joindre photo
                    </button>
                    <input
                      ref={escalateFileRef}
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => handlePickImage(e, "escalate")}
                    />
                    <button
                      type="submit"
                      className="btn btn-primary btn-sm"
                      disabled={escalating || !escalateText.trim()}
                    >
                      {escalating ? "Envoi..." : "Transmettre au Prof"}
                    </button>
                  </div>
                </form>
              )}

              {error && <div className="ak-ai-error">{error}</div>}
            </>
          )}

          {/* Cas 3b : Onglet PLAN (Coach & Feuille de route ultime) */}
          {canUseAi && tab === "plan" && prepPlan && (
            <div className="ak-ai-plan">
              <div className="ak-ai-plan-hero">
                <div className="ak-ai-plan-hero-top">
                  <div>
                    <div className="ak-ai-plan-kicker">
                      {prepPlan.snapshot.track ? `Filière ${prepPlan.snapshot.track.fullLabel}` : "Coach Maths CPGE"}
                    </div>
                    <div className="ak-ai-plan-big">
                      {prepPlan.snapshot.total > 0
                        ? `${prepPlan.snapshot.pct}% du programme validé`
                        : "Définis ta branche pour un plan sur mesure"}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="ak-ai-plan-dash-btn"
                    onClick={() => {
                      navigate("/mon-suivi");
                      onClose?.();
                    }}
                  >
                    Mon suivi →
                  </button>
                </div>

                {prepPlan.snapshot.total > 0 && (
                  <div className="ak-ai-plan-bars">
                    <div className="ak-ai-plan-bar-row">
                      <span>{prepPlan.snapshot.track?.supLabel}</span>
                      <span>{prepPlan.snapshot.supDone}/{prepPlan.snapshot.supTotal}</span>
                    </div>
                    <progress
                      className="sd-lin-prog is-sup"
                      value={prepPlan.snapshot.supDone}
                      max={Math.max(1, prepPlan.snapshot.supTotal)}
                    />
                    <div className="ak-ai-plan-bar-row" style={{ marginTop: 6 }}>
                      <span>{prepPlan.snapshot.track?.speLabel}</span>
                      <span>{prepPlan.snapshot.speDone}/{prepPlan.snapshot.speTotal}</span>
                    </div>
                    <progress
                      className="sd-lin-prog is-spe"
                      value={prepPlan.snapshot.speDone}
                      max={Math.max(1, prepPlan.snapshot.speTotal)}
                    />
                  </div>
                )}
              </div>

              <div className="ak-ai-plan-section-title">
                <Compass size={14} aria-hidden="true" /> Ta feuille de route recommandée
              </div>

              <div className="ak-ai-plan-steps">
                {prepPlan.steps.map((step) => (
                  <div key={step.id} className="ak-ai-plan-step">
                    <div className="ak-ai-plan-phase">{step.phase}</div>
                    <div className="ak-ai-plan-step-title">{step.title}</div>
                    <div className="ak-ai-plan-step-detail">{step.detail}</div>
                    <button
                      type="button"
                      className="ak-ai-plan-action"
                      onClick={() => handleOpenResource(step.action)}
                    >
                      {step.action?.kind === "video" ? (
                        <PlayCircle size={13} aria-hidden="true" />
                      ) : step.action?.kind === "pdf" ? (
                        <FileText size={13} aria-hidden="true" />
                      ) : (
                        <ArrowRight size={13} aria-hidden="true" />
                      )}
                      <span>{step.actionLabel}</span>
                    </button>
                  </div>
                ))}
              </div>

              {prepPlan.recentAdditions.length > 0 && (
                <>
                  <div className="ak-ai-plan-section-title" style={{ marginTop: 4 }}>
                    <Sparkles size={14} aria-hidden="true" /> Ajouts récents sur la plateforme
                  </div>
                  <div className="ak-ai-resources">
                    {prepPlan.recentAdditions.map((res) => (
                      <button
                        key={res.id}
                        type="button"
                        className={`ak-ai-res-card ${res.kind === "video" ? "is-video" : "is-pdf"}`}
                        onClick={() => handleOpenResource(res)}
                      >
                        <div style={{ textAlign: "left", minWidth: 0, flex: 1 }}>
                          <span className={`ak-ai-res-badge ${res.kind === "video" ? "is-video" : "is-pdf"}`}>
                            Nouveau · {res.badge}
                          </span>
                          <div className="ak-ai-res-title">{res.title}</div>
                        </div>
                        {res.kind === "video" ? (
                          <PlayCircle size={16} style={{ flexShrink: 0, color: "#ef4444" }} />
                        ) : (
                          <FileText size={15} style={{ flexShrink: 0, color: "var(--primary)" }} />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <button
                type="button"
                className="ak-ai-plan-gen-btn"
                onClick={() =>
                  handleSend(
                    "Construis-moi un plan de préparation ultime et ultra-concret pour cette semaine basé sur mon avancement réel, mes chapitres fragiles, mes rappels prioritaires et mes vidéos en cours. Indique exactement les ressources (vidéos/PDF) à ouvrir en premier."
                  )
                }
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>Générer mon plan IA de la semaine</span>
              </button>
            </div>
          )}

          {/* Cas 4 : Onglet HISTORIQUE */}
          {canUseAi && tab === "history" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  Mes conversations
                </span>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleNewThread}>
                  <Plus size={14} /> Nouvelle
                </button>
              </div>
              {threads.map((th) => (
                <div
                  key={th.id}
                  className="ak-ai-list-card"
                  style={{
                    borderColor: th.id === activeThread?.id ? "var(--primary)" : undefined,
                  }}
                >
                  <div className="ak-ai-list-head">
                    <button
                      type="button"
                      className="ak-ai-list-title"
                      onClick={() => {
                        setActiveThreadId(th.id);
                        setTab("chat");
                      }}
                    >
                      {th.title || "Discussion Maths"}
                    </button>
                    <button
                      type="button"
                      className="ak-ai-callout-close"
                      title="Supprimer cette discussion"
                      onClick={() => handleDeleteThread(th.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    {(th.messages || []).length} message(s) ·{" "}
                    {th.updatedAt ? new Date(th.updatedAt).toLocaleDateString("fr-FR") : ""}
                  </div>
                </div>
              ))}
            </>
          )}

          {/* Cas 5 : Onglet RÉPONSES PROF */}
          {canUseAi && tab === "replies" && (
            <>
              {isStaff && (
                <div
                  className="ak-ai-list-card"
                  style={{ borderColor: "var(--primary)", background: "var(--primary-light)" }}
                >
                  <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--primary)" }}>
                    Espace Professeur actif
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-2)" }}>
                    Retrouvez toutes les demandes d&apos;étudiants dans le Tableau de bord → onglet « Messages IA & Élèves ».
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ alignSelf: "flex-start" }}
                    onClick={() => {
                      onClose?.();
                      navigate("/dashboard");
                    }}
                  >
                    Ouvrir le Tableau de bord
                  </button>
                </div>
              )}

              {loadingInbox ? (
                <div style={{ textAlign: "center", padding: 24, color: "var(--text-muted)", fontSize: "0.82rem" }}>
                  Chargement des échanges avec le professeur...
                </div>
              ) : inboxItems.length === 0 ? (
                <div className="ak-ai-gate" style={{ padding: "20px 16px" }}>
                  <ProfessorAvatar size={64} className="ak-prof-avatar-ring" />
                  <h3>Échanges directs avec Pr. Anass Khadir</h3>
                  <p>
                    Si une étape d&apos;exercice reste floue, clique sur « Contacter le Prof »
                    dans le chat pour envoyer ta question ou une photo de ton brouillon.
                  </p>
                </div>
              ) : (
                inboxItems.map((item) => {
                  const replies = Array.isArray(item.professor_replies) ? item.professor_replies : [];
                  return (
                    <div key={item.id} className="ak-ai-list-card">
                      <div className="ak-ai-list-head">
                        <span className="ak-ai-res-badge" style={{ marginBottom: 0 }}>
                          {item.branch || "CPGE"} · {item.reason || "blocage"}
                        </span>
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 800,
                            color: item.status === "resolved" ? "#15803d" : "#d97706",
                          }}
                        >
                          {item.status === "resolved" ? "Répondu" : "En attente"}
                        </span>
                      </div>
                      <div style={{ fontSize: "0.81rem", color: "var(--text)", whiteSpace: "pre-wrap" }}>
                        {item.student_message}
                      </div>
                      {item.image_data_url && (
                        <img
                          src={item.image_data_url}
                          alt="Pièce jointe étudiant"
                          className="ak-ai-msg-img"
                          style={{ marginTop: 4 }}
                        />
                      )}
                      {replies.map((rep) => (
                        <div key={rep.id || rep.createdAt} className="ak-ai-prof-reply">
                          <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 800, fontSize: "0.74rem", color: "var(--primary)", marginBottom: 6 }}>
                            <ProfessorAvatar size={22} className="ak-prof-avatar-ring" />
                            <span>
                              {rep.authorName || "Pr. Anass Khadir"} ·{" "}
                              {rep.createdAt ? new Date(rep.createdAt).toLocaleDateString("fr-FR") : ""}
                            </span>
                          </div>
                          <MathMarkdown content={rep.text} />
                          {rep.imageDataUrl && (
                            <img
                              src={rep.imageDataUrl}
                              alt="Correction du professeur"
                              className="ak-ai-msg-img"
                              style={{ marginTop: 6 }}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })
              )}
            </>
          )}
        </div>

        {/* ── Barre d'escalade + Composer (onglet Chat uniquement) ── */}
        {canUseAi && tab === "chat" && (
          <>
            <div className="ak-ai-escalate-bar">
              <span>Besoin du professeur ?</span>
              <button type="button" className="ak-ai-escalate-btn" onClick={openEscalateModal}>
                <ProfessorAvatar size={22} className="ak-prof-avatar-ring" />
                <span>Contacter Pr. Anass Khadir</span>
              </button>
            </div>

            <div className="ak-ai-composer">
              {pendingImage && (
                <div className="ak-ai-pending-img">
                  <img src={pendingImage.previewUrl} alt="Aperçu photo exercice" />
                  <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {pendingImage.name}
                  </span>
                  <button
                    type="button"
                    className="ak-ai-callout-close"
                    onClick={() => setPendingImage(null)}
                    aria-label="Retirer l'image"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}

              <div className="ak-ai-input-row">
                <button
                  type="button"
                  className="ak-ai-attach-btn"
                  title="Envoyer la photo d'un exercice"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={sending}
                >
                  <ImagePlus size={18} />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => handlePickImage(e, "chat")}
                />

                <textarea
                  className="ak-ai-textarea"
                  rows={1}
                  placeholder="Pose ta question de Maths (ou joins une photo)..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  disabled={sending}
                />

                <button
                  type="button"
                  className="ak-ai-send-btn"
                  aria-label="Envoyer"
                  disabled={sending || (!input.trim() && !pendingImage)}
                  onClick={() => handleSend()}
                >
                  {sending ? <Loader2 size={17} /> : <Send size={17} />}
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>

    {activeVideoModal && (
      <SecureVideoModal
        videoUrl={activeVideoModal.url}
        title={activeVideoModal.title}
        chapterKey={activeVideoModal.chapterKey}
        branchId={activeVideoModal.branchId}
        initialTimeSeconds={activeVideoModal.startSeconds}
        onClose={() => setActiveVideoModal(null)}
      />
    )}

    {activePdfModal && (
      <PdfPreviewModal
        url={activePdfModal.url}
        title={activePdfModal.title}
        docType={activePdfModal.docType}
        initialPage={activePdfModal.initialPage}
        onClose={() => setActivePdfModal(null)}
      />
    )}
    </>
  );
}
