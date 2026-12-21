import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Plugin Vite dev : monte localement la route serverless Vercel `/api/ai/chat`
 * afin que `npm run dev` fonctionne de bout en bout sans `vercel dev`.
 */
function localVercelApiPlugin() {
  return {
    name: "local-vercel-ai-api",
    configureServer(server) {
      server.middlewares.use("/api/ai/chat", async (req, res) => {
        try {
          const mod = await import("./api/ai/chat.js");
          await mod.default(req, res);
        } catch (err) {
          console.error("[vite-dev /api/ai/chat] error:", err);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ ok: false, error: "Erreur locale /api/ai/chat" }));
        }
      });

      server.middlewares.use("/api/telegram/notify", async (req, res) => {
        try {
          const mod = await import("./api/telegram/notify.js");
          await mod.default(req, res);
        } catch (err) {
          console.error("[vite-dev /api/telegram/notify] error:", err);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ ok: false, error: "Erreur locale /api/telegram/notify" }));
        }
      });

      server.middlewares.use("/api/notifications/account-status", async (req, res) => {
        try {
          const mod = await import("./api/notifications/account-status.js");
          await mod.default(req, res);
        } catch (err) {
          console.error("[vite-dev /api/notifications/account-status] error:", err);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ ok: false, error: "Erreur locale /api/notifications/account-status" }));
        }
      });

      server.middlewares.use("/api/notifications/followup-j1", async (req, res) => {
        try {
          const mod = await import("./api/notifications/followup-j1.js");
          await mod.default(req, res);
        } catch (err) {
          console.error("[vite-dev /api/notifications/followup-j1] error:", err);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ ok: false, error: "Erreur locale /api/notifications/followup-j1" }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Charger les clés IA et Telegram serveur depuis .env.local dans process.env (dev uniquement, jamais exposées au bundle client)
  const serverEnv = loadEnv(mode, process.cwd(), "");
  for (const key of [
    "GEMINI_API_KEY",
    "GOOGLE_API_KEY",
    "GROQ_API_KEY",
    "OPENROUTER_API_KEY",
    "AI_STUDENT_DAILY_LIMIT",
    "TELEGRAM_BOT_TOKEN",
    "TELEGRAM_CHAT_ID",
    "RESEND_API_KEY",
    "EMAIL_FROM",
    "EMAIL_REPLY_TO",
    "SUPABASE_SERVICE_ROLE_KEY",
    "CRON_SECRET",
    "WHATSAPP_CLOUD_TOKEN",
    "WHATSAPP_PHONE_NUMBER_ID",
    "WHATSAPP_GRAPH_VERSION",
    "VITE_SUPABASE_URL",
    "VITE_SUPABASE_ANON_KEY",
  ]) {
    if (serverEnv[key] && !process.env[key]) {
      process.env[key] = serverEnv[key];
    }
  }

  return {
    plugins: [react(), localVercelApiPlugin()],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules")) {
              if (id.includes("katex")) return "katex";
              if (id.includes("@supabase")) return "supabase";
              if (id.includes("recharts") || id.includes("d3-")) return "vendor-charts";
              if (
                id.includes("react") ||
                id.includes("react-dom") ||
                id.includes("react-router")
              ) {
                return "vendor-react";
              }
            }
          },
        },
      },
    },
  };
});
