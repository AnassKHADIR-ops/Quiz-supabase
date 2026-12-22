import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { usersApi } from "../api.js";
import { supabase } from "../lib/supabase.js";
import {
  Users,
  UserCheck,
  UserX,
  UserMinus,
  Clock,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Trash,
  Inbox,
  Mail,
  KeyRound,
  Copy,
  Check,
  X,
  Eye,
  EyeOff,
  Phone,
} from "./Icon.jsx";
import AdminEmailModal from "./AdminEmailModal.jsx";
import { WhatsAppIcon } from "./WhatsAppContactButton.jsx";
import {
  openGmailDirectly,
  EMAIL_TEMPLATES,
  buildAccountValidatedWhatsAppText,
  buildTrialGrantedWhatsAppText,
} from "../utils/emailTemplates.js";
import { notifyStudentAccountStatus } from "../services/notificationService.js";

const CACHE_KEY = "ak_cached_admin_users_v3";
const TRIAL_PRESET_DAYS = [2, 3, 5, 7, 14, 30];
const OLD_PENDING_DAYS = 3;

function formatWhatsAppPhone(phone) {
  if (!phone) return "";
  let digits = String(phone).replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0") && digits.length === 10) {
    digits = "212" + digits.slice(1);
  }
  return digits;
}

function buildStudentWhatsAppUrl(phone, text) {
  const digits = formatWhatsAppPhone(phone);
  const encoded = encodeURIComponent(text);
  return digits
    ? `https://api.whatsapp.com/send?phone=${digits}&text=${encoded}`
    : `https://api.whatsapp.com/send?text=${encoded}`;
}

function getCachedUsers() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      sessionStorage.removeItem(CACHE_KEY);
      return [];
    }
    return parsed.filter((u) => u && typeof u === "object");
  } catch {
    try { sessionStorage.removeItem(CACHE_KEY); } catch {}
    return [];
  }
}

function setCachedUsers(list) {
  try {
    if (Array.isArray(list)) {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(list));
    }
  } catch {}
}

function getUserStatus(u) {
  return String(u?.status || "").trim().toLowerCase();
}

function isStaffRole(u) {
  const r = String(u?.role || "").trim().toLowerCase();
  return r === "teacher" || r === "admin";
}

function isPendingRequest(u) {
  return Boolean(u) && !isStaffRole(u) && getUserStatus(u) === "pending";
}

function isTrialActive(u, nowMs = Date.now()) {
  if (!u || isStaffRole(u) || getUserStatus(u) !== "approved") return false;
  if (!u.trial_expires_at) return false;
  return new Date(u.trial_expires_at).getTime() > nowMs;
}

function isActiveAccessUser(u, nowMs = Date.now()) {
  if (!u) return false;
  if (isStaffRole(u)) return true;
  if (getUserStatus(u) !== "approved") return false;
  if (u.trial_expires_at && new Date(u.trial_expires_at).getTime() <= nowMs) {
    return false;
  }
  return true;
}

function getRequestTimestamp(u) {
  const createdMs = u?.created_at ? new Date(u.created_at).getTime() : 0;
  const updatedMs = u?.updated_at ? new Date(u.updated_at).getTime() : 0;
  const validCreated = Number.isFinite(createdMs) ? createdMs : 0;
  const validUpdated = Number.isFinite(updatedMs) ? updatedMs : 0;
  return Math.max(validCreated, validUpdated);
}

