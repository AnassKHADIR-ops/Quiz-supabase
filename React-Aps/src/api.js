import { supabase } from "./lib/supabase.js";
import { triggerTelegramEvent } from "./services/notificationService.js";

function message(error) {
  if (!error) return "Une erreur est survenue. Réessayez.";
  const msg = error.message || error.error_description || String(error);

  if (msg.includes("attente d'approbation") || msg.includes("en attente d'approbation") || msg.includes("Account pending")) {
    return "Votre compte est en attente d'approbation par l'administrateur. Veuillez patienter ou vous connecter avec un compte validé.";
  }
  if (msg.includes("Could not find the function") || error.code === "PGRST202") {
    return "Mise à jour de la base de données requise : veuillez exécuter la migration SQL (20261218000000_trial_access_auto_expiry.sql) dans le SQL Editor de Supabase.";
  }
  if (msg.includes("User already registered") || msg.includes("already exists")) {
    return "Cette adresse e-mail est déjà associée à un compte.";
  }
  if (msg.includes("Invalid login credentials") || msg.includes("invalid_credentials")) {
    return "Adresse e-mail ou mot de passe incorrect.";
  }
  if (msg.includes("Password should be at least")) {
    return "Le mot de passe doit comporter au moins 6 caractères.";
  }
  if (msg.includes("permission denied") || msg.includes("42501")) {
    return "Erreur de permission de la base de données. Veuillez vérifier les privilèges d'accès.";
  }
  return msg;
}

// Wait for initial Supabase session to restore from localStorage
let sessionReadyPromise = null;
export function ensureSessionReady() {
  if (!sessionReadyPromise) {
    sessionReadyPromise = supabase.auth.getSession().catch(() => null);
  }
  return sessionReadyPromise;
}

async function rpc(name, args = {}, maxRetries = 2) {
  // Ensure the local JWT token has been hydrated into Supabase client before executing RPC
  await ensureSessionReady();

  let lastError = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const { data, error } = await supabase.rpc(name, args);
    if (!error) return data;

    lastError = error;
    const errorStr = (error.message || "") + " " + (error.details || "") + " " + (error.hint || "");

    // Check if failure is due to auth race condition during cold page reload
    const isAuthRace =
      errorStr.includes("Administrator access required") ||
      errorStr.includes("permission denied") ||
      errorStr.includes("42501") ||
      errorStr.includes("JWT") ||
      errorStr.includes("token");

    if (attempt < maxRetries && isAuthRace) {
      // Allow a brief backoff for Supabase's auth state or token refresh to settle
      await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
      // Re-hydrate session in memory before next attempt
      await supabase.auth.getSession().catch(() => null);
      continue;
    }

    break;
  }

  throw new Error(message(lastError));
}

// In-flight profile request cache to deduplicate concurrent calls
let inFlightMePromise = null;

