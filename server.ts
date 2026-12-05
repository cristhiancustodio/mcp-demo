import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerUserTools } from "./src/tools/users.js";
import { registerSalesTools } from "./src/tools/ventas.js";
import { registerNotificationTools } from "./src/tools/notificaciones.js";

const server = new McpServer({ name: "mcp-demo", version: "1.0.0" });

// Cada archivo en src/tools registra sus tools aquí.
registerUserTools(server);
registerSalesTools(server);
registerNotificationTools(server);

// Con stdio, stdout es el canal del protocolo: nunca uses console.log, usa console.error.
await server.connect(new StdioServerTransport());
console.error("mcp-demo listo (stdio)");
