import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import axios from "axios";
import { z } from "zod";
import { getConfig } from "../config.js";
import { run } from "./helpers.js";

// Clientes aparte de `api`: nunca se debe enviar el JWT de tu API a servicios de terceros.

export function registerNotificationTools(server: McpServer) {
  server.registerTool(
    "enviar_telegram",
    {
      title: "Enviar mensaje por Telegram",
      description:
        "Envía un mensaje de texto al chat de Telegram del dueño (configurado en .env). " +
        "Úsalo para avisarle de eventos, por ejemplo cuando se crea un usuario.",
      inputSchema: {
        mensaje: z.string().min(1).max(4096).describe("Texto del mensaje (máx. 4096 caracteres)"),
      },
    },
    ({ mensaje }) =>
      run(async () => {
        const { telegramBotToken, telegramChatId } = getConfig();
        if (!telegramBotToken || !telegramChatId) {
          throw new Error("Faltan TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID en el archivo .env.");
        }
        const { data } = await axios.post(
          `https://api.telegram.org/bot${telegramBotToken}/sendMessage`,
          { chat_id: telegramChatId, text: mensaje },
          { timeout: 10_000 },
        );
        return { enviado: data.ok, message_id: data.result?.message_id };
      }),
  );

  server.registerTool(
    "enviar_correo",
    {
      title: "Enviar correo (Resend)",
      description:
        "Envía un correo de texto a un destinatario usando Resend. " +
        "Tú redactas el asunto y el cuerpo según el contexto.",
      inputSchema: {
        para: z.email().describe("Correo del destinatario"),
        asunto: z.string().min(1).max(200).describe("Asunto del correo"),
        cuerpo: z.string().min(1).describe("Cuerpo del correo en texto plano"),
      },
    },
    ({ para, asunto, cuerpo }) =>
      run(async () => {
        const { resendApiKey, resendFrom } = getConfig();
        if (!resendApiKey) throw new Error("Falta RESEND_API_KEY en el archivo .env.");
        const { data } = await axios.post(
          "https://api.resend.com/emails",
          { from: resendFrom, to: [para], subject: asunto, text: cuerpo },
          { headers: { Authorization: `Bearer ${resendApiKey}` }, timeout: 10_000 },
        );
        return { enviado: true, id: data.id };
      }),
  );
}