// Auth
export const authApi = {
  async register(name, email, password, phone = "") {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanPhone = (phone || "").trim();
    const metadata = { full_name: cleanName };
    if (cleanPhone) metadata.phone = cleanPhone;

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: { data: metadata },
    });
    if (error) throw new Error(message(error));
    // Alerte Telegram immédiate (non bloquante) pour chaque nouvelle inscription
    triggerTelegramEvent("new_signup", {
      studentName: cleanName,
      studentEmail: cleanEmail,
      studentPhone: cleanPhone,
    }).catch(() => {});
    if (!data.session) {
      throw new Error("Votre inscription a été enregistrée. Elle est en attente d'approbation par l'administrateur.");
    }
    return authApi.me();
  },
  async login(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
    if (error) throw new Error(message(error));
    return authApi.fetchProfileForUser(data.user);
  },
  async requestPasswordReset(email, phone = "") {
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanPhone = (phone || "").trim();
    const res = await rpc("request_password_reset", {
      p_email: cleanEmail,
      p_phone: cleanPhone || null,
    });
    // Alerte Telegram immédiate pour la demande de réinitialisation
    triggerTelegramEvent("password_reset", {
      studentEmail: res?.email || cleanEmail,
      studentPhone: cleanPhone,
    }).catch(() => {});
    return res;
  },
  confirmPasswordReset: (email, code, newPassword) =>
    rpc("confirm_password_reset", {
      p_email: (email || "").trim().toLowerCase(),
      p_code: (code || "").trim(),
      p_new_password: newPassword,
    }),
  async fetchProfileForUser(supabaseUser) {
    if (!supabaseUser) throw new Error("Session expirée. Connectez-vous de nouveau.");

    // Query profiles (including phone + trial columns when migrated; safe fallback if not yet migrated)
    let { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, email, phone, role, status, approved_at, revoked_at, trial_started_at, trial_expires_at, trial_days, created_at, updated_at")
      .eq("id", supabaseUser.id)
      .maybeSingle();

    if (profileError && (String(profileError.message || "").includes("trial_") || String(profileError.message || "").includes("phone"))) {
      const fallback = await supabase
        .from("profiles")
        .select("id, full_name, email, role, status, approved_at, revoked_at, created_at, updated_at")
        .eq("id", supabaseUser.id)
        .maybeSingle();
      profile = fallback.data;
    }

    // If profile is missing in the database, automatically self-heal and register request via RPC
    if (!profile) {
      try {
        const healed = await rpc("request_user_access");
        if (healed) profile = healed;
      } catch (err) {
        console.warn("Could not auto-create profile row:", err.message);
      }
    }

    const role = profile?.role || "student";
    let status = profile?.status || "pending";
    let revokedAt = profile?.revoked_at || null;
    const trialExpiresAt = profile?.trial_expires_at || null;
    const isStaffRole = role === "teacher" || role === "admin";

    // Automatic client + DB revocation when a student's trial deadline has expired
    if (
      !isStaffRole &&
      status === "approved" &&
      trialExpiresAt &&
      new Date(trialExpiresAt).getTime() <= Date.now()
    ) {
      status = "revoked";
      revokedAt = revokedAt || trialExpiresAt;
      // Persist automatic revocation in Supabase (non-blocking)
      supabase.rpc("sync_my_access_status").catch(() => {});
    }

    const isTrial =
      !isStaffRole &&
      status === "approved" &&
      Boolean(trialExpiresAt) &&
      new Date(trialExpiresAt).getTime() > Date.now();

    const resolvedUser = {
      id: supabaseUser.id,
      name: profile?.full_name || supabaseUser.user_metadata?.full_name || supabaseUser.email?.split("@")[0] || "Étudiant",
      email: profile?.email || supabaseUser.email,
      phone: profile?.phone || supabaseUser.user_metadata?.phone || "",
      role,
      status,
      approved_at: profile?.approved_at || null,
      revoked_at: revokedAt,
      trial_started_at: profile?.trial_started_at || null,
      trial_expires_at: trialExpiresAt,
      trial_days: profile?.trial_days || null,
      is_trial: isTrial,
      created_at: profile?.created_at || supabaseUser.created_at,
      updated_at: profile?.updated_at || supabaseUser.updated_at,
    };

    return { user: resolvedUser };
  },
  async reapplyAccess() {
    const res = await rpc("request_user_access");
    triggerTelegramEvent("reapply_access", {
      studentName: res?.full_name || "",
      studentEmail: res?.email || "",
      studentPhone: res?.phone || "",
    }).catch(() => {});
    return res;
  },
  async me() {
    if (inFlightMePromise) {
      return inFlightMePromise;
    }

    inFlightMePromise = (async () => {
      try {
        // Fast local session check first (reads local JWT without extra network round-trip)
        const { data: { session } } = await supabase.auth.getSession();
        let targetUser = session?.user;

        if (!targetUser) {
          const { data: { user }, error: userError } = await supabase.auth.getUser();
          if (userError || !user) throw new Error("Session expirée. Connectez-vous de nouveau.");
          targetUser = user;
        }

        return await authApi.fetchProfileForUser(targetUser);
      } finally {
        inFlightMePromise = null;
      }
    })();

    return inFlightMePromise;
  },
  logout: (scope = "global") => {
    inFlightMePromise = null;
    return supabase.auth.signOut({ scope });
  },
};

// Users & Access Management (Admin/Teacher)
export const usersApi = {
  list: () => rpc("get_users_list"),
  approve: (userId) => rpc("approve_user", { p_user_id: userId }),
  reject: (userId) => rpc("reject_user", { p_user_id: userId }),
  revoke: (userId) => rpc("revoke_user", { p_user_id: userId }),
  restore: (userId) => rpc("restore_user", { p_user_id: userId }),
  deleteAccess: (userId) => rpc("delete_user_access", { p_user_id: userId }),
  quickApproveByEmail: (email) =>
    rpc("quick_approve_by_email", { p_email: (email || "").trim().toLowerCase() }),
  grantTrial: (userId, days) =>
    rpc("grant_trial_access", { p_user_id: userId, p_days: Number(days) || 7 }),
  grantTrialByEmail: (email, days) =>
    rpc("grant_trial_by_email", {
      p_email: (email || "").trim().toLowerCase(),
      p_days: Number(days) || 7,
    }),
  generateResetCode: (userId) =>
    rpc("admin_generate_reset_code", { p_user_id: userId }),
  setPassword: (userId, newPassword) =>
    rpc("admin_set_user_password", { p_user_id: userId, p_new_password: newPassword }),
};

