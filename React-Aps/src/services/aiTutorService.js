import { supabase } from "../lib/supabase.js";

const LOCAL_THREADS_PREFIX = "ak_ai_threads_v1:";

async function getAccessToken() {
  try {
    const { data } = await supabase.auth.getSession();
    return data?.session?.access_token || "";
  } catch {
    return "";
  }
}

export async function fetchAiStatus() {
  const token = await getAccessToken();
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch("/api/ai/chat", { method: "GET", headers, cache: "no-store" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || "Impossible de joindre le service IA.");
  return data;
}

export async function sendAiChatMessage({
  message,
  history,
  image,
  currentPath,
  branchHint,
  liveResources = [],
  studentContext = null,
}) {
  const token = await getAccessToken();
  if (!token) throw new Error("Connecte-toi pour poser une question au Tuteur IA.");

  const res = await fetch("/api/ai/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      message,
      history,
      image,
      currentPath,
      branchHint,
      liveResources,
      studentContext,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || "Erreur lors de la réponse du Tuteur IA.");
  }
  return data;
}

// ── Compression légère des photos d'exercices (max 1280px, JPEG 0.82) ──
export function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith("image/")) {
      reject(new Error("Fichier image invalide (JPG, PNG ou WebP requis)."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Impossible de lire l'image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format d'image non reconnu."));
      img.onload = () => {
        const maxSide = 1280;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        const base64 = dataUrl.split(",")[1] || "";
        resolve({
          mimeType: "image/jpeg",
          base64,
          previewUrl: dataUrl,
          name: file.name || "exercice.jpg",
        });
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

// ── Stockage local + Synchronisation Cloud Supabase (ai_threads) ──
function localThreadsKey(userId) {
  return `${LOCAL_THREADS_PREFIX}${userId || "anon"}`;
}

export function loadLocalThreads(userId) {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(localThreadsKey(userId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalThreads(userId, threads) {
  if (!userId) return;
  try {
    // Ne pas stocker les gros base64 dans localStorage
    const light = threads.slice(0, 25).map((t) => ({
      ...t,
      messages: (t.messages || []).slice(-30).map((m) => ({
        ...m,
        imagePreviewUrl: m.imagePreviewUrl && m.imagePreviewUrl.length > 200000 ? undefined : m.imagePreviewUrl,
      })),
    }));
    localStorage.setItem(localThreadsKey(userId), JSON.stringify(light));
  } catch {
    // Ignore quota errors
  }
}

export async function fetchCloudThreads(userId) {
  if (!userId) return [];
  try {
    const { data, error } = await supabase
      .from("ai_threads")
      .select("id, pole, title, messages, has_professor_reply, created_at, updated_at")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false })
      .limit(25);
    if (error || !Array.isArray(data)) return [];
    return data.map((row) => ({
      id: row.id,
      pole: row.pole || "maths",
      title: row.title || "Discussion Maths",
      messages: Array.isArray(row.messages) ? row.messages : [],
      hasProfessorReply: Boolean(row.has_professor_reply),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  } catch {
    return [];
  }
}

export async function upsertCloudThread(user, thread) {
  if (!user?.id || !thread?.id) return false;
  try {
    const cleanMessages = (thread.messages || []).slice(-30).map((m) => ({
      id: m.id,
      role: m.role,
      text: m.text,
      createdAt: m.createdAt,
      resources: m.resources || [],
      provider: m.provider,
      hasImage: Boolean(m.hasImage || m.imagePreviewUrl),
    }));

    const { error } = await supabase.from("ai_threads").upsert(
      {
        id: thread.id,
        user_id: user.id,
        user_email: user.email || "",
        pole: thread.pole || "maths",
        title: (thread.title || "Discussion Maths").slice(0, 120),
        messages: cleanMessages,
        has_professor_reply: Boolean(thread.hasProfessorReply),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    return !error;
  } catch {
    return false;
  }
}

export async function deleteCloudThread(userId, threadId) {
  if (!userId || !threadId) return false;
  try {
    const { error } = await supabase
      .from("ai_threads")
      .delete()
      .eq("id", threadId)
      .eq("user_id", userId);
    return !error;
  } catch {
    return false;
  }
}

// ── Escalade vers Pr. Anass Khadir & Boîte de réception Prof (ai_inbox) ──
export async function submitProfessorEscalation({
  user,
  studentMessage,
  aiSummary,
  reason = "blocage",
  branch = "CPGE",
  currentPath = "/",
  imageDataUrl = null,
}) {
  if (!user?.id) throw new Error("Connexion requise pour contacter le professeur.");
  const id = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const payload = {
    id,
    user_id: user.id,
    student_name: user.name || user.email || "Étudiant",
    student_email: user.email || "",
    student_phone: user.phone || "",
    branch: branch || "CPGE",
    pole: "maths",
    reason,
    status: "new",
    student_message: String(studentMessage || "").trim().slice(0, 3000),
    ai_summary: aiSummary ? String(aiSummary).slice(0, 1800) : null,
    image_data_url: imageDataUrl && imageDataUrl.length <= 2_500_000 ? imageDataUrl : null,
    current_path: currentPath || "/",
    professor_replies: [],
    student_unread: false,
  };

  const { error } = await supabase.from("ai_inbox").insert(payload);
  if (error) {
    if (error.code === "42P01" || String(error.message || "").includes("ai_inbox")) {
      throw new Error(
        "Table ai_inbox non encore créée dans Supabase. Exécutez la migration 20261216000000_ai_tutor_and_inbox.sql dans Supabase SQL Editor."
      );
    }
    throw new Error(error.message || "Impossible d'envoyer votre message au professeur.");
  }

  // Notification instantanée sur Telegram (attendue avec timeout généreux pour garantir l'envoi sur Vercel)
  let telegramSent = false;
  let telegramError = null;
  let telegramConfigured = null;
  try {
    const tgRes = await Promise.race([
      notifyTelegramStudentMessage({
        studentName: payload.student_name,
        studentEmail: payload.student_email,
        studentPhone: payload.student_phone,
        branch: payload.branch,
        reason: payload.reason,
        currentPath: payload.current_path,
        studentMessage: payload.student_message,
        imageDataUrl: payload.image_data_url,
      }),
      new Promise((resolve) =>
        setTimeout(() => resolve({ ok: false, sent: false, timeout: true, error: "Délai Telegram dépassé." }), 8000)
      ),
    ]);
    telegramSent = Boolean(tgRes?.sent);
    telegramConfigured = typeof tgRes?.configured === "boolean" ? tgRes.configured : null;
    if (!telegramSent) {
      telegramError = tgRes?.error || null;
      console.warn("[Telegram notify] non envoyé :", tgRes);
    }
  } catch (tgErr) {
    telegramError = tgErr?.message || "Erreur Telegram";
    console.warn("[Telegram notify] erreur :", telegramError);
  }

  return { ...payload, telegramSent, telegramConfigured, telegramError };
}

export async function notifyTelegramStudentMessage(details) {
  const token = await getAccessToken();
  if (!token) return { ok: false, sent: false };
  const res = await fetch("/api/telegram/notify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      type: "student_message",
      ...details,
    }),
  });
  return res.json().catch(() => ({ ok: res.ok }));
}

export async function fetchTelegramStatus(verify = true) {
  const token = await getAccessToken();
  if (!token) return { ok: false, configured: false };
  const res = await fetch(`/api/telegram/notify${verify ? "?verify=1" : ""}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  return res.json().catch(() => ({ ok: false, configured: false }));
}

export async function sendTelegramTestAlert() {
  const token = await getAccessToken();
  if (!token) throw new Error("Session expirée. Reconnectez-vous.");
  const res = await fetch("/api/telegram/notify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ type: "test" }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || "Impossible d'envoyer la notification de test Telegram.");
  }
  return data;
}

export async function fetchStudentInboxItems(userId) {
  if (!userId) return [];
  try {
    const { data, error } = await supabase
      .from("ai_inbox")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(20);
    if (error || !Array.isArray(data)) return [];
    return data;
  } catch {
    return [];
  }
}

export async function markStudentInboxRead(userId, ids) {
  if (!userId || !Array.isArray(ids) || ids.length === 0) return;
  try {
    await supabase
      .from("ai_inbox")
      .update({ student_unread: false })
      .eq("user_id", userId)
      .in("id", ids);
  } catch {
    // Ignore
  }
}

// ── Fonctions Professeur / Admin (/dashboard) ──
export async function fetchTeacherInbox() {
  const { data, error } = await supabase
    .from("ai_inbox")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) {
    if (error.code === "42P01" || String(error.message || "").includes("ai_inbox")) {
      return { items: [], missingTable: true };
    }
    throw new Error(error.message || "Erreur de lecture de la boîte de réception.");
  }
  return { items: Array.isArray(data) ? data : [], missingTable: false };
}

export async function replyTeacherInboxItem(item, { authorName, text, imageDataUrl }) {
  const existing = Array.isArray(item.professor_replies) ? item.professor_replies : [];
  const nextReplies = [
    ...existing,
    {
      id: `rep-${Date.now()}`,
      authorName: authorName || "Pr. Anass Khadir",
      text: String(text || "").trim(),
      imageDataUrl: imageDataUrl || undefined,
      createdAt: new Date().toISOString(),
    },
  ];
  const { data, error } = await supabase
    .from("ai_inbox")
    .update({
      professor_replies: nextReplies,
      student_unread: true,
      status: "resolved",
      resolved_at: new Date().toISOString(),
      resolved_by: authorName || "Pr. Anass Khadir",
    })
    .eq("id", item.id)
    .select("*")
    .single();
  if (error) throw new Error(error.message || "Impossible d'enregistrer la réponse.");
  return data;
}

export async function updateTeacherInboxStatus(id, status, resolvedBy) {
  const { error } = await supabase
    .from("ai_inbox")
    .update({
      status,
      resolved_at: status === "resolved" ? new Date().toISOString() : null,
      resolved_by: status === "resolved" ? resolvedBy || "Pr. Anass Khadir" : null,
    })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteTeacherInboxItem(id) {
  const { error } = await supabase.from("ai_inbox").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// ── Export PDF compact de révision ──
function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function exportConversationToPrintPdf(thread, studentName) {
  if (!thread || !Array.isArray(thread.messages) || thread.messages.length === 0) return;
  const win = window.open("", "_blank", "width=900,height=700");
  if (!win) return;

  const bodyHtml = thread.messages
    .map(
      (m) => `
      <div class="msg ${m.role === "user" ? "msg-u" : "msg-a"}">
        <div class="meta">${m.role === "user" ? escapeHtml(studentName || "Étudiant") : "Tuteur IA · Maths CPGE"}</div>
        <div class="txt">${escapeHtml(m.text).replace(/\n/g, "<br/>")}</div>
      </div>`
    )
    .join("");

  win.document.write(`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(thread.title || "Fiche de révision Maths CPGE")}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0f1c33; padding: 20px 28px; font-size: 12.5px; line-height: 1.5; }
  header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #132a4f; padding-bottom: 8px; margin-bottom: 14px; }
  h1 { font-size: 16px; margin: 0; color: #132a4f; }
  .brand { font-size: 11px; color: #5a6f91; font-weight: 600; }
  .msg { margin-bottom: 10px; padding: 8px 12px; border-radius: 8px; page-break-inside: avoid; }
  .msg-u { background: #eff5ff; border-left: 3px solid #1d4ed8; }
  .msg-a { background: #f8faff; border-left: 3px solid #132a4f; }
  .meta { font-size: 10.5px; font-weight: 700; color: #1d4ed8; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.04em; }
  @media print { body { padding: 8px; } }
</style>
</head>
<body>
  <header>
    <h1>${escapeHtml(thread.title || "Fiche de révision Maths CPGE")}</h1>
    <span class="brand">quiz.anasskhadir.com · Pr. Anass Khadir</span>
  </header>
  ${bodyHtml}
  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`);
  win.document.close();
}
