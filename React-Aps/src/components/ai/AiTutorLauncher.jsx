import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { fetchStudentInboxItems } from "../../services/aiTutorService.js";
import {
  dismissCoachNudge,
  getProactiveCoachNudge,
} from "../../services/aiCoachService.js";
import { subscribeVideoProgress } from "../../services/videoProgressService.js";
import SecureVideoModal from "../SecureVideoModal.jsx";
import MathAssistantEmblem from "./MathAssistantEmblem.jsx";
import "./aiTutor.css";

const AiTutorWidget = lazy(() => import("./AiTutorWidget.jsx"));

export default function AiTutorLauncher() {
  const location = useLocation();
  const { user, isApproved } = useAuth();

  const [open, setOpen] = useState(false);
  const [initialTab, setInitialTab] = useState("chat");
  const [hasOpened, setHasOpened] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [nudge, setNudge] = useState(null);
  const [quickVideo, setQuickVideo] = useState(null);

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

  // Recalculate intelligent proactive coach nudge on route change or video progress update
  useEffect(() => {
    const refresh = () => {
      setNudge(getProactiveCoachNudge(user?.id));
    };
    refresh();
    const unsub = subscribeVideoProgress((uid) => {
      if (uid === user?.id) refresh();
    });
    const timer = setInterval(refresh, 5 * 60_000); // check every 5 min
    return () => {
      unsub();
      clearInterval(timer);
    };
  }, [user?.id, location.pathname]);

  // Ne pas gêner les écrans de connexion / inscription
  const hiddenRoutes = ["/login", "/signup"];
  if (hiddenRoutes.includes(location.pathname)) {
    return null;
  }

  const handleOpen = (targetTab = "chat") => {
    setInitialTab(targetTab);
    setHasOpened(true);
    setOpen(true);
  };

  const handleNudgeClick = () => {
    if (!nudge) {
      handleOpen("chat");
      return;
    }
    if (nudge.ctaType === "video" && nudge.action?.videoUrl) {
      setQuickVideo(nudge.action);
      dismissCoachNudge(user?.id, nudge.id);
      setNudge(null);
      return;
    }
    if (nudge.ctaType === "plan") {
      handleOpen("plan");
      dismissCoachNudge(user?.id, nudge.id);
      setNudge(null);
      return;
    }
    handleOpen("chat");
  };

  const handleDismissNudge = () => {
    if (nudge?.id) dismissCoachNudge(user?.id, nudge.id);
    setNudge(null);
  };

  return (
    <>
      {!open && (
        <div className="ak-ai-dock">
          {nudge && (
            <div className="ak-ai-callout">
              <button type="button" className="ak-ai-callout-btn" onClick={handleNudgeClick}>
                <span className="ak-ai-callout-eyebrow">
                  <MathAssistantEmblem size={15} tone="adaptive" /> {nudge.eyebrow}
                </span>
                <div className="ak-ai-callout-title">{nudge.title}</div>
                <div className="ak-ai-callout-sub">{nudge.sub}</div>
              </button>
              <button
                type="button"
                className="ak-ai-callout-close"
                aria-label="Fermer la notification"
                onClick={handleDismissNudge}
              >
                <X size={14} />
              </button>
            </div>
          )}

          <button
            type="button"
            className="ak-ai-orb"
            aria-label="Ouvrir le Mentor Maths CPGE"
            title="Mentor Maths · Coach IA"
            onClick={() => handleOpen("chat")}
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
            initialTab={initialTab}
            onClose={() => setOpen(false)}
            onUnreadChange={setUnreadCount}
          />
        </Suspense>
      )}

      {quickVideo && (
        <SecureVideoModal
          videoUrl={quickVideo.videoUrl}
          title={quickVideo.title}
          chapterKey={quickVideo.chapterKey}
          branchId={quickVideo.branchId}
          initialTimeSeconds={quickVideo.startSeconds}
          onClose={() => setQuickVideo(null)}
        />
      )}
    </>
  );
}
