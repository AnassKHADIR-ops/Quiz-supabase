import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { fetchStudentInboxItems } from "../../services/aiTutorService.js";
import MathAssistantEmblem from "./MathAssistantEmblem.jsx";
import "./aiTutor.css";

const AiTutorWidget = lazy(() => import("./AiTutorWidget.jsx"));

const CALLOUT_DISMISSED_KEY = "ak_ai_callout_dismissed_v1";

export default function AiTutorLauncher() {
  const location = useLocation();
  const { user, isApproved } = useAuth();

  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [calloutDismissed, setCalloutDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(CALLOUT_DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  });

  // Vérifier les réponses non lues du professeur pour l'étudiant validé
  useEffect(() => {
    if (!user?.id || !isApproved) {
      setUnreadCount(0);
      return;
    }
    let cancelled = false;
    const loadUnread = () => {
      fetchStudentInboxItems(user.id)
        .then((items) => {
          if (!cancelled) {
            setUnreadCount(items.filter((i) => i.student_unread).length);
          }
        })
        .catch(() => {});
    };
    loadUnread();
    const interval = setInterval(loadUnread, 90_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [user?.id, isApproved]);

  // Ne pas gêner les écrans de connexion / inscription
  const hiddenRoutes = ["/login", "/signup"];
  if (hiddenRoutes.includes(location.pathname)) {
    return null;
  }

  const handleOpen = () => {
    setHasOpened(true);
    setOpen(true);
  };

  const handleDismissCallout = () => {
    setCalloutDismissed(true);
    try {
      sessionStorage.setItem(CALLOUT_DISMISSED_KEY, "1");
    } catch {
      // Ignore
    }
  };

  return (
    <>
      {!open && (
        <div className="ak-ai-dock">
          {!calloutDismissed && (
            <div className="ak-ai-callout">
              <button type="button" className="ak-ai-callout-btn" onClick={handleOpen}>
                <span className="ak-ai-callout-eyebrow">
                  <MathAssistantEmblem size={16} tone="adaptive" /> Mentor Maths CPGE
                </span>
                <div className="ak-ai-callout-title">Un blocage en Maths CPGE ?</div>
                <div className="ak-ai-callout-sub">
                  Pose ta question, envoie une photo d&apos;exercice ou contacte le Prof.
                </div>
              </button>
              <button
                type="button"
                className="ak-ai-callout-close"
                aria-label="Fermer l'info-bulle"
                onClick={handleDismissCallout}
              >
                <X size={14} />
              </button>
            </div>
          )}

          <button
            type="button"
            className="ak-ai-orb"
            aria-label="Ouvrir le Mentor Maths CPGE"
            title="Mentor Maths · CPGE & ISCAE"
            onClick={handleOpen}
          >
            <MathAssistantEmblem size={32} />
            {unreadCount > 0 ? (
              <span className="ak-ai-orb-badge">{unreadCount}</span>
            ) : (
              <span className="ak-ai-orb-dot" />
            )}
          </button>
        </div>
      )}

      {hasOpened && (
        <Suspense fallback={null}>
          <AiTutorWidget
            open={open}
            onClose={() => setOpen(false)}
            onUnreadChange={setUnreadCount}
          />
        </Suspense>
      )}
    </>
  );
}