function formatTrialCountdown(expiresAt) {
  if (!expiresAt) return null;
  const diffMs = new Date(expiresAt).getTime() - Date.now();
  if (diffMs <= 0) return { label: "Expiré", urgent: true, expired: true };
  const totalMinutes = Math.ceil(diffMs / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;

  if (days >= 1) {
    return {
      label: hours > 0 ? `${days}j ${hours}h restants` : `${days} jour${days > 1 ? "s" : ""} restant${days > 1 ? "s" : ""}`,
      urgent: days <= 1,
      expired: false,
    };
  }
  if (hours >= 1) {
    return {
      label: mins > 0 ? `${hours}h ${mins}m restantes` : `${hours}h restantes`,
      urgent: true,
      expired: false,
    };
  }
  return { label: `${Math.max(1, mins)} min restantes`, urgent: true, expired: false };
}

export default function UserAccessManager({ onPendingCountChange, onTrialCountChange }) {
  const [allUsers, setAllUsers] = useState(() => getCachedUsers());
  const users = allUsers;
  const setUsers = setAllUsers;
  const [loading, setLoading] = useState(() => getCachedUsers().length === 0);
  const [refreshing, setRefreshing] = useState(false);
  const [cleaningOldPending, setCleaningOldPending] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // "all" (actifs) | "approved" | "trial" | "pending" | "archived" | "reset"
  const realtimeTimerRef = useRef(null);
  const [actionId, setActionId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [lastNotification, setLastNotification] = useState(null);
  const [emailModalUser, setEmailModalUser] = useState(null);
  const [emailTemplateId, setEmailTemplateId] = useState("adhesion");

  // Activation rapide par Email (Accès définitif OU Essai limité)
  const [quickEmail, setQuickEmail] = useState("");
  const [quickMode, setQuickMode] = useState("approved"); // "approved" | "trial"
  const [quickDays, setQuickDays] = useState(7);
  const [quickApproving, setQuickApproving] = useState(false);

  // Modale de transfert / durée d'essai (pour basculer un étudiant validé -> essai ou prolonger un essai)
  const [trialModal, setTrialModal] = useState({
    user: null,
    days: 7,
    saving: false,
  });

  // Modale Gestion Mot de passe & Code WhatsApp
  const [passwordModal, setPasswordModal] = useState({
    user: null,
    tab: "code",
    code: "",
    expiresAt: null,
    generatingCode: false,
    newPassword: "",
    showPassword: true,
    savingPassword: false,
    copied: false,
  });

  const [copiedUserId, setCopiedUserId] = useState(null);

  const updateUsersList = useCallback((updater) => {
    setUsers((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      setCachedUsers(next);
      return next;
    });
  }, []);

  const handleOpenEmailModal = (user, templateId = "adhesion") => {
    setEmailTemplateId(templateId);
    setEmailModalUser(user);
  };

  const handleDirectGmail = (user, templateId = "adhesion") => {
    const tpl = EMAIL_TEMPLATES[templateId] || EMAIL_TEMPLATES.adhesion;
    const name = user.full_name || "";
    openGmailDirectly({
      to: user.email,
      subject: tpl.getSubject(name),
      body: tpl.getBody(name),
    });
  };

  const fetchUsers = useCallback(
    async (showSpinner = false) => {
      try {
        if (showSpinner) setRefreshing(true);
        setError("");
        const list = await usersApi.list();
        if (Array.isArray(list)) {
          const nowMs = Date.now();
          // Conserver la liste complète en mémoire pour la recherche globale et les onglets dédiés
          // (actifs, essais, demandes en attente, refusés/révoqués).
          updateUsersList(list);
          const trialsCount = list.filter((u) => isTrialActive(u, nowMs)).length;
          const pendCount = list.filter((u) => isPendingRequest(u)).length;
          onTrialCountChange?.(trialsCount);
          onPendingCountChange?.(pendCount);
        }
      } catch (err) {
        console.warn("[UserAccessManager] fetchUsers warning:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [onPendingCountChange, onTrialCountChange, updateUsersList]
  );

  // Keep Dashboard tab badges in sync even when rendering from cached users
  useEffect(() => {
    const nowMs = Date.now();
    onTrialCountChange?.(users.filter((u) => isTrialActive(u, nowMs)).length);
    onPendingCountChange?.(users.filter((u) => isPendingRequest(u)).length);
  }, [users, onPendingCountChange, onTrialCountChange]);

  useEffect(() => {
    let isMounted = true;
    fetchUsers(false).then(() => {
      if (isMounted && getCachedUsers().length === 0) {
        setTimeout(() => {
          if (isMounted) fetchUsers(false);
        }, 600);
      }
    });

    const scheduleRealtimeRefresh = () => {
      if (realtimeTimerRef.current) clearTimeout(realtimeTimerRef.current);
      realtimeTimerRef.current = setTimeout(() => {
        if (isMounted) fetchUsers(false);
      }, 400);
    };

    // Abonnement temps réel : toute nouvelle inscription ou redemande d'accès apparaît instantanément
    const profilesChannel = supabase
      .channel("admin-profiles-access-requests")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "profiles",
        },
        () => {
          scheduleRealtimeRefresh();
        }
      )
      .subscribe();

    // Filet de sécurité : rafraîchissement automatique toutes les 60s tant que l'onglet est visible
    const pollInterval = setInterval(() => {
      if (isMounted && document.visibilityState === "visible") {
        fetchUsers(false);
      }
    }, 60_000);

    const handleFocus = () => {
      if (document.visibilityState === "visible") {
        fetchUsers(false);
      }
    };
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleFocus);

    return () => {
      isMounted = false;
      if (realtimeTimerRef.current) clearTimeout(realtimeTimerRef.current);
      clearInterval(pollInterval);
      supabase.removeChannel(profilesChannel);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleFocus);
    };
  }, [fetchUsers]);

  const notify = (text, type = "success") => {
    setFeedback({ text, type });
    setTimeout(() => setFeedback(null), 5000);
  };

  // Envoi automatique Email + WhatsApp lors d'une validation ou d'un essai
  const dispatchAccountNotification = async ({ user, event, trialDays = null, trialExpiresAt = null }) => {
    const fullName = user?.full_name || user?.name || "";
    const email = user?.email || "";
    const phone = user?.phone || "";
    const fallbackWaText =
      event === "trial"
        ? buildTrialGrantedWhatsAppText({ name: fullName, email, days: trialDays || 7, expiresAt: trialExpiresAt })
        : buildAccountValidatedWhatsAppText({ name: fullName, email });
    const fallbackWaUrl = buildStudentWhatsAppUrl(phone, fallbackWaText);
    const emailTpl = event === "trial" ? EMAIL_TEMPLATES.trial_granted : EMAIL_TEMPLATES.account_approved;

    const result = await notifyStudentAccountStatus({
      userId: user?.id,
      fullName,
      email,
      phone,
      event,
      trialDays,
      trialExpiresAt,
    });

    setLastNotification({
      event,
      fullName: fullName || email,
      email,
      phone,
      trialDays,
      emailSent: Boolean(result?.email?.sent),
      emailError: result?.email?.error || "",
      emailSubject: result?.emailSubject || emailTpl.getSubject(fullName),
      emailBody: result?.emailBody || emailTpl.getBody(fullName),
      whatsappSent: Boolean(result?.whatsapp?.sent),
      whatsappError: result?.whatsapp?.error || "",
      whatsappUrl: result?.whatsapp?.waUrl || fallbackWaUrl,
    });
  };

  // Activation rapide par e-mail (Définitif OU Essai temporaire avec révocation automatique)
  const handleQuickActivateByEmail = async (e) => {
    e.preventDefault();
    const clean = quickEmail.trim().toLowerCase();
    if (!clean) {
      notify("Veuillez saisir ou coller l'adresse e-mail de l'étudiant.", "error");
      return;
    }
    setQuickApproving(true);
    try {
      if (quickMode === "trial") {
        const days = Math.max(1, Math.min(365, parseInt(quickDays, 10) || 7));
        const res = await usersApi.grantTrialByEmail(clean, days);
        notify(
          `Essai de ${days} jour${days > 1 ? "s" : ""} activé pour ${res?.full_name || clean} (révocation automatique à l'échéance).`
        );
        dispatchAccountNotification({
          user: { id: res?.id, full_name: res?.full_name, email: res?.email || clean, phone: res?.phone || "" },
          event: "trial",
          trialDays: days,
          trialExpiresAt: res?.trial_expires_at || new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString(),
        }).catch(() => {});
        setFilter("trial");
      } else {
        const approved = await usersApi.quickApproveByEmail(clean);
        notify(`Accès définitif validé avec succès pour ${approved?.full_name || clean} !`);
        dispatchAccountNotification({
          user: { id: approved?.id, full_name: approved?.full_name, email: approved?.email || clean, phone: approved?.phone || "" },
          event: "approved",
        }).catch(() => {});
      }
      setQuickEmail("");
      await fetchUsers(false);
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setQuickApproving(false);
    }
  };

  // Ouvrir la modale « Passer en essai / Modifier durée d'essai »
  const handleOpenTrialModal = (user) => {
    setTrialModal({
      user,
      days: Number(user.trial_days) > 0 ? Number(user.trial_days) : 7,
      saving: false,
    });
  };

  const handleCloseTrialModal = () => {
    setTrialModal((prev) => ({ ...prev, user: null, saving: false }));
  };

  const handleConfirmTrial = async (e) => {
    e?.preventDefault();
    const target = trialModal.user;
    if (!target) return;
    const days = Math.max(1, Math.min(365, parseInt(trialModal.days, 10) || 7));
    setTrialModal((prev) => ({ ...prev, saving: true }));
    try {
      const updated = await usersApi.grantTrial(target.id, days);
      updateUsersList((prev) => {
        const next = prev.map((u) =>
          u.id === target.id
            ? {
                ...u,
                status: "approved",
                trial_started_at: updated?.trial_started_at || new Date().toISOString(),
                trial_expires_at:
                  updated?.trial_expires_at ||
                  new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString(),
                trial_days: days,
                is_trial: true,
              }
            : u
        );
        onTrialCountChange?.(next.filter((u) => isTrialActive(u)).length);
        onPendingCountChange?.(next.filter((u) => !isStaffRole(u) && u.status === "pending").length);
        return next;
      });
      const resolvedExpiry =
        updated?.trial_expires_at ||
        new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
      notify(
        `${target.full_name || target.email} a été transféré(e) en essai pour ${days} jour${days > 1 ? "s" : ""} (révocation auto à la fin).`
      );
      dispatchAccountNotification({
        user: target,
        event: "trial",
        trialDays: days,
        trialExpiresAt: resolvedExpiry,
      }).catch(() => {});
      handleCloseTrialModal();
    } catch (err) {
      notify(err.message, "error");
      setTrialModal((prev) => ({ ...prev, saving: false }));
    }
  };

  // Valider définitivement un étudiant (en attente ou en essai)
  const handlePromotePermanent = async (user) => {
    setActionId(user.id);
    try {
      const res = await usersApi.approve(user.id);
      updateUsersList((prev) => {
        const next = prev.map((u) =>
          u.id === user.id
            ? {
                ...u,
                status: "approved",
                approved_at: res?.approved_at || new Date().toISOString(),
                revoked_at: null,
                trial_started_at: null,
                trial_expires_at: null,
                trial_days: null,
                is_trial: false,
              }
            : u
        );
        onTrialCountChange?.(next.filter((u) => isTrialActive(u)).length);
        onPendingCountChange?.(next.filter((u) => !isStaffRole(u) && u.status === "pending").length);
        return next;
      });
      notify(`Accès définitif validé pour ${user.full_name || user.email} !`);
      dispatchAccountNotification({
        user,
        event: "approved",
      }).catch(() => {});
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setActionId(null);
    }
  };

  // Ignorer / Refuser une demande en attente (la retire immédiatement de l'onglet Demandes)
  const handleRejectPending = async (user) => {
    setActionId(user.id);
    try {
      await usersApi.reject(user.id);
      updateUsersList((prev) => {
        const next = prev.map((u) => (u.id === user.id ? { ...u, status: "rejected" } : u));
        onPendingCountChange?.(next.filter((u) => !isStaffRole(u) && u.status === "pending").length);
        return next;
      });
      notify(`Demande de ${user.full_name || user.email} retirée de la liste.`, "warning");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setActionId(null);
    }
  };

  // Nettoyage en 1 clic de toutes les anciennes demandes (> 3 jours) qui encombrent la boîte
  const handleCleanOldPending = async () => {
    if (oldPendingUsers.length === 0) return;
    if (
      !window.confirm(
        `Retirer en 1 clic les ${oldPendingUsers.length} ancienne(s) demande(s) en attente de plus de ${OLD_PENDING_DAYS} jours ?\n\nLes demandes récentes (moins de ${OLD_PENDING_DAYS} jours) resteront visibles, et n'importe quel compte retiré pourra toujours être retrouvé via la barre de recherche ou réactivé par e-mail.`
      )
    )
      return;

    setCleaningOldPending(true);
    try {
      const idsToClean = oldPendingUsers.map((u) => u.id);
      for (let i = 0; i < idsToClean.length; i += 8) {
        const batch = idsToClean.slice(i, i + 8);
        await Promise.allSettled(batch.map((id) => usersApi.reject(id)));
      }
      const cleanedSet = new Set(idsToClean);
      updateUsersList((prev) => {
        const next = prev.map((u) => (cleanedSet.has(u.id) ? { ...u, status: "rejected" } : u));
        onPendingCountChange?.(next.filter((u) => !isStaffRole(u) && u.status === "pending").length);
        return next;
      });
      notify(`${idsToClean.length} ancienne(s) demande(s) retirée(s) avec succès !`);
    } catch (err) {
      notify(err.message || "Erreur lors du nettoyage.", "error");
    } finally {
      setCleaningOldPending(false);
    }
  };

  // Révoquer immédiatement l'accès (l'étudiant disparaît aussitôt de la liste active)
  const handleRevoke = async (user) => {
    if (
      !window.confirm(
        `Révoquer immédiatement l'accès de "${user.full_name || user.email}" ? L'étudiant perdra l'accès à la plateforme privée.`
      )
    )
      return;
    setActionId(user.id);
    try {
      await usersApi.revoke(user.id);
      updateUsersList((prev) => {
        const next = prev.map((u) =>
          u.id === user.id ? { ...u, status: "revoked", revoked_at: new Date().toISOString() } : u
        );
        onTrialCountChange?.(next.filter((u) => isTrialActive(u)).length);
        return next;
      });
      notify(`Accès révoqué pour ${user.full_name || user.email}.`, "warning");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setActionId(null);
    }
  };

  // Modale mot de passe
  const handleOpenPasswordModal = (user) => {
    const suggestedPass = `Maths${Math.floor(1000 + Math.random() * 9000)}!`;
    setPasswordModal({
      user,
      tab: "code",
      code: user.reset_code || "",
      expiresAt: user.reset_expires_at || null,
      generatingCode: false,
      newPassword: suggestedPass,
      showPassword: true,
      savingPassword: false,
      copied: false,
    });
  };

  const handleClosePasswordModal = () => {
    setPasswordModal((prev) => ({ ...prev, user: null }));
  };

  const handleGenerateResetCode = async () => {
    if (!passwordModal.user) return;
    setPasswordModal((prev) => ({ ...prev, generatingCode: true }));
    try {
      const res = await usersApi.generateResetCode(passwordModal.user.id);
      setPasswordModal((prev) => ({
        ...prev,
        code: res.code,
        expiresAt: res.expires_at,
        generatingCode: false,
        copied: false,
      }));
      notify(`Nouveau code WhatsApp généré (${res.code}) pour ${passwordModal.user.full_name || passwordModal.user.email}.`);
      await fetchUsers(false);
    } catch (err) {
      setPasswordModal((prev) => ({ ...prev, generatingCode: false }));
      notify(err.message, "error");
    }
  };

  const handleCopyCode = async (code, userId = null) => {
    try {
      await navigator.clipboard.writeText(code);
      if (userId) {
        setCopiedUserId(userId);
        setTimeout(() => setCopiedUserId(null), 2000);
      } else {
        setPasswordModal((prev) => ({ ...prev, copied: true }));
        setTimeout(() => setPasswordModal((prev) => ({ ...prev, copied: false })), 2000);
      }
      notify(`Code ${code} copié dans le presse-papiers.`);
    } catch {
      notify(`Code : ${code}`);
    }
  };

  const handleSendResetCodeWhatsApp = (user, code) => {
    const studentName = user.full_name || "Étudiant(e)";
    const resetLink = `https://quiz.anasskhadir.com/login?forgot=1&email=${encodeURIComponent(user.email)}`;
    const text =
      `Bonjour ${studentName},\n\n` +
      `Voici votre code de validation sécurisé pour réinitialiser votre mot de passe sur la plateforme (quiz.anasskhadir.com) :\n\n` +
      `Code à 6 chiffres : ${code}\n` +
      `Email : ${user.email}\n` +
      `Validité : 30 minutes (usage unique)\n\n` +
      `Cliquez ici puis allez sur l'étape "2. J'ai reçu le code" :\n${resetLink}\n\n` +
      `Pr. Anass Khadir`;
    window.open(buildStudentWhatsAppUrl(user.phone, text), "_blank", "noopener,noreferrer");
  };

  const handleAdminSetPassword = async (sendOnWhatsApp = false) => {
    const target = passwordModal.user;
    const pass = passwordModal.newPassword.trim();
    if (!target) return;
    if (pass.length < 6) {
      notify("Le mot de passe doit comporter au moins 6 caractères.", "error");
      return;
    }
    setPasswordModal((prev) => ({ ...prev, savingPassword: true }));
    try {
      await usersApi.setPassword(target.id, pass);
      notify(`Nouveau mot de passe enregistré pour ${target.full_name || target.email} !`);
      if (sendOnWhatsApp) {
        const studentName = target.full_name || "Étudiant(e)";
        const text =
          `Bonjour ${studentName},\n\n` +
          `Votre mot de passe pour la plateforme de Mathématiques (quiz.anasskhadir.com) a été réinitialisé par Pr. Anass Khadir :\n\n` +
          `Email : ${target.email}\n` +
          `Nouveau mot de passe : ${pass}\n` +
          `Connexion : https://quiz.anasskhadir.com/login\n\n` +
          `Bonne continuation dans vos révisions !`;
        window.open(buildStudentWhatsAppUrl(target.phone, text), "_blank", "noopener,noreferrer");
      }
      handleClosePasswordModal();
      await fetchUsers(false);
    } catch (err) {
      notify(err.message, "error");
      setPasswordModal((prev) => ({ ...prev, savingPassword: false }));
    }
  };

  // Listes séparées : actifs (validés + essais), demandes en attente (les plus récentes en premier,
  // y compris les redemandes), comptes refusés/révoqués/expirés, et resets MDP actifs.
  const activeUsers = useMemo(() => users.filter((u) => isActiveAccessUser(u)), [users]);
  const trialUsers = useMemo(() => activeUsers.filter((u) => isTrialActive(u)), [activeUsers]);
  const permanentUsers = useMemo(
    () => activeUsers.filter((u) => !isTrialActive(u)),
    [activeUsers]
  );
  const pendingUsers = useMemo(() => {
    return users
      .filter((u) => isPendingRequest(u))
      .sort((a, b) => getRequestTimestamp(b) - getRequestTimestamp(a));
  }, [users]);

  const archivedUsers = useMemo(() => {
    return users
      .filter((u) => !isStaffRole(u) && !isPendingRequest(u) && !isActiveAccessUser(u))
      .sort((a, b) => getRequestTimestamp(b) - getRequestTimestamp(a));
  }, [users]);

  const oldPendingUsers = useMemo(() => {
    const cutoff = Date.now() - OLD_PENDING_DAYS * 24 * 60 * 60 * 1000;
    return pendingUsers.filter((u) => {
      const ts = getRequestTimestamp(u);
      return ts > 0 && ts < cutoff;
    });
  }, [pendingUsers]);

  const resetUsers = useMemo(
    () => users.filter((u) => !isStaffRole(u) && Boolean(u.reset_code)),
    [users]
  );

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    // Si le professeur tape une recherche, chercher dans TOUS les comptes inscrits (actifs, en attente, révoqués, refusés)
    // afin qu'aucun étudiant existant ne puisse jamais être introuvable.
    if (q.length >= 2) {
      return users.filter(
        (u) =>
          String(u.full_name || "").toLowerCase().includes(q) ||
          String(u.email || "").toLowerCase().includes(q) ||
          String(u.phone || "").toLowerCase().includes(q)
      );
    }

    const baseList =
      filter === "pending"
        ? pendingUsers
        : filter === "trial"
        ? trialUsers
        : filter === "approved"
        ? permanentUsers
        : filter === "archived"
        ? archivedUsers
        : filter === "reset"
        ? resetUsers
        : activeUsers;

    if (!q) return baseList;
    return baseList.filter(
      (u) =>
        String(u.full_name || "").toLowerCase().includes(q) ||
        String(u.email || "").toLowerCase().includes(q) ||
        String(u.phone || "").toLowerCase().includes(q)
    );
  }, [users, activeUsers, permanentUsers, trialUsers, pendingUsers, archivedUsers, resetUsers, filter, search]);

  const pendingSearchHits = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q || filter === "pending") return 0;
    return pendingUsers.filter(
      (u) =>
        String(u.full_name || "").toLowerCase().includes(q) ||
        String(u.email || "").toLowerCase().includes(q) ||
        String(u.phone || "").toLowerCase().includes(q)
    ).length;
  }, [search, filter, pendingUsers]);

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    try {
      return new Date(dateStr).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const previewTrialEndDate = useMemo(() => {
    const days = Math.max(1, Math.min(365, parseInt(trialModal.days, 10) || 7));
    return formatDate(new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString());
  }, [trialModal.days]);

  return (
    <div className="user-access-manager">
      {feedback && (
        <div
          className={`management-notice ${feedback.type === "error" ? "error" : feedback.type === "warning" ? "warning" : ""}`}
          style={{
            marginBottom: 16,
            background:
              feedback.type === "error"
                ? "var(--danger-light)"
                : feedback.type === "warning"
                ? "var(--warning-light)"
                : "var(--success-light)",
            borderColor:
              feedback.type === "error"
                ? "var(--danger)"
                : feedback.type === "warning"
                ? "var(--warning)"
                : "var(--success)",
            color:
              feedback.type === "error"
                ? "var(--danger)"
                : feedback.type === "warning"
                ? "var(--warning-dark, #b45309)"
                : "var(--success)",
          }}
        >
          {feedback.text}
        </div>
      )}

      {lastNotification && (
        <div
          style={{
            marginBottom: 16,
            padding: "14px 16px",
            borderRadius: 14,
            background: "linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(37, 211, 102, 0.06))",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "var(--text)" }}>
              Notification étudiant ({lastNotification.event === "trial" ? `Essai ${lastNotification.trialDays}j` : "Compte validé"}) — {lastNotification.fullName}
            </div>
            <button
              type="button"
              onClick={() => setLastNotification(null)}
              style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: 2 }}
              aria-label="Fermer"
            >
              <X size={16} />
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", fontSize: "0.8rem" }}>
            <span style={{ fontWeight: 700, color: lastNotification.emailSent ? "#15803d" : "#b45309" }}>
              Email : {lastNotification.emailSent ? "Envoyé automatiquement" : `Non envoyé auto${lastNotification.emailError ? ` (${lastNotification.emailError.slice(0, 60)})` : ""}`}
            </span>
            <span style={{ color: "var(--border)" }}>|</span>
            <span style={{ fontWeight: 700, color: lastNotification.whatsappSent ? "#15803d" : "#b45309" }}>
              WhatsApp : {lastNotification.whatsappSent ? "Envoyé automatiquement" : "À envoyer en 1 clic"}
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {!lastNotification.whatsappSent && (
              <a
                href={lastNotification.whatsappUrl}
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
                  gap: 6,
                }}
              >
                <WhatsAppIcon size={14} /> Envoyer sur WhatsApp
              </a>
            )}
            {!lastNotification.emailSent && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  openGmailDirectly({
                    to: lastNotification.email,
                    subject: lastNotification.emailSubject,
                    body: lastNotification.emailBody,
                  })
                }
                style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700 }}
              >
                <Mail size={14} /> Envoyer par Gmail
              </button>
            )}
          </div>
        </div>
      )}

      {error && (
        <p className="error-msg">
          <AlertTriangle size={15} /> {error}
        </p>
      )}

      {/* Activation Rapide par Email — Accès définitif OU Essai limité avec expiration auto */}
      <form
        onSubmit={handleQuickActivateByEmail}
        style={{
          marginBottom: 18,
          padding: "14px 16px",
          borderRadius: 14,
          background:
            quickMode === "trial"
              ? "linear-gradient(135deg, rgba(245, 158, 11, 0.09) 0%, rgba(217, 119, 6, 0.05) 100%)"
              : "linear-gradient(135deg, rgba(37, 211, 102, 0.08) 0%, rgba(18, 140, 126, 0.06) 100%)",
          border:
            quickMode === "trial"
              ? "1px solid rgba(217, 119, 6, 0.35)"
              : "1px solid rgba(37, 211, 102, 0.35)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background:
                  quickMode === "trial"
                    ? "linear-gradient(135deg, #f59e0b, #d97706)"
                    : "linear-gradient(135deg, #25D366, #128C7E)",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
            >
              {quickMode === "trial" ? <Clock size={18} /> : <WhatsAppIcon size={18} />}
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "0.86rem", color: "var(--text)" }}>
                Activer un étudiant par e-mail (Définitif ou Essai)
              </div>
              <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", lineHeight: 1.35 }}>
                Les comptes non validés ne polluent plus votre liste : collez simplement l&apos;e-mail d&apos;un étudiant pour lui donner accès.
              </div>
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              padding: 3,
              borderRadius: 10,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              gap: 3,
            }}
          >
            <button
              type="button"
              onClick={() => setQuickMode("approved")}
              style={{
                padding: "5px 11px",
                borderRadius: 7,
                border: "none",
                fontSize: "0.76rem",
                fontWeight: 700,
                cursor: "pointer",
                background: quickMode === "approved" ? "var(--success)" : "transparent",
                color: quickMode === "approved" ? "#fff" : "var(--text-muted)",
              }}
            >
              Accès définitif
            </button>
            <button
              type="button"
              onClick={() => setQuickMode("trial")}
              style={{
                padding: "5px 11px",
                borderRadius: 7,
                border: "none",
                fontSize: "0.76rem",
                fontWeight: 700,
                cursor: "pointer",
                background: quickMode === "trial" ? "#d97706" : "transparent",
                color: quickMode === "trial" ? "#fff" : "var(--text-muted)",
              }}
            >
              Essai limité
            </button>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <input
            type="email"
            placeholder="ex: etudiant@gmail.com"
            value={quickEmail}
            onChange={(e) => setQuickEmail(e.target.value)}
            required
            style={{
              flex: "1 1 230px",
              minWidth: 190,
              padding: "9px 12px",
              borderRadius: 10,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text)",
              fontSize: "0.85rem",
            }}
          />

          {quickMode === "trial" && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <label
                htmlFor="quick-trial-days"
                style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", whiteSpace: "nowrap" }}
              >
                Durée :
              </label>
              <input
                id="quick-trial-days"
                type="number"
                min={1}
                max={365}
                value={quickDays}
                onChange={(e) => setQuickDays(e.target.value)}
                style={{
                  width: 68,
                  padding: "8px 8px",
                  borderRadius: 9,
                  border: "1px solid rgba(217, 119, 6, 0.45)",
                  background: "var(--surface)",
                  color: "var(--text)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  textAlign: "center",
                }}
              />
              <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-muted)" }}>
                jour{Number(quickDays) > 1 ? "s" : ""}
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={quickApproving}
            className={`btn btn-sm ${quickMode === "trial" ? "btn-primary" : "btn-success"}`}
            style={{
              padding: "9px 14px",
              fontWeight: 700,
              whiteSpace: "nowrap",
              background: quickMode === "trial" ? "#d97706" : undefined,
              borderColor: quickMode === "trial" ? "#d97706" : undefined,
            }}
          >
            {quickApproving ? (
              <>
                <span className="spinner" style={{ width: 13, height: 13, borderWidth: 2, borderTopColor: "white" }} />
                Activation…
              </>
            ) : quickMode === "trial" ? (
              <>
                <Clock size={14} /> Accorder essai ({Math.max(1, parseInt(quickDays, 10) || 7)}j)
              </>
            ) : (
              <>
                <Check size={14} /> Valider définitivement
              </>
            )}
          </button>
        </div>
      </form>

      {/* Cartes de synthèse : Actifs (Validés + Essai) et onglet séparé Demandes en attente */}
      <div className="user-mgmt-stats" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))" }}>
        <div
          className="user-stat-card"
          style={{
            cursor: "pointer",
            borderColor: filter === "approved" ? "var(--success)" : undefined,
          }}
          onClick={() => setFilter("approved")}
        >
          <div className="user-stat-icon approved">
            <UserCheck size={22} />
          </div>
          <div className="user-stat-info">
            <div className="stat-num">{permanentUsers.length}</div>
            <div className="stat-title">Accès validés (Définitif)</div>
          </div>
        </div>

        <div
          className="user-stat-card"
          style={{
            cursor: "pointer",
            borderColor: filter === "trial" ? "#d97706" : undefined,
          }}
          onClick={() => setFilter("trial")}
        >
          <div className="user-stat-icon pending">
            <Clock size={22} />
          </div>
          <div className="user-stat-info">
            <div className="stat-num">{trialUsers.length}</div>
            <div className="stat-title">Étudiants en essai</div>
          </div>
        </div>

        <div
          className="user-stat-card"
          style={{
            cursor: "pointer",
            borderColor: filter === "pending" ? "var(--primary)" : pendingUsers.length > 0 ? "rgba(59, 130, 246, 0.35)" : undefined,
          }}
          onClick={() => setFilter("pending")}
        >
          <div
            className="user-stat-icon"
            style={{ background: "rgba(37, 99, 235, 0.12)", color: "var(--primary)" }}
          >
            <Inbox size={22} />
          </div>
          <div className="user-stat-info">
            <div className="stat-num">{pendingUsers.length}</div>
            <div className="stat-title">Demandes en attente</div>
          </div>
        </div>

        <div
          className="user-stat-card"
          style={{
            cursor: "pointer",
            borderColor: filter === "all" ? "var(--primary)" : undefined,
          }}
          onClick={() => setFilter("all")}
        >
          <div className="user-stat-icon total">
            <Users size={22} />
          </div>
          <div className="user-stat-info">
            <div className="stat-num">{activeUsers.length}</div>
            <div className="stat-title">Total ayant accès</div>
          </div>
        </div>
      </div>

      {/* Bandeau discret si de nouvelles demandes d'inscription attendent (sans polluer la liste active) */}
      {pendingUsers.length > 0 && filter !== "pending" && (
        <div
          className="pending-banner"
          style={{
            marginBottom: 14,
            background: "rgba(37, 99, 235, 0.07)",
            borderColor: "rgba(37, 99, 235, 0.28)",
          }}
        >
          <div className="pending-banner-text">
            <Inbox size={19} style={{ color: "var(--primary)", flexShrink: 0 }} />
            <div>
              <strong>
                {pendingUsers.length} demande{pendingUsers.length > 1 ? "s" : ""} d&apos;inscription en attente
              </strong>
              <div style={{ fontSize: "0.81rem", color: "var(--text-muted)", marginTop: 2 }}>
                Dernière demande : <strong>{pendingUsers[0]?.full_name || pendingUsers[0]?.email}</strong> ({pendingUsers[0]?.email}) — séparées de votre liste d&apos;étudiants actifs.
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setFilter("pending")}
          >
            Voir les demandes ({pendingUsers.length}) →
          </button>
        </div>
      )}

      {/* Bannière dédiée lorsque la rubrique « Demandes en attente » est ouverte (avec nettoyage 1 clic des anciennes) */}
      {filter === "pending" && (
        <div
          className="pending-banner"
          style={{
            marginBottom: 14,
            background: "rgba(37, 99, 235, 0.07)",
            borderColor: "rgba(37, 99, 235, 0.3)",
          }}
        >
          <div className="pending-banner-text">
            <Inbox size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
            <div>
              <strong>Demandes d&apos;accès en attente (les plus récentes en haut)</strong>
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 2 }}>
                Approuvez en 1 clic (accès définitif ou essai limité) ou cliquez sur « Ignorer » pour retirer définitivement une demande non souhaitée.
              </div>
            </div>
          </div>
          {oldPendingUsers.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCleanOldPending}
              disabled={cleaningOldPending}
              style={{
                color: "var(--danger)",
                borderColor: "rgba(239, 68, 68, 0.35)",
                whiteSpace: "nowrap",
                fontWeight: 700,
              }}
            >
              <Trash size={13} />{" "}
              {cleaningOldPending
                ? "Nettoyage…"
                : `Nettoyer anciennes (> ${OLD_PENDING_DAYS}j : ${oldPendingUsers.length})`}
            </button>
          )}
        </div>
      )}

      {/* Bannière dédiée lorsque la rubrique « Étudiants en essai » est sélectionnée */}
      {filter === "trial" && (
        <div
          className="pending-banner"
          style={{
            marginBottom: 14,
            background: "rgba(245, 158, 11, 0.08)",
            borderColor: "rgba(217, 119, 6, 0.35)",
          }}
        >
          <div className="pending-banner-text">
            <Clock size={20} style={{ color: "#d97706", flexShrink: 0 }} />
            <div>
              <strong>Rubrique Étudiants en essai — Révocation 100 % automatique</strong>
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 2 }}>
                Dès que le délai d&apos;essai d&apos;un étudiant arrive à expiration, son accès est automatiquement révoqué sans aucune action manuelle de votre part. S&apos;il règle son inscription, cliquez sur « Valider définitivement ».
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bannière demandes de réinitialisation MDP (uniquement pour comptes actifs) */}
      {resetUsers.length > 0 && filter !== "reset" && (
        <div
          className="pending-banner"
          style={{
            marginBottom: 12,
            background: "rgba(124, 58, 237, 0.08)",
            borderColor: "rgba(124, 58, 237, 0.35)",
          }}
        >
          <div className="pending-banner-text">
            <KeyRound size={20} style={{ color: "#7c3aed" }} />
            <div>
              <strong>
                {resetUsers.length} demande{resetUsers.length > 1 ? "s" : ""} de réinitialisation de mot de passe active{resetUsers.length > 1 ? "s" : ""}
              </strong>
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 2 }}>
                Un code à 6 chiffres attend d&apos;être transmis par WhatsApp à l&apos;étudiant.
              </div>
            </div>
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setFilter("reset")}
            style={{ background: "#7c3aed", borderColor: "#7c3aed" }}
          >
            Voir les codes ({resetUsers.length}) →
          </button>
        </div>
      )}

      {/* Barre de recherche + Onglets de filtrage (uniquement comptes actifs) */}
      <div className="user-search-bar">
        <input
          type="text"
          className="user-search-input"
          placeholder="Rechercher un étudiant ayant accès par nom, email ou téléphone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="user-filter-pills">
          <button
            className={`user-filter-pill ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            Tous actifs <span className="pill-count">{activeUsers.length}</span>
          </button>
          <button
            className={`user-filter-pill ${filter === "approved" ? "active" : ""}`}
            onClick={() => setFilter("approved")}
          >
            Validés <span className="pill-count">{permanentUsers.length}</span>
          </button>
          <button
            className={`user-filter-pill ${filter === "trial" ? "active" : ""}`}
            onClick={() => setFilter("trial")}
            style={
              filter === "trial"
                ? { background: "#d97706", borderColor: "#d97706", color: "#fff" }
                : { borderColor: "rgba(217,119,6,0.4)", color: "#b45309" }
            }
          >
            En essai <span className="pill-count">{trialUsers.length}</span>
          </button>
          <button
            className={`user-filter-pill ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
            style={
              filter === "pending"
                ? { background: "var(--primary)", borderColor: "var(--primary)", color: "#fff" }
                : pendingUsers.length > 0
                ? { borderColor: "rgba(37, 99, 235, 0.45)", color: "var(--primary)" }
                : undefined
            }
          >
            Demandes <span className="pill-count">{pendingUsers.length}</span>
          </button>
          {archivedUsers.length > 0 && (
            <button
              className={`user-filter-pill ${filter === "archived" ? "active" : ""}`}
              onClick={() => setFilter("archived")}
              style={
                filter === "archived"
                  ? { background: "var(--danger)", borderColor: "var(--danger)", color: "#fff" }
                  : { borderColor: "rgba(239, 68, 68, 0.35)", color: "var(--danger)" }
              }
            >
              Refusés / Révoqués <span className="pill-count">{archivedUsers.length}</span>
            </button>
          )}
          {resetUsers.length > 0 && (
            <button
              className={`user-filter-pill ${filter === "reset" ? "active" : ""}`}
              onClick={() => setFilter("reset")}
              style={
                filter === "reset"
                  ? { background: "#7c3aed", borderColor: "#7c3aed", color: "#fff" }
                  : { borderColor: "rgba(124,58,237,0.4)", color: "#7c3aed" }
              }
            >
              Mots de passe <span className="pill-count">{resetUsers.length}</span>
            </button>
          )}
        </div>

        <button
          className="btn btn-secondary btn-sm"
          onClick={() => fetchUsers(true)}
          title="Actualiser la liste et purger les essais expirés"
          disabled={loading || refreshing}
          style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
        >
          <RefreshCw size={14} className={refreshing ? "spin-animate" : ""} />
          <span>Sync</span>
        </button>
      </div>

      {/* Liste des étudiants ayant accès */}
      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
          <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="empty-state" style={{ padding: "48px 16px" }}>
          <Inbox size={38} className="empty-state-icon" style={{ color: "var(--text-faint)" }} />
          <h3>
            {filter === "trial"
              ? "Aucun étudiant en période d'essai"
              : filter === "pending"
              ? "Aucune demande en attente"
              : filter === "archived"
              ? "Aucun compte refusé ou révoqué"
              : "Aucun étudiant trouvé"}
          </h3>
          <p>
            {search
              ? "Aucun résultat dans cet onglet."
              : filter === "trial"
              ? "Vous pouvez transférer un étudiant déjà validé via « Passer en essai » ou accorder un essai par e-mail ci-dessus."
              : filter === "pending"
              ? "Toutes les demandes d'inscription ont été traitées."
              : filter === "archived"
              ? "Aucun compte refusé, révoqué ou expiré pour le moment."
              : "Aucun étudiant disposant actuellement d'un accès dans cette catégorie."}
          </p>
          {pendingSearchHits > 0 && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ marginTop: 12 }}
              onClick={() => setFilter("pending")}
            >
              Voir {pendingSearchHits} résultat{pendingSearchHits > 1 ? "s" : ""} dans « Demandes en attente » →
            </button>
          )}
        </div>
      ) : (
        <div className="user-cards-grid">
          {filteredUsers.map((u) => {
            const isTeacher = isStaffRole(u);
            const isPending = !isTeacher && u.status === "pending";
            const isTrial = isTrialActive(u);
            const isArchived = !isTeacher && !isPending && !isActiveAccessUser(u);
            const countdown = isTrial ? formatTrialCountdown(u.trial_expires_at) : null;
            const isBusy = actionId === u.id;
            const fullNameStr = typeof u.full_name === "string" ? u.full_name.trim() : "";
            const emailStr = typeof u.email === "string" ? u.email : "";
            const initials = fullNameStr
              ? fullNameStr
                  .split(/\s+/)
                  .filter(Boolean)
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)
              : emailStr?.[0]?.toUpperCase() || "?";

            return (
              <div
                key={u.id}
                className={`user-item-card ${isTrial || isPending ? "pending-highlight" : ""}`}
                style={
                  isPending
                    ? { borderColor: "rgba(37, 99, 235, 0.35)" }
                    : isTrial
                    ? { borderColor: countdown?.urgent ? "rgba(239, 68, 68, 0.4)" : "rgba(217, 119, 6, 0.35)" }
                    : undefined
                }
              >
                <div className="user-item-meta">
                  <div
                    className="user-avatar-lg"
                    style={{
                      background: isTeacher
                        ? "linear-gradient(135deg, var(--primary), #7c3aed)"
                        : isPending
                        ? "rgba(37, 99, 235, 0.14)"
                        : isArchived
                        ? "var(--danger-light)"
                        : isTrial
                        ? "var(--warning-light)"
                        : "var(--success-light)",
                      color: isTeacher
                        ? "white"
                        : isPending
                        ? "var(--primary)"
                        : isArchived
                        ? "var(--danger)"
                        : isTrial
                        ? "#b45309"
                        : "var(--success)",
                    }}
                  >
                    {initials}
                  </div>

                  <div className="user-item-details">
                    <div className="user-item-name">
                      <span>{u.full_name || "Étudiant"}</span>

                      {isTeacher && (
                        <span className="badge" style={{ background: "var(--primary)", color: "white", fontSize: "0.68rem" }}>
                          Professeur / Admin
                        </span>
                      )}

                      {isPending && (
                        <span
                          className="badge"
                          style={{
                            background: "rgba(37, 99, 235, 0.14)",
                            color: "var(--primary)",
                            border: "1px solid rgba(37, 99, 235, 0.3)",
                            fontSize: "0.68rem",
                            fontWeight: 700,
                          }}
                        >
                          Demande d&apos;accès
                        </span>
                      )}

                      {isArchived && (
                        <span className="badge badge-danger" style={{ fontSize: "0.68rem" }}>
                          {u.status === "rejected" ? "Demande ignorée" : "Accès révoqué / expiré"}
                        </span>
                      )}

                      {!isTeacher && !isTrial && !isPending && !isArchived && (
                        <span className="badge badge-success" style={{ fontSize: "0.68rem" }}>
                          Accès validé
                        </span>
                      )}

                      {isTrial && (
                        <>
                          <span
                            className="badge"
                            style={{
                              background: countdown?.urgent ? "rgba(239, 68, 68, 0.14)" : "rgba(245, 158, 11, 0.18)",
                              color: countdown?.urgent ? "var(--danger)" : "#b45309",
                              border: `1px solid ${countdown?.urgent ? "rgba(239, 68, 68, 0.35)" : "rgba(217, 119, 6, 0.38)"}`,
                              fontSize: "0.68rem",
                              fontWeight: 800,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <Clock size={11} /> Essai · {countdown?.label || `${u.trial_days || "?"}j`}
                          </span>
                        </>
                      )}

                      {u.reset_code && !isTeacher && (
                        <span
                          className="badge"
                          style={{
                            background: "rgba(124, 58, 237, 0.14)",
                            color: "#7c3aed",
                            border: "1px solid rgba(124, 58, 237, 0.35)",
                            fontSize: "0.68rem",
                            fontFamily: "'JetBrains Mono', monospace",
                            fontWeight: 800,
                          }}
                        >
                          Reset MDP demandé
                        </span>
                      )}
                    </div>

                    <div className="user-item-email" style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span>{u.email}</span>
                      {u.phone && (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 3,
                            fontSize: "0.75rem",
                            color: "var(--text-muted)",
                            fontFamily: "'JetBrains Mono', monospace",
                          }}
                        >
                          <Phone size={11} /> {u.phone}
                        </span>
                      )}
                      {!isTeacher && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDirectGmail(u, "adhesion");
                          }}
                          title={`Ouvrir Gmail pour ${u.email}`}
                          style={{
                            background: "rgba(234, 67, 53, 0.08)",
                            color: "#ea4335",
                            border: "1px solid rgba(234, 67, 53, 0.25)",
                            borderRadius: "4px",
                            padding: "2px 7px",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            fontFamily: "inherit",
                          }}
                        >
                          <Mail size={11} /> Gmail
                        </button>
                      )}
                    </div>

                    <div className="user-item-date" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                      <span>Inscrit le {formatDate(u.created_at)}</span>
                      {isPending && u.updated_at && u.created_at && new Date(u.updated_at).getTime() - new Date(u.created_at).getTime() > 60_000 && (
                        <span style={{ color: "var(--primary)", fontWeight: 700 }}>
                          • Nouvelle demande le {formatDate(u.updated_at)}
                        </span>
                      )}
                      {!isTrial && u.approved_at && (
                        <span style={{ color: "var(--success)" }}>• Validé le {formatDate(u.approved_at)}</span>
                      )}
                      {isTrial && u.trial_expires_at && (
                        <span style={{ color: countdown?.urgent ? "var(--danger)" : "#b45309", fontWeight: 700 }}>
                          • Révocation auto le {formatDate(u.trial_expires_at)}
                        </span>
                      )}
                    </div>

                    {/* Encadré Code de réinitialisation WhatsApp actif */}
                    {u.reset_code && !isTeacher && (
                      <div
                        style={{
                          marginTop: 8,
                          padding: "8px 12px",
                          borderRadius: 10,
                          background: "rgba(124, 58, 237, 0.08)",
                          border: "1px solid rgba(124, 58, 237, 0.3)",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          flexWrap: "wrap",
                        }}
                      >
                        <KeyRound size={14} style={{ color: "#7c3aed", flexShrink: 0 }} />
                        <span style={{ fontSize: "0.78rem", color: "var(--text)" }}>
                          Code WhatsApp :{" "}
                          <strong
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "0.92rem",
                              letterSpacing: "0.14em",
                              color: "#7c3aed",
                            }}
                          >
                            {u.reset_code}
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(u.reset_code, u.id)}
                          style={{
                            padding: "3px 8px",
                            borderRadius: 6,
                            border: "1px solid rgba(124, 58, 237, 0.35)",
                            background: "var(--surface)",
                            color: "var(--text)",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          {copiedUserId === u.id ? <Check size={11} /> : <Copy size={11} />}
                          {copiedUserId === u.id ? "Copié" : "Copier"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSendResetCodeWhatsApp(u, u.reset_code)}
                          style={{
                            padding: "4px 10px",
                            borderRadius: 6,
                            border: "none",
                            background: "linear-gradient(135deg, #25D366, #128C7E)",
                            color: "#fff",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                          }}
                        >
                          <WhatsAppIcon size={12} /> Envoyer code sur WhatsApp
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="user-item-actions">
                  {isBusy ? (
                    <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
                  ) : isTeacher ? (
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600 }}>
                      Compte principal
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleOpenPasswordModal(u)}
                        title="Générer un code WhatsApp ou réinitialiser le mot de passe"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          borderColor: u.reset_code ? "#7c3aed" : undefined,
                          color: u.reset_code ? "#7c3aed" : undefined,
                        }}
                      >
                        <KeyRound size={13} /> Mot de passe
                      </button>

                      {isPending || isArchived ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => handlePromotePermanent(u)}
                            title="Valider définitivement l'accès de cet étudiant"
                          >
                            <UserCheck size={14} /> Approuver
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleOpenTrialModal(u)}
                            title="Donner une période d'essai automatique (N jours)"
                            style={{
                              borderColor: "rgba(217, 119, 6, 0.45)",
                              color: "#b45309",
                              background: "rgba(245, 158, 11, 0.08)",
                              fontWeight: 700,
                            }}
                          >
                            <Clock size={13} /> Essai
                          </button>
                          {isPending && (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => handleRejectPending(u)}
                              title="Retirer cette demande de la liste"
                              style={{ color: "var(--danger)", borderColor: "rgba(239, 68, 68, 0.3)" }}
                            >
                              <UserX size={13} /> Ignorer
                            </button>
                          )}
                        </>
                      ) : isTrial ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => handlePromotePermanent(u)}
                            title="L'étudiant a payé : valider son accès définitivement"
                          >
                            <ShieldCheck size={14} /> Valider définitivement
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleOpenTrialModal(u)}
                            title="Modifier ou prolonger la durée d'essai"
                            style={{ borderColor: "rgba(217,119,6,0.45)", color: "#b45309" }}
                          >
                            <Clock size={13} /> Durée essai
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleOpenEmailModal(u, "adhesion")}
                            title="Envoyer un email via Gmail"
                            style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
                          >
                            <Mail size={13} /> Email
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleRevoke(u)}
                            title="Révoquer immédiatement l'accès"
                          >
                            <UserMinus size={14} /> Révoquer
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleOpenTrialModal(u)}
                            title="Transférer cet étudiant vers la rubrique Étudiants en essai avec expiration automatique"
                            style={{
                              borderColor: "rgba(217, 119, 6, 0.45)",
                              color: "#b45309",
                              background: "rgba(245, 158, 11, 0.08)",
                              fontWeight: 700,
                            }}
                          >
                            <Clock size={13} /> Passer en essai
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleOpenEmailModal(u, "adhesion")}
                            title="Envoyer un email via Gmail"
                            style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
                          >
                            <Mail size={13} /> Email
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleRevoke(u)}
                            title="Révoquer immédiatement l'accès"
                          >
                            <UserMinus size={14} /> Révoquer
                          </button>
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modale Transfert / Durée d'essai à expiration automatique */}
      {trialModal.user && (
        <div
          className="modal-backdrop"
          onMouseDown={handleCloseTrialModal}
          style={{ zIndex: 1200, padding: "16px 12px", overflowY: "auto" }}
        >
          <form
            onSubmit={handleConfirmTrial}
            onMouseDown={(e) => e.stopPropagation()}
            style={{
              maxWidth: 460,
              width: "min(94vw, 460px)",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 18,
              boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
              overflow: "hidden",
              margin: "auto",
            }}
          >
            <div
              style={{
                padding: "18px 20px",
                background: "linear-gradient(135deg, #d97706 0%, #f59e0b 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.22)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Clock size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.02rem", fontWeight: 800, color: "white" }}>
                    Période d&apos;essai automatique
                  </h3>
                  <div style={{ fontSize: "0.78rem", opacity: 0.92 }}>
                    {trialModal.user.full_name || "Étudiant"} · {trialModal.user.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseTrialModal}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "none",
                  borderRadius: "50%",
                  width: 30,
                  height: 30,
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                <X size={15} />
              </button>
            </div>

            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
                Choisissez le nombre de jours d&apos;essai accordés à cet étudiant. À l&apos;échéance exacte, son accès sera{" "}
                <strong>révoqué automatiquement</strong> sans aucune intervention manuelle.
              </p>

              {/* Boutons rapides */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {TRIAL_PRESET_DAYS.map((d) => {
                  const active = Number(trialModal.days) === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setTrialModal((prev) => ({ ...prev, days: d }))}
                      style={{
                        padding: "7px 13px",
                        borderRadius: 999,
                        border: active ? "1.5px solid #d97706" : "1px solid var(--border)",
                        background: active ? "rgba(245, 158, 11, 0.16)" : "var(--surface-2)",
                        color: active ? "#b45309" : "var(--text)",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {d} jours
                    </button>
                  );
                })}
              </div>

              {/* Durée personnalisée */}
              <div className="form-group" style={{ margin: 0 }}>
                <label
                  htmlFor="trial-days-input"
                  style={{ fontSize: "0.8rem", fontWeight: 700, display: "block", marginBottom: 6 }}
                >
                  Ou saisir un nombre précis de jours (1 à 365)
                </label>
                <input
                  id="trial-days-input"
                  type="number"
                  min={1}
                  max={365}
                  required
                  value={trialModal.days}
                  onChange={(e) => setTrialModal((prev) => ({ ...prev, days: e.target.value }))}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid var(--border)",
                    background: "var(--surface-2)",
                    color: "var(--text)",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                  }}
                />
              </div>

              {/* Aperçu date d'expiration */}
              <div
                style={{
                  padding: "10px 13px",
                  borderRadius: 10,
                  background: "rgba(245, 158, 11, 0.1)",
                  border: "1px solid rgba(217, 119, 6, 0.3)",
                  fontSize: "0.82rem",
                  color: "var(--text)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Clock size={15} style={{ color: "#d97706", flexShrink: 0 }} />
                <span>
                  Révocation automatique prévue le <strong>{previewTrialEndDate}</strong>
                </span>
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseTrialModal}
                  disabled={trialModal.saving}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={trialModal.saving}
                  style={{
                    background: "#d97706",
                    borderColor: "#d97706",
                    fontWeight: 700,
                  }}
                >
                  {trialModal.saving
                    ? "Enregistrement…"
                    : `Mettre en essai (${Math.max(1, parseInt(trialModal.days, 10) || 7)}j)`}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Modale de Gestion & Réinitialisation Sécurisée du Mot de Passe (WhatsApp) */}
      {passwordModal.user && (
        <div
          className="modal-backdrop"
          onMouseDown={handleClosePasswordModal}
          style={{ zIndex: 1200, padding: "16px 12px", overflowY: "auto" }}
        >
          <div
            onMouseDown={(e) => e.stopPropagation()}
            style={{
              maxWidth: 480,
              width: "min(94vw, 480px)",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 18,
              boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
              overflow: "hidden",
              margin: "auto",
            }}
          >
            <div
              style={{
                padding: "18px 20px",
                background: "linear-gradient(135deg, #4361ee 0%, #7c3aed 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.2)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <KeyRound size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.02rem", fontWeight: 800, color: "white" }}>
                    Réinitialisation Mot de passe
                  </h3>
                  <div style={{ fontSize: "0.78rem", opacity: 0.9 }}>
                    {passwordModal.user.full_name || "Étudiant"} · {passwordModal.user.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClosePasswordModal}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "none",
                  borderRadius: "50%",
                  width: 30,
                  height: 30,
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                <X size={15} />
              </button>
            </div>

            <div style={{ padding: 20 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 6,
                  padding: 4,
                  background: "var(--surface-2)",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  marginBottom: 16,
                }}
              >
                <button
                  type="button"
                  onClick={() => setPasswordModal((p) => ({ ...p, tab: "code" }))}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: "none",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    background: passwordModal.tab === "code" ? "var(--primary)" : "transparent",
                    color: passwordModal.tab === "code" ? "white" : "var(--text-muted)",
                  }}
                >
                  Code WhatsApp (6 chiffres)
                </button>
                <button
                  type="button"
                  onClick={() => setPasswordModal((p) => ({ ...p, tab: "direct" }))}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: "none",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    background: passwordModal.tab === "direct" ? "var(--primary)" : "transparent",
                    color: passwordModal.tab === "direct" ? "white" : "var(--text-muted)",
                  }}
                >
                  Nouveau MDP direct
                </button>
              </div>

              {passwordModal.tab === "code" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <p style={{ margin: 0, fontSize: "0.83rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                    Générez un <strong>code à usage unique (30 min)</strong> et envoyez-le sur WhatsApp à l&apos;étudiant. Il choisira lui-même son nouveau mot de passe en toute sécurité.
                  </p>

                  {passwordModal.code ? (
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        background: "var(--surface-2)",
                        border: "1px dashed rgba(124, 58, 237, 0.5)",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                        Code de validation actif
                      </div>
                      <div
                        style={{
                          fontSize: "2rem",
                          fontWeight: 900,
                          fontFamily: "'JetBrains Mono', monospace",
                          letterSpacing: "0.28em",
                          color: "#7c3aed",
                          margin: "8px 0",
                        }}
                      >
                        {passwordModal.code}
                      </div>
                      {passwordModal.expiresAt && (
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                          Expire le {formatDate(passwordModal.expiresAt)}
                        </div>
                      )}

                      <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleCopyCode(passwordModal.code)}
                          style={{ flex: 1, justifyContent: "center", gap: 6 }}
                        >
                          {passwordModal.copied ? <Check size={14} /> : <Copy size={14} />}
                          {passwordModal.copied ? "Copié !" : "Copier le code"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSendResetCodeWhatsApp(passwordModal.user, passwordModal.code)}
                          style={{
                            flex: 1.4,
                            padding: "8px 14px",
                            borderRadius: 8,
                            border: "none",
                            background: "linear-gradient(135deg, #25D366, #128C7E)",
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: "0.82rem",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 6,
                          }}
                        >
                          <WhatsAppIcon size={15} /> Envoyer sur WhatsApp
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        textAlign: "center",
                        fontSize: "0.84rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      Aucun code actif actuellement pour cet étudiant.
                    </div>
                  )}

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleGenerateResetCode}
                    disabled={passwordModal.generatingCode}
                    style={{ width: "100%", justifyContent: "center", fontWeight: 700 }}
                  >
                    {passwordModal.generatingCode ? (
                      <>
                        <span className="spinner" style={{ width: 15, height: 15, borderWidth: 2, borderTopColor: "white" }} />
                        Génération…
                      </>
                    ) : (
                      <>
                        <RefreshCw size={15} /> {passwordModal.code ? "Générer un nouveau code" : "Générer un code à 6 chiffres"}
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <p style={{ margin: 0, fontSize: "0.83rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                    Définissez directement un mot de passe temporaire (min. 6 caractères) dans Supabase Auth et envoyez-le à l&apos;étudiant sur WhatsApp.
                  </p>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label style={{ fontSize: "0.8rem", fontWeight: 700, display: "block", marginBottom: 6 }}>
                      Nouveau mot de passe
                    </label>
                    <div style={{ position: "relative" }}>
                      <input
                        type={passwordModal.showPassword ? "text" : "password"}
                        value={passwordModal.newPassword}
                        onChange={(e) => setPasswordModal((p) => ({ ...p, newPassword: e.target.value }))}
                        minLength={6}
                        style={{
                          width: "100%",
                          padding: "10px 40px 10px 12px",
                          borderRadius: 10,
                          border: "1px solid var(--border)",
                          background: "var(--surface-2)",
                          color: "var(--text)",
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.95rem",
                          fontWeight: 700,
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setPasswordModal((p) => ({ ...p, showPassword: !p.showPassword }))}
                        style={{
                          position: "absolute",
                          right: 10,
                          top: "50%",
                          transform: "translateY(-50%)",
                          background: "transparent",
                          border: "none",
                          color: "var(--text-muted)",
                          cursor: "pointer",
                        }}
                      >
                        {passwordModal.showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <button
                      type="button"
                      disabled={passwordModal.savingPassword}
                      onClick={() => handleAdminSetPassword(true)}
                      style={{
                        width: "100%",
                        padding: "11px 16px",
                        borderRadius: 10,
                        border: "none",
                        background: "linear-gradient(135deg, #25D366, #128C7E)",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: "0.88rem",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <WhatsAppIcon size={17} />
                      {passwordModal.savingPassword ? "Enregistrement…" : "Enregistrer & Envoyer sur WhatsApp"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled={passwordModal.savingPassword}
                      onClick={() => handleAdminSetPassword(false)}
                      style={{ width: "100%", justifyContent: "center", fontWeight: 700 }}
                    >
                      Enregistrer sans ouvrir WhatsApp
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modale d'envoi d'email Gmail pour l'administrateur */}
      <AdminEmailModal
        isOpen={Boolean(emailModalUser)}
        onClose={() => setEmailModalUser(null)}
        recipient={emailModalUser}
        initialTemplateId={emailTemplateId}
      />
    </div>
  );
}
