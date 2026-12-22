import { createContext, useContext, useEffect, useState, useMemo } from "react";
import { authApi } from "../api.js";
import { supabase } from "../lib/supabase.js";

const CACHE_KEY = "ak_cached_user";

function getCachedUser() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || (!parsed.id && !parsed.email)) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return {
      ...parsed,
      name: typeof parsed.name === "string" ? parsed.name : (typeof parsed.email === "string" ? parsed.email.split("@")[0] : "Étudiant"),
      email: typeof parsed.email === "string" ? parsed.email : "",
    };
  } catch {
    try { localStorage.removeItem(CACHE_KEY); } catch {}
    return null;
  }
}

function setCachedUser(userData) {
  try {
    if (userData) {
      localStorage.setItem(CACHE_KEY, JSON.stringify(userData));
    } else {
      localStorage.removeItem(CACHE_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

function getOrCreateDeviceId() {
  try {
    let dId = localStorage.getItem("ak_device_id");
    if (!dId) {
      dId = "d_" + Math.random().toString(36).substring(2, 11) + "_" + Date.now();
      localStorage.setItem("ak_device_id", dId);
    }
    return dId;
  } catch {
    return "d_anon_" + Date.now();
  }
}

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Synchronous optimistic restoration from localStorage cache (0ms instant render)
  const [user, setUser] = useState(() => getCachedUser());
  const [loading, setLoading] = useState(() => !getCachedUser());

  // Initialize session and listen for auth state changes
  useEffect(() => {
    let isMounted = true;

    // Safety timeout: Ensure loading spinner is never stuck beyond 3.5s on cold starts
    const safetyTimer = setTimeout(() => {
      if (isMounted) setLoading(false);
    }, 3500);

    // Initial background session validation (Stale-While-Revalidate)
    authApi.me()
      .then((data) => {
        if (isMounted) {
          setUser(data.user);
          setCachedUser(data.user);
        }
      })
      .catch(() => {
        // Session is expired/invalid
        if (isMounted) {
          setUser(null);
          setCachedUser(null);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    // Supabase subscription for login/logout/session expiry
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT") {
        if (isMounted) {
          setUser(null);
          setCachedUser(null);
          setLoading(false);
        }
      } else if (event === "SIGNED_IN") {
        if (session?.user) {
          try {
            const data = await authApi.fetchProfileForUser(session.user);
            if (isMounted) {
              setUser(data.user);
              setCachedUser(data.user);
            }
          } catch {
            // Keep existing optimistic state if profile query is delayed
          } finally {
            if (isMounted) setLoading(false);
          }
        }
      } else if (event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        if (session?.user) {
          authApi.fetchProfileForUser(session.user)
            .then((data) => {
              if (isMounted) {
                setUser(data.user);
                setCachedUser(data.user);
              }
            })
            .catch(() => {});
        }
      }
    });

    return () => {
      isMounted = false;
      clearTimeout(safetyTimer);
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  // Real-time synchronization of user status changes from database (e.g. administrator revoking/approving access)
  useEffect(() => {
    if (!user?.id) return;

    // One persistent ID per browser/device (multiple tabs on the same PC share it freely;
    // a different device — e.g. another student's PC or switching PC ↔ phone — claims the active session).
    const currentDeviceId = getOrCreateDeviceId();

    const channel = supabase
      .channel(`profile-status-${user.id}`, {
        config: { broadcast: { self: false } },
      })
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "profiles",
          filter: `id=eq.${user.id}`,
        },
        (payload) => {
          if (payload.new) {
            setUser((prev) => {
              if (!prev) return prev;
              const trialExpiresAt = payload.new.trial_expires_at || null;
              const isStaffNext = (payload.new.role || prev.role) === "teacher" || (payload.new.role || prev.role) === "admin";
              const expired = !isStaffNext && Boolean(trialExpiresAt) && new Date(trialExpiresAt).getTime() <= Date.now();
              const nextStatus = expired && (payload.new.status || prev.status) === "approved"
                ? "revoked"
                : (payload.new.status || prev.status);
              const updated = {
                ...prev,
                name: payload.new.full_name || prev.name,
                email: payload.new.email || prev.email,
                phone: payload.new.phone ?? prev.phone ?? "",
                role: payload.new.role || prev.role,
                status: nextStatus,
                approved_at: payload.new.approved_at,
                revoked_at: payload.new.revoked_at || (expired ? trialExpiresAt : null),
                trial_started_at: payload.new.trial_started_at || null,
                trial_expires_at: trialExpiresAt,
                trial_days: payload.new.trial_days || null,
                is_trial: !isStaffNext && nextStatus === "approved" && Boolean(trialExpiresAt) && !expired,
              };
              setCachedUser(updated);
              return updated;
            });
          }
        }
      )
      .on("broadcast", { event: "session_claim" }, (payload) => {
        // Enforce single active device at a time for students (exempt teachers/admins).
        // Multiple tabs on the SAME device share `ak_device_id` and never kick each other out.
        const isUserStaff = user.role === "teacher" || user.role === "admin";
        if (isUserStaff) return;

        const incomingDeviceId = payload.payload?.deviceId || payload.payload?.sessionId;
        if (incomingDeviceId && incomingDeviceId !== currentDeviceId) {
          alert(
            "⚠️ Session ouverte sur un autre appareil\n\nVotre compte vient d'être connecté sur un autre appareil. Vous pouvez utiliser librement votre PC ou votre téléphone, mais un seul appareil actif à la fois est autorisé."
          );
          setUser(null);
          setCachedUser(null);
          setLoading(false);
          // Sign out ONLY this older device so the newly opened device stays signed in!
          authApi.logout("local").catch(() => {});
        }
      })
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          // Claim active session for this device across all devices
          channel.send({
            type: "broadcast",
            event: "session_claim",
            payload: { deviceId: currentDeviceId, sessionId: currentDeviceId },
          });
        }
      });

    // Revalidate whenever the user returns to the tab/window
    const handleRevalidate = () => {
      if (document.visibilityState === "visible" && user?.id) {
        authApi.me().then((data) => {
          if (data?.user) {
            setUser(data.user);
            setCachedUser(data.user);
          }
        }).catch(() => {});
      }
    };

    window.addEventListener("focus", handleRevalidate);
    document.addEventListener("visibilitychange", handleRevalidate);

    return () => {
      supabase.removeChannel(channel);
      window.removeEventListener("focus", handleRevalidate);
      document.removeEventListener("visibilitychange", handleRevalidate);
    };
  }, [user?.id]);

  const refreshUser = async () => {
    try {
      const data = await authApi.me();
      setUser(data.user);
      setCachedUser(data.user);
      return data.user;
    } catch {
      setUser(null);
      setCachedUser(null);
      return null;
    }
  };

  const login = async (email, password) => {
    const data = await authApi.login(email, password);
    setUser(data.user);
    setCachedUser(data.user);
    setLoading(false);
    return data.user;
  };

  const register = async (name, email, password, phone = "") => {
    const data = await authApi.register(name, email, password, phone);
    setUser(data.user);
    setCachedUser(data.user);
    setLoading(false);
    return data.user;
  };

  const logout = async () => {
    setUser(null);
    setCachedUser(null);
    setLoading(false);
    await authApi.logout();
  };

  const reapplyAccess = async () => {
    try {
      await authApi.reapplyAccess();
      return await refreshUser();
    } catch (err) {
      console.error("Reapply access error:", err);
      throw err;
    }
  };

  const isStaff = useMemo(() => user?.role === "teacher" || user?.role === "admin", [user]);
  const isTeacher = isStaff;
  const isAdmin = isStaff;
  const isTrialExpired = useMemo(() => {
    if (isStaff || !user?.trial_expires_at) return false;
    return new Date(user.trial_expires_at).getTime() <= Date.now();
  }, [isStaff, user]);
  const isTrial = useMemo(
    () => !isStaff && user?.status === "approved" && Boolean(user?.trial_expires_at) && !isTrialExpired,
    [isStaff, user, isTrialExpired]
  );
  const isApproved = useMemo(
    () => isStaff || (user?.status === "approved" && !isTrialExpired),
    [isStaff, user, isTrialExpired]
  );
  const isPending = useMemo(() => !isStaff && user?.status === "pending", [isStaff, user]);
  const isRejected = useMemo(() => !isStaff && user?.status === "rejected", [isStaff, user]);
  const isRevoked = useMemo(
    () => !isStaff && (user?.status === "revoked" || (user?.status === "approved" && isTrialExpired)),
    [isStaff, user, isTrialExpired]
  );

  // Automatic live revocation timer if a trial student keeps the tab open past deadline
  useEffect(() => {
    if (isStaff || !user?.id || user?.status !== "approved" || !user?.trial_expires_at) return;
    const msLeft = new Date(user.trial_expires_at).getTime() - Date.now();
    if (msLeft <= 0) {
      supabase.rpc("sync_my_access_status").catch(() => {});
      setUser((prev) => {
        if (!prev) return prev;
        const next = { ...prev, status: "revoked", revoked_at: prev.trial_expires_at, is_trial: false };
        setCachedUser(next);
        return next;
      });
      return;
    }
    const waitMs = Math.min(msLeft + 500, 3_600_000);
    const timer = setTimeout(() => {
      refreshUser();
    }, waitMs);
    return () => clearTimeout(timer);
  }, [isStaff, user?.id, user?.status, user?.trial_expires_at]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isStaff,
        isTeacher,
        isAdmin,
        isTrial,
        isApproved,
        isPending,
        isRejected,
        isRevoked,
        login,
        register,
        logout,
        refreshUser,
        reapplyAccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
