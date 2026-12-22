import { supabase } from "../lib/supabase.js";
import { stripAccents } from "../utils/academicUtils.js";

const LOCAL_PROGRESS_PREFIX = "ak_student_progress_v1:";

export const MASTERY_LEVELS = [
  {
    level: 0,
    label: "Non évalué",
    short: "À évaluer",
    hint: "Positionne l'aiguille selon ton aisance actuelle sur ce chapitre.",
    angle: -82,
    tone: "neutral",
  },
  {
    level: 1,
    label: "Faible — À reprendre",
    short: "Faible",
    hint: "Notions encore fragiles : reprendre le cours et les exercices de base.",
    angle: -54,
    tone: "weak",
  },
  {
    level: 2,
    label: "Moyen — En progrès",
    short: "Moyen",
    hint: "Bases comprises : s'entraîner sur des exercices classiques et TD.",
    angle: 0,
    tone: "medium",
  },
  {
    level: 3,
    label: "Bien acquis",
    short: "Bien acquis",
    hint: "Méthodes solides : consolider avec des sujets de synthèse.",
    angle: 48,
    tone: "good",
  },
  {
    level: 4,
    label: "Fort — Maîtrisé",
    short: "Fort",
    hint: "Chapitre maîtrisé : prêt pour les problèmes de concours et les oraux.",
    angle: 78,
    tone: "strong",
  },
];

export const TASK_KINDS = [
  { id: "exo", label: "Exercice" },
  { id: "cours", label: "Cours / Démo" },
  { id: "methode", label: "Méthode" },
  { id: "libre", label: "Note libre" },
];

export function getMasteryMeta(level) {
  const num = Number(level);
  return MASTERY_LEVELS.find((m) => m.level === num) || MASTERY_LEVELS[0];
}

/**
 * Clé stable pour un chapitre (indépendante d'un éventuel changement de numérotation WordPress).
 */
export function getChapterProgressKey(branchId, chapter) {
  const br = String(branchId || "cpge").toLowerCase().trim();
  const slug = stripAccents(chapter?.titre || "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  if (slug) return `${br}::${slug}`;
  return `${br}::${String(chapter?.id || chapter?.n || "ch")}`;
}

export const TASK_PRIORITIES = [
  { id: "haute", label: "Haute", color: "#dc2626", rank: 0 },
  { id: "normale", label: "Normale", color: "#2563eb", rank: 1 },
  { id: "basse", label: "Basse", color: "#64748b", rank: 2 },
];

export function getPriorityMeta(priority) {
  return TASK_PRIORITIES.find((p) => p.id === priority) || TASK_PRIORITIES[1];
}

export function createEmptyChapterProgress() {
  return {
    mastery_level: 0,
    is_completed: false,
    completed_at: null,
    checked_items: [],
    custom_tasks: [],
    personal_note: "",
    updated_at: null,
  };
}

function normalizeProgressRecord(raw) {
  if (!raw || typeof raw !== "object") return createEmptyChapterProgress();
  const level = Number(raw.mastery_level ?? 0);
  const safeLevel = Number.isInteger(level) && level >= 0 && level <= 4 ? level : 0;
  const checked = Array.isArray(raw.checked_items)
    ? Array.from(new Set(raw.checked_items.filter((x) => typeof x === "string" && x.trim() !== "")))
    : [];
  const tasks = Array.isArray(raw.custom_tasks)
    ? raw.custom_tasks
        .filter((t) => t && typeof t === "object" && typeof t.text === "string" && t.text.trim() !== "")
        .map((t, idx) => ({
          id: String(t.id || `task-${idx}-${Date.now()}`),
          text: String(t.text).trim().slice(0, 500),
          kind: TASK_KINDS.some((k) => k.id === t.kind) ? t.kind : "exo",
          priority: TASK_PRIORITIES.some((p) => p.id === t.priority) ? t.priority : "normale",
          done: Boolean(t.done),
          createdAt: t.createdAt || new Date().toISOString(),
        }))
    : [];
  const isCompleted = Boolean(raw.is_completed);
  return {
    mastery_level: safeLevel,
    is_completed: isCompleted,
    completed_at: isCompleted ? raw.completed_at || raw.updated_at || null : null,
    checked_items: checked,
    custom_tasks: tasks,
    personal_note: typeof raw.personal_note === "string" ? raw.personal_note.slice(0, 2000) : "",
    updated_at: raw.updated_at || null,
  };
}

function localKey(userId, branchId) {
  return `${LOCAL_PROGRESS_PREFIX}${userId || "anon"}:${String(branchId || "").toLowerCase()}`;
}

export function loadLocalBranchProgress(userId, branchId) {
  if (!userId || !branchId) return {};
  try {
    const raw = localStorage.getItem(localKey(userId, branchId));
    const parsed = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== "object") return {};
    const out = {};
    for (const [k, v] of Object.entries(parsed)) {
      out[k] = normalizeProgressRecord(v);
    }
    return out;
  } catch {
    return {};
  }
}

export function saveLocalBranchProgress(userId, branchId, progressMap) {
  if (!userId || !branchId) return;
  try {
    localStorage.setItem(localKey(userId, branchId), JSON.stringify(progressMap || {}));
  } catch {
    // Ignore storage quota errors
  }
}

function isMissingTableError(error) {
  if (!error) return false;
  const msg = String(error.message || "").toLowerCase();
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    msg.includes("student_chapter_progress") ||
    msg.includes("schema cache")
  );
}

function isMissingColumnError(error) {
  if (!error) return false;
  const msg = String(error.message || "").toLowerCase();
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    msg.includes("is_completed") ||
    msg.includes("completed_at")
  );
}

let missingCompletedCols = false;

