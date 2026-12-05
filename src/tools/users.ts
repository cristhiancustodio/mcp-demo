import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { api } from "../api.js";
import { run } from "./helpers.js";

export function registerUserTools(server: McpServer) {
  server.registerTool(
    "listar_usuarios",
    {
      title: "Listar usuarios",
      description: "Consulta los usuarios de la base de datos (GET /users).",
      inputSchema: {},
    },
    () => run(async () => (await api.get("/users")).data),
  );
  server.registerTool(
    "obtener_usuario",
    {
      title: "Obtener usuario",
      description: "Consulta un usuario específico por su ID (GET /users/{id}).",
      inputSchema: {
        id: z.number().int().describe("ID del usuario a consultar"),
      },
    },
    ({ id }) => run(async () => (await api.get(`/users/${id}`)).data),
  );

  server.registerTool(
    "crear_usuario",
    {
      title: "Crear usuario",
      description: "Crea un usuario nuevo (POST /users). El email debe ser único.",
      inputSchema: {
        name: z.string().trim().min(1).max(100).describe("Nombre del usuario"),
        email: z.email().max(255).describe("Correo electrónico (único)"),
      },
    },
    (body) => run(async () => (await api.post("/users", body)).data),
  );

  server.registerTool(
    "editar_usuario",
    {
      title: "Editar usuario",
      description:
        "Actualiza un usuario existente (PATCH /users/{id}). Envía solo los campos que cambian.",
      inputSchema: {
        id: z.number().int().describe("ID del usuario a editar"),
        name: z.string().trim().min(1).max(100).optional().describe("Nuevo nombre"),
        email: z.email().max(255).optional().describe("Nuevo correo electrónico (único)"),
      },
    },
    ({ id, ...cambios }) => run(async () => (await api.patch(`/users/${id}`, cambios)).data),
  );
}