// Exams
export const examsApi = {
  list: () => rpc("get_exams"),
  get: (examId) => rpc("get_exam_for_view", { p_exam_id: examId }),
  create: (payload) => rpc("create_exam", { p_payload: payload }),
  update: (examId, payload) => rpc("update_exam", { p_exam_id: examId, p_payload: payload }),
  delete: (examId) => rpc("delete_exam", { p_exam_id: examId }),
  addQuestion: (examId, payload) => rpc("add_question", { p_exam_id: examId, p_payload: payload }),
  updateQuestion: (questionId, payload) => rpc("update_question", { p_question_id: questionId, p_payload: payload }),
  deleteQuestion: (questionId) => rpc("delete_question", { p_question_id: questionId }),
  reorderQuestions: (examId, questionIds) => rpc("reorder_questions", { p_exam_id: examId, p_question_ids: questionIds }),
};

// Schools
export const schoolsApi = {
  list: () => rpc("get_schools_with_exams"),
  get: (schoolId) => rpc("get_school", { p_school_id: schoolId }),
  create: (payload) => rpc("create_school", { p_payload: payload }),
  update: (schoolId, payload) => rpc("update_school", { p_school_id: schoolId, p_payload: payload }),
  delete: (schoolId) => rpc("delete_school", { p_school_id: schoolId }),
};

export const subjectsApi = {
  create: (payload) => rpc("create_subject", { p_payload: payload }),
  update: (subjectId, payload) => rpc("update_subject", { p_subject_id: subjectId, p_payload: payload }),
  delete: (subjectId) => rpc("delete_subject", { p_subject_id: subjectId }),
};

// School programmes (per-year curriculum documents, hosted externally e.g. Google Drive)
export const programmesApi = {
  create: (payload) => rpc("create_school_programme", { p_payload: payload }),
  update: (id, payload) => rpc("update_school_programme", { p_id: id, p_payload: payload }),
  delete: (id) => rpc("delete_school_programme", { p_id: id }),
};

// CPGE Courses
export const coursesApi = {
  getCurriculum: () => rpc("get_cpge_curriculum"),
  saveBranch: (yearId, branchId, payload) => rpc("save_cpge_branch", { p_year_id: yearId, p_branch_id: branchId, p_payload: payload }),
  deleteBranch: (yearId, branchId) => rpc("delete_cpge_branch", { p_year_id: yearId, p_branch_id: branchId }),
};

// Passerelle Sup -> Spé
export const passerelleApi = {
  getData: () => rpc("get_passerelle_data"),
  saveFiliere: (id, payload) => rpc("save_passerelle_filiere", { p_id: id, p_payload: payload }),
  deleteFiliere: (id) => rpc("delete_passerelle_filiere", { p_id: id }),
};

// Results
export const resultsApi = {
  submit: ({ exam_id, started_at, answers }) => rpc("submit_exam_attempt", {
    p_exam_id: exam_id,
    p_started_at: started_at,
    p_answers: answers,
  }),
  mine: () => rpc("get_my_results"),
  forExam: (examId) => rpc("get_exam_results", { p_exam_id: examId }),
  details: (resultId) => rpc("get_result_details", { p_result_id: resultId }),
  deleteResult: (resultId) => rpc("delete_result", { p_result_id: resultId }),
  deleteBulkResults: async (resultIds) => {
    try {
      return await rpc("delete_bulk_results", { p_result_ids: resultIds });
    } catch {
      // Fallback if bulk RPC is not yet migrated
      await Promise.all(resultIds.map((id) => rpc("delete_result", { p_result_id: id })));
      return resultIds.length;
    }
  },
  deleteForExam: async (examId) => {
    try {
      return await rpc("delete_exam_results", { p_exam_id: examId });
    } catch {
      // Fallback
      const res = await rpc("get_exam_results", { p_exam_id: examId });
      if (res && res.length > 0) {
        await Promise.all(res.map((r) => rpc("delete_result", { p_result_id: r.id })));
      }
      return res?.length || 0;
    }
  },
  studentAnalytics: (studentId) => rpc("get_student_analytics", { p_student_id: studentId }),
};