/**
 * Charge le suivi personnalisé d'un étudiant sur Supabase pour une filière donnée
 * et fusionne proprement avec son cache local (priorité au timestamp le plus récent).
 */
export async function fetchBranchProgress(userId, branchId) {
  const localMap = loadLocalBranchProgress(userId, branchId);
  if (!userId || !branchId) {
    return { map: localMap, cloudSynced: false, missingTable: false };
  }

  try {
    const selectCols = missingCompletedCols
      ? "chapter_key, mastery_level, checked_items, custom_tasks, personal_note, updated_at"
      : "chapter_key, mastery_level, is_completed, completed_at, checked_items, custom_tasks, personal_note, updated_at";

    let { data, error } = await supabase
      .from("student_chapter_progress")
      .select(selectCols)
      .eq("user_id", userId)
      .eq("branch_id", String(branchId).toLowerCase());

    if (error && !missingCompletedCols && isMissingColumnError(error)) {
      missingCompletedCols = true;
      const retry = await supabase
        .from("student_chapter_progress")
        .select("chapter_key, mastery_level, checked_items, custom_tasks, personal_note, updated_at")
        .eq("user_id", userId)
        .eq("branch_id", String(branchId).toLowerCase());
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      if (isMissingTableError(error)) {
        return { map: localMap, cloudSynced: false, missingTable: true };
      }
      return { map: localMap, cloudSynced: false, missingTable: false, error: error.message };
    }

    const merged = { ...localMap };
    if (Array.isArray(data)) {
      for (const row of data) {
        if (!row?.chapter_key) continue;
        const localRec = merged[row.chapter_key];
        const cloudRec = normalizeProgressRecord({
          ...row,
          ...(missingCompletedCols && localRec
            ? { is_completed: localRec.is_completed, completed_at: localRec.completed_at }
            : {}),
        });
        const cloudTs = new Date(cloudRec.updated_at || 0).getTime();
        const localTs = new Date(localRec?.updated_at || 0).getTime();
        if (!localRec || cloudTs >= localTs) {
          merged[row.chapter_key] = cloudRec;
        }
      }
    }

    saveLocalBranchProgress(userId, branchId, merged);
    return { map: merged, cloudSynced: true, missingTable: false };
  } catch (err) {
    return { map: localMap, cloudSynced: false, missingTable: false, error: err?.message };
  }
}

/**
 * Enregistre la progression d'un chapitre (cases cochées, exercices personnels, aiguille de maîtrise,
 * statut terminé, note) en fusionnant avec le cache local pour ne jamais écraser les autres champs.
 */
export async function upsertChapterProgress({
  userId,
  branchId,
  chapterKey,
  chapterTitle = "",
  record,
}) {
  const currentLocal = userId && branchId ? loadLocalBranchProgress(userId, branchId) : {};
  const existing = currentLocal[chapterKey] || createEmptyChapterProgress();
  const nextCompleted =
    typeof record?.is_completed === "boolean" ? record.is_completed : existing.is_completed;
  const normalized = normalizeProgressRecord({
    ...existing,
    ...record,
    is_completed: nextCompleted,
    completed_at: nextCompleted
      ? record?.completed_at || existing.completed_at || new Date().toISOString()
      : null,
    updated_at: new Date().toISOString(),
  });

  if (!userId || !branchId || !chapterKey) {
    return { ok: false, cloudSynced: false, missingTable: false, record: normalized };
  }

  // Mise à jour immédiate du cache local de l'utilisateur
  currentLocal[chapterKey] = normalized;
  saveLocalBranchProgress(userId, branchId, currentLocal);

  const basePayload = {
    user_id: userId,
    branch_id: String(branchId).toLowerCase(),
    chapter_key: chapterKey,
    chapter_title: String(chapterTitle || "").slice(0, 180),
    mastery_level: normalized.mastery_level,
    checked_items: normalized.checked_items,
    custom_tasks: normalized.custom_tasks,
    personal_note: normalized.personal_note,
    updated_at: normalized.updated_at,
  };

  const fullPayload = missingCompletedCols
    ? basePayload
    : {
        ...basePayload,
        is_completed: normalized.is_completed,
        completed_at: normalized.completed_at,
      };

  try {
    let { error } = await supabase
      .from("student_chapter_progress")
      .upsert(fullPayload, { onConflict: "user_id,branch_id,chapter_key" });

    if (error && !missingCompletedCols && isMissingColumnError(error)) {
      missingCompletedCols = true;
      const retry = await supabase
        .from("student_chapter_progress")
        .upsert(basePayload, { onConflict: "user_id,branch_id,chapter_key" });
      error = retry.error;
    }

    if (error) {
      if (isMissingTableError(error)) {
        return { ok: true, cloudSynced: false, missingTable: true, record: normalized };
      }
      return {
        ok: false,
        cloudSynced: false,
        missingTable: false,
        error: error.message,
        record: normalized,
      };
    }

    return { ok: true, cloudSynced: true, missingTable: false, record: normalized };
  } catch (err) {
    return {
      ok: false,
      cloudSynced: false,
      missingTable: false,
      error: err?.message,
      record: normalized,
    };
  }
}

/**
 * Extrait la liste structurée des points cochables du programme d'un chapitre.
 */
export function buildCheckableProgrammeItems(chapterProgramme) {
  if (!chapterProgramme || !Array.isArray(chapterProgramme.sections)) return [];
  const items = [];
  for (const sec of chapterProgramme.sections) {
    const parties = Array.isArray(sec.parties) ? sec.parties : [];
    parties.forEach((pt, idx) => {
      items.push({
        id: `${sec.id}::p-${idx}`,
        sectionTitle: sec.titre,
        label: pt.titre,
        count: Array.isArray(pt.contenus) ? pt.contenus.length : 0,
      });
    });
  }
  return items;
}
