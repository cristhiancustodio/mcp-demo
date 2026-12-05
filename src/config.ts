import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";

const ENV_PATH = new URL("../.env", import.meta.url);

/**
 * Lee .env en CADA llamada, así puedes cambiar el JWT sin reiniciar el servidor.
 * Prioridad: .env > variables de entorno del cliente MCP.
 */
export function getConfig() {
  let file: Record<string, string | undefined> = {};
  try {
    file = parseEnv(readFileSync(ENV_PATH, "utf8"));
  } catch {
    // sin .env: se usan las variables de entorno del proceso
  }
  return {
    apiUrl: file.API_URL || process.env.API_URL || "http://localhost:3000",
    apiJwt: file.API_JWT || process.env.API_JWT,
    telegramBotToken: file.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN,
    telegramChatId: file.TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID,
    resendApiKey: file.RESEND_API_KEY || process.env.RESEND_API_KEY,
    resendFrom: file.RESEND_FROM || process.env.RESEND_FROM || "onboarding@resend.dev",
  };
}
