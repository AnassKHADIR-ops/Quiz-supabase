import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  Lock,
  X,
  PlayCircle,
  CheckCircle,
  ArrowRight,
  Download,
  FileText,
  Zap,
  ShieldCheck,
  ShieldAlert,
  Clock,
  RefreshCw,
  AlertTriangle
} from "./Icon.jsx";
import WhatsAppContactButton from "./WhatsAppContactButton.jsx";

export default function AuthGateModal({
  isOpen = true,
  onClose,
  contentType = "video", // "video" | "correction" | "exam" | "member"
  title,
}) {
  const location = useLocation();
  const currentUrl = location.pathname + location.search;
  const { user, isRevoked, isPending, isRejected, logout, refreshUser, reapplyAccess } = useAuth();
  const [checking, setChecking] = useState(false);
  const [reapplying, setReapplying] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCheckStatus = async () => {
    setChecking(true);
    setNotice("");
    const updated = await refreshUser();
    setChecking(false);
    if (updated?.status === "approved" || updated?.role === "teacher" || updated?.role === "admin") {
      setNotice("Votre compte a été validé ! Accès débloqué.");
      setTimeout(() => {
        onClose();
      }, 1200);
    } else if (updated?.status === "revoked") {
      setNotice("Votre accès est actuellement révoqué.");
    } else {
      setNotice("Votre demande est toujours en attente d'approbation.");
    }
  };

  const handleLogoutAndClose = async () => {
    await logout();
    onClose();
  };

  const handleReapply = async () => {
    setReapplying(true);
    setNotice("");
    try {
      await reapplyAccess();
      setNotice("Nouvelle demande envoyée ! Le professeur peut maintenant voir votre demande dans son tableau de bord.");
    } catch (err) {
      setNotice(err.message || "Erreur lors de l'envoi de la demande.");
    } finally {
      setReapplying(false);
    }
  };

  // Base configuration per content type
  const baseConfig = {
    video: {
      badge: "Replay Vidéo • Espace Membre",
      badgeColor: "#ef4444",
      icon: <PlayCircle size={30} />,
      title: title ? `Vidéo : ${title}` : "Séance Vidéo & Replay",
      headline: "Contenu Réservé aux Membres",
      description:
        "Les explications détaillées en vidéo et les replays interactifs sont réservés aux étudiants membres autorisés de la plateforme.",
    },
    correction: {
      badge: "Correction PDF • Espace Membre",
      badgeColor: "#10b981",
      icon: <CheckCircle size={30} />,
      title: title ? `Correction : ${title}` : "Correction Détaillée PDF",
      headline: "Correction Réservée aux Membres",
      description:
        "L'accès aux solutions rédigées, aux démonstrations complètes et aux fiches corrigées nécessite une autorisation membre validée.",
    },
    exam: {
      badge: "Examen Privé • Espace Membre",
      badgeColor: "#4361ee",
      icon: <Lock size={30} />,
      title: title || "Épreuve & QCM Concours",
      headline: "Accès Réservé aux Étudiants Inscrits",
      description:
        "Pour passer ce test interactif et enregistrer vos résultats personnalisés, un compte approuvé est nécessaire.",
    },
    download: {
      badge: "Téléchargement PDF · Espace Membre",
      badgeColor: "#1d4ed8",
      icon: <Download size={30} />,
      title: title ? `Télécharger : ${title}` : "Téléchargement de document PDF",
      headline: "Téléchargement Réservé aux Membres",
      description:
        "La consultation en ligne est libre, mais le téléchargement illimité des cours, supports de séances à distance, fiches et énoncés est réservé aux membres inscrits et validés.",
    },
    member: {
      badge: "Accès Membre",
      badgeColor: "#d97706",
      icon: <ShieldCheck size={30} />,
      title: title || "Espace Membre Requis",
      headline: "Espace Membre Requis",
      description:
        "Ce contenu pédagogique exclusif est accessible aux membres actifs et validés de la plateforme.",
    },
  }[contentType] || {
    badge: "Espace Membre",
    badgeColor: "#4361ee",
    icon: <Lock size={30} />,
    title: title || "Contenu Réservé",
    headline: "Espace Membre Requis",
    description: "Connectez-vous avec un compte membre actif pour débloquer l'accès complet.",
  };

  const loginLink = `/login?redirect=${encodeURIComponent(currentUrl)}`;
  const signupLink = `/signup?redirect=${encodeURIComponent(currentUrl)}`;

  // ── Mode 1: Compte Révoqué ou Refusé (Ancien étudiant souhaitant revenir) ──
  if (isRevoked || isRejected) {
    return (
      <div className="modal-backdrop" onMouseDown={onClose} style={{ zIndex: 1100, overflowY: "auto", padding: "16px 12px" }}>
        <div
          className="auth-gate-modal fade-up"
          onMouseDown={(e) => e.stopPropagation()}
          style={{
            maxWidth: 500,
            width: "min(94vw, 500px)",
            maxHeight: "min(92vh, 720px)",
            borderRadius: 20,
            overflowY: "auto",
            overflowX: "hidden",
            background: "var(--card-bg, #ffffff)",
            boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.4)",
            border: "1px solid var(--border)",
            padding: 0,
            textAlign: "center",
            margin: "auto",
          }}
        >
          {/* Header Révoqué / Refusé */}
          <div
            style={{
              position: "relative",
              background: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #991b1b 100%)",
              padding: "24px 20px 18px",
              color: "white",
            }}
          >
            <button
              onClick={onClose}
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                background: "rgba(255, 255, 255, 0.2)",
                border: "none",
                borderRadius: "50%",
                width: 32,
                height: 32,
                display: "grid",
                placeItems: "center",
                color: "white",
                cursor: "pointer",
              }}
              title="Fermer"
            >
              <X size={16} />
            </button>

            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: 16,
                background: "rgba(255, 255, 255, 0.18)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                display: "grid",
                placeItems: "center",
                margin: "0 auto 10px",
                color: "#ffffff",
              }}
            >
              <ShieldAlert size={28} />
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(0, 0, 0, 0.25)",
                padding: "3px 12px",
                borderRadius: 99,
                fontSize: "0.72rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              <AlertTriangle size={13} style={{ color: "#fca5a5" }} />
              {isRevoked ? "Accès Suspendu • Compte Révoqué" : "Demande non approuvée"}
            </div>

            <h2 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "0 0 4px", color: "white" }}>
              {isRevoked ? "Accès Révoqué" : "Accès Non Accordé"}
            </h2>
            <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.9, lineHeight: 1.4 }}>
              {title ? `Accès bloqué : ${title}` : "Accès aux contenus privés suspendu"}
            </p>
          </div>

          <div style={{ padding: "18px 22px 18px", background: "var(--surface)" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.45, margin: "0 0 14px" }}>
              {isRevoked ? (
                <>
                  Votre accès à cette plateforme privée a été <strong>révoqué</strong>. Vous pouvez envoyer une nouvelle demande d'accès ci-dessous afin qu'elle apparaisse directement dans le tableau de bord du professeur.
                </>
              ) : (
                <>
                  Votre demande précédente n'a pas été acceptée. Vous pouvez soumettre une nouvelle demande d'approbation ou contacter le professeur sur WhatsApp.
                </>
              )}
            </p>

            {/* Identifiant utilisateur */}
            <div
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "10px 14px",
                marginBottom: 14,
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: "var(--text)", fontSize: "0.88rem" }}>{user?.name || "Étudiant"}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", fontFamily: "monospace" }}>{user?.email}</div>
              </div>
              <span className="badge badge-danger">{isRevoked ? "Accès Révoqué" : "Refusé"}</span>
            </div>

            {notice && (
              <div
                style={{
                  margin: "0 0 14px",
                  padding: "9px 12px",
                  borderRadius: 10,
                  background: "var(--primary-light)",
                  color: "var(--primary)",
                  fontWeight: 600,
                  fontSize: "0.83rem",
                }}
              >
                {notice}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <button
                type="button"
                onClick={handleReapply}
                disabled={reapplying}
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center", fontWeight: 700, borderRadius: 12, padding: "11px 16px", fontSize: "0.92rem" }}
              >
                {reapplying ? (
                  <><span className="spinner" style={{ width: 15, height: 15, borderWidth: 2, borderTopColor: "white" }} /> Envoi de la demande…</>
                ) : (
                  <><RefreshCw size={15} /> Demander à nouveau l'accès</>
                )}
              </button>
              <WhatsAppContactButton
                user={user}
                type={isRevoked ? "revoked" : "rejected"}
                contentTitle={title}
                variant="modal"
                label="Demander le déblocage sur WhatsApp"
              />
              <button
                type="button"
                onClick={handleLogoutAndClose}
                className="btn btn-secondary"
                style={{ width: "100%", justifyContent: "center", fontWeight: 600, borderRadius: 12, padding: "10px 16px", fontSize: "0.92rem" }}
              >
                Se déconnecter
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-muted)",
                  fontSize: "0.8rem",
                  marginTop: 6,
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Mode 2: Compte en attente d'approbation ──
  if (isPending) {
    return (
      <div className="modal-backdrop" onMouseDown={onClose} style={{ zIndex: 1100, overflowY: "auto", padding: "16px 12px" }}>
        <div
          className="auth-gate-modal fade-up"
          onMouseDown={(e) => e.stopPropagation()}
          style={{
            maxWidth: 500,
            width: "min(94vw, 500px)",
            maxHeight: "min(92vh, 720px)",
            borderRadius: 20,
            overflowY: "auto",
            overflowX: "hidden",
            background: "var(--card-bg, #ffffff)",
            boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.4)",
            border: "1px solid var(--border)",
            padding: 0,
            textAlign: "center",
            margin: "auto",
          }}
        >
          <div
            style={{
              position: "relative",
              background: "linear-gradient(135deg, #78350f 0%, #d97706 50%, #b45309 100%)",
              padding: "24px 20px 18px",
              color: "white",
            }}
          >
            <button
              onClick={onClose}
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                background: "rgba(255, 255, 255, 0.2)",
                border: "none",
                borderRadius: "50%",
                width: 32,
                height: 32,
                display: "grid",
                placeItems: "center",
                color: "white",
                cursor: "pointer",
              }}
              title="Fermer"
            >
              <X size={16} />
            </button>

            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: 16,
                background: "rgba(255, 255, 255, 0.18)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                display: "grid",
                placeItems: "center",
                margin: "0 auto 10px",
                color: "#ffffff",
              }}
            >
              <Clock size={28} />
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(0, 0, 0, 0.2)",
                padding: "3px 12px",
                borderRadius: 99,
                fontSize: "0.72rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              <Clock size={13} style={{ color: "#fef08a" }} />
              En attente d'approbation
            </div>

            <h2 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "0 0 4px", color: "white" }}>
              Inscription en cours d'examen
            </h2>
            <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.9, lineHeight: 1.4 }}>
              Votre compte est en attente de validation par l'administrateur
            </p>
          </div>

          <div style={{ padding: "18px 22px 18px", background: "var(--surface)" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.45, margin: "0 0 14px" }}>
              Cette plateforme est privée. Votre demande d'accès a été transmise. Les replays vidéo et corrections détaillées seront débloqués dès validation par le professeur.
            </p>

            <div
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "10px 14px",
                marginBottom: 16,
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: "var(--text)", fontSize: "0.88rem" }}>{user?.name || "Étudiant"}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", fontFamily: "monospace" }}>{user?.email}</div>
              </div>
              <span className="badge badge-warning">En attente</span>
            </div>

            {notice && (
              <div
                style={{
                  margin: "0 0 14px",
                  padding: "8px 12px",
                  borderRadius: 10,
                  background: notice.includes("débloqué") ? "var(--success-light)" : "var(--primary-light)",
                  color: notice.includes("débloqué") ? "var(--success)" : "var(--primary)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                {notice.includes("débloqué") ? <CheckCircle size={16} /> : <Clock size={16} />}
                {notice}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <WhatsAppContactButton
                user={user}
                type="pending"
                contentTitle={title}
                variant="modal"
                label="Demander la validation sur WhatsApp"
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCheckStatus}
                disabled={checking}
                style={{ width: "100%", justifyContent: "center", fontWeight: 700, borderRadius: 12, padding: "10px 16px", fontSize: "0.92rem" }}
              >
                {checking ? (
                  <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Vérification...</>
                ) : (
                  <><RefreshCw size={16} /> Actualiser mon statut</>
                )}
              </button>
              <button
                type="button"
                onClick={handleLogoutAndClose}
                className="btn btn-secondary btn-sm"
                style={{ width: "100%", justifyContent: "center", borderRadius: 12, padding: "8px 14px" }}
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Mode 3: Visiteur non connecté (Guest) ──
  return (
    <div className="modal-backdrop" onMouseDown={onClose} style={{ zIndex: 1100, overflowY: "auto", padding: "16px 12px" }}>
      <div
        className="auth-gate-modal fade-up"
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          maxWidth: 500,
          width: "min(94vw, 500px)",
          maxHeight: "min(92vh, 720px)",
          borderRadius: 20,
          overflowY: "auto",
          overflowX: "hidden",
          background: "var(--card-bg, #ffffff)",
          boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.4)",
          border: "1px solid var(--border)",
          padding: 0,
          textAlign: "center",
          margin: "auto",
        }}
      >
        {/* Top Decorative Banner */}
        <div
          style={{
            position: "relative",
            background: "linear-gradient(135deg, #132a4f 0%, #1d4ed8 55%, #3b82f6 100%)",
            padding: "24px 20px 18px",
            color: "white",
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: 14,
              right: 14,
              background: "rgba(255, 255, 255, 0.2)",
              border: "none",
              borderRadius: "50%",
              width: 32,
              height: 32,
              display: "grid",
              placeItems: "center",
              color: "white",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            title="Fermer"
          >
            <X size={16} />
          </button>

          {/* Glowing Icon Badge */}
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 16,
              background: "rgba(255, 255, 255, 0.18)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              display: "grid",
              placeItems: "center",
              margin: "0 auto 10px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              color: "#ffffff",
            }}
          >
            {baseConfig.icon}
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(6px)",
              padding: "3px 12px",
              borderRadius: 99,
              fontSize: "0.72rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 8,
              border: "1px solid rgba(255, 255, 255, 0.25)",
            }}
          >
            <ShieldCheck size={13} style={{ color: "#bfdbfe" }} />
            {baseConfig.badge}
          </div>

          <h2 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "0 0 4px", color: "white" }}>
            {baseConfig.headline}
          </h2>
          <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.9, lineHeight: 1.4 }}>
            {baseConfig.title}
          </p>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "18px 22px 18px", background: "var(--surface)" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.45, margin: "0 0 14px" }}>
            {baseConfig.description}
          </p>

          {/* Platform Perks List */}
          <div
            style={{
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "10px 14px",
              marginBottom: 16,
              textAlign: "left",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.82rem", color: "var(--text)" }}>
              <Download size={15} style={{ color: "var(--primary)", flexShrink: 0 }} aria-hidden="true" />
              <span><strong>Téléchargements PDF illimités</strong> : Cours, séances à distance, fiches et énoncés</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.82rem", color: "var(--text)" }}>
              <PlayCircle size={15} style={{ color: "#dc2626", flexShrink: 0 }} aria-hidden="true" />
              <span><strong>Vidéos &amp; Replays HD</strong> : Explications pas-à-pas de chaque chapitre</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.82rem", color: "var(--text)" }}>
              <FileText size={15} style={{ color: "#059669", flexShrink: 0 }} aria-hidden="true" />
              <span><strong>Corrections Détaillées &amp; QCM</strong> : Démonstrations complètes et suivi personnalisé</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Link
              to={loginLink}
              className="btn btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                fontWeight: 700,
                borderRadius: 12,
                padding: "11px 16px",
                fontSize: "0.95rem",
                boxShadow: "0 4px 14px rgba(67, 97, 238, 0.35)",
              }}
            >
              Se connecter à mon compte <ArrowRight size={16} />
            </Link>

            <Link
              to={signupLink}
              className="btn btn-secondary"
              style={{
                width: "100%",
                justifyContent: "center",
                fontWeight: 700,
                borderRadius: 12,
                padding: "10px 16px",
                fontSize: "0.95rem",
              }}
            >
              Créer un compte gratuitement
            </Link>
          </div>

          {/* Dismiss button */}
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-muted)",
              fontSize: "0.8rem",
              marginTop: 12,
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            Continuer la consultation libre des énoncés et synthèses
          </button>
        </div>
      </div>
    </div>
  );
}
