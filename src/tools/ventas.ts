import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { api } from "../api.js";
import { run } from "./helpers.js";

export function registerSalesTools(server: McpServer) {
  server.registerTool(
    "ventas",
    {
      title: "Ventas",
      description:
        "Consulta las ventas. Con agrupar_por='total' (por defecto) devuelve el total vendido, " +
        "los productos y el detalle de cada venta (GET /estadisticas). " +
        "Con agrupar_por='usuario' devuelve las ventas de cada usuario (GET /estadisticas/ventas-por-usuario).",
      inputSchema: {
        agrupar_por: z
          .enum(["total", "usuario"])
          .default("total")
          .describe("'total' = resumen general; 'usuario' = ventas por usuario"),
      },
    },
    ({ agrupar_por }) =>
      run(async () => {
        const ruta = agrupar_por === "usuario" ? "/estadisticas/ventas-por-usuario" : "/estadisticas";
        return (await api.get(ruta)).data;
      }),
  );
}
